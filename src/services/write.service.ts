import {
    approveBlindWrite,
    approveWrite,
    checkWrite,
    compareWrite,
    isSameSettings,
    MEMORY_FAULT,
    WriteOrder,
    WritePlan,
} from '../controller/write-order';
import { BehaviorSubject, combineLatest } from 'rxjs';
import { changedFields, copyField, Settings } from '../controller/field-values';
import { ControllerService, WriteSession } from './controller.service';
import { di } from 'fudgel';
import { FieldName, fields } from '../fields';
import { I18nService } from '../i18n/i18n.service';
import {
    isProgramReply,
    LiveData,
    PAGES,
    parseShowReply,
    ShowKind,
} from '../controller/protocol';
import {
    Comparison,
    isOther,
    refusedFields,
    resultOf,
    WriteTask,
    writeTask,
    writeVerdict,
} from '../controller/write-verdict';
import { Problem, problemText } from '../controller/problem';
import { ReportService } from './report.service';
import { SettingsService } from './settings.service';
import { steadyNow } from '../controller/clock';
import { TabLockService } from './tab-lock.service';
import { WakeLockService } from './wake-lock.service';
import { JOURNAL_KEY, WriteJournal, WriteRecord } from './write-journal';
import {
    WEAK_FLUX_BYTE,
    WRITTEN_WEAK_FLUX_BYTE,
} from '../controller/write-layout';

// The language file has "write.phase.<phase>" for all but the first.
export type WritePhase = 'idle' | 'reading' | 'sending' | 'verifying';

export interface WriteFailure {
    // Comparing did not work, writing ended early, or nothing was sent. The
    // language file has "write.failed.<id>".
    id: 'compare' | 'interrupted' | 'refused';
    text: string;
}

export interface WriteState {
    // How often it was tried to read the settings back
    attempt: number;
    // Why the last button that was pressed didn't do it
    failure: WriteFailure | null;
    // The pages that were sent
    page: number;
    phase: WritePhase;
    // The last write, or one that needs attention. Null when there is nothing
    // to say about it. write-verdict.ts knows what happened to it.
    record: WriteRecord | null;
    records: WriteRecord[];
    // The most important thing to do, about any of the records
    task: WriteTask | null;
}

const hasMemoryFault = ({ faults }: LiveData) =>
    !!((faults >>> MEMORY_FAULT) & 1);

// Writes settings to the controller. This is the only one that does, and only
// when the user asked for it. From top to bottom, a write is:
//
// 1. _run: nothing else is sent, also not by other tabs
// 2. write: read twice, check that the motor stands still, and store the backup
//    or writeBlind: make sure that the controller really doesn't say anything
// 3. _send: the 7 pages, once
// 4. _verify: read until two answers in a row are the same, and store them
//
// What that means for the user is only worked out from the stored record, see
// write-verdict.ts. What is known about the messages is in docs/writing.md.
export class WriteService {
    timing = {
        // Until the controller confirms the write
        answer: 3000,
        // The shortest silence that can be a restart
        gone: 3000,
        // Before each page, like the original software
        pause: 100,
        // How often the settings are read until two answers are the same
        reads: 6,
        // How often before a controller counts as silent
        silentReads: 3,
        // To look again if another tab finished writing
        otherTab: 1000,
    };
    private _controllerService: ControllerService;
    // What it is called when the task that runs now fails
    private _failureId: WriteFailure['id'] = 'refused';
    // The controller was gone since the last comparison, for long enough that the
    // vehicle may have been turned off and on. Nobody knows what was before this
    // page was opened.
    private _wasGone = true;
    private _goneSince: number | null = null;
    private _i18nService = di(I18nService);
    private _journal = new WriteJournal();
    private _reportService = di(ReportService);
    private _settingsService: SettingsService;
    private _state = new BehaviorSubject<WriteState>({
        attempt: 0,
        failure: null,
        page: 0,
        phase: 'idle',
        record: null,
        records: [],
        task: null,
    });
    private _timer: ReturnType<typeof setTimeout> | undefined;
    private _wakeLockService = di(WakeLockService);

    constructor(
        controllerService = di(ControllerService),
        settingsService = di(SettingsService),
        private _tabLock = di(TabLockService)
    ) {
        this._controllerService = controllerService;
        this._settingsService = settingsService;
        combineLatest([
            controllerService.status(),
            settingsService.state(),
        ]).subscribe(([{ state }, { current }]) => {
            if (current) {
                this._noteReturn();
            } else if (!['paused', 'writing'].includes(state)) {
                // While it is paused, nothing is known about the controller.
                this._goneSince ??= steadyNow();
            }
        });
        // Another tab wrote something.
        window.addEventListener('storage', ({ key }) => {
            if (key === JOURNAL_KEY || key === null) {
                this._refresh();
            }
        });
        this._refresh();
    }

    // The controller doesn't take some of the values, and the user goes on with
    // what it has instead. This is only about the record. Nothing is sent.
    accept() {
        const { phase, record } = this.snapshot();
        const names = record ? refusedFields(record) : [];

        if (phase !== 'idle' || !record?.check || !names.length) {
            return;
        }

        const { now } = record.check;
        this._journal.update(record.id, {
            accepted: [...record.accepted, ...names],
            sent: names.reduce<Settings>(
                (result, name) => copyField(now, result, fields[name]),
                record.sent
            ),
        });

        if (this._settingsService.snapshot().view === 'controller') {
            names.forEach((x) => this._settingsService.revert(x));
        }

        this._update({ failure: null });
        this._refresh();
    }

    // The user doesn't want to know about it any more. The backup stays.
    close() {
        const { phase, record } = this.snapshot();

        if (phase !== 'idle') {
            return;
        }

        if (record) {
            this._journal.update(record.id, { isClosed: true });
        }

        this._update({ failure: null, record: null });
        this._refresh();
    }

    // Reads the settings, to find out what the controller has after a write.
    async check() {
        const { record } = this.snapshot();

        if (record) {
            await this._run('verifying', 'compare', (session) =>
                this._verify(session, record, { isLater: true })
            );
        }
    }

    snapshot() {
        return this._state.getValue();
    }

    state() {
        return this._state.asObservable();
    }

    // The plan is what the user has confirmed.
    async write(plan: WritePlan) {
        await this._run('reading', 'refused', async (session) => {
            const reads = [await session.read(), await session.read()];
            const live = reads[0] && reads[1] ? await session.live() : null;
            const evidence = { live, reads };
            const sent = checkWrite(plan, evidence);
            const record = this._journal.add({
                before: reads[1],
                fields: [...plan.fields],
                sent,
            });
            let order: WriteOrder;

            try {
                order = approveWrite(plan, evidence, record);
            } catch (error) {
                this._journal.remove(record.id);

                throw error;
            }

            await this._send(session, order, record, plan.fields);
        });
    }

    // Everything is replaced, and there is no backup. So this is only for a
    // controller that doesn't say anything. When it does after all, the user has
    // to go the normal way, which stores what it has. "last" is what is known
    // from before, to keep the changes of the user.
    async writeBlind(settings: Settings, last: Settings | null) {
        await this._run('reading', 'refused', async (session) => {
            let answers = 0;
            const subscription = session.messages.subscribe(
                () => (answers += 1)
            );
            let live: LiveData | null = null;

            try {
                for (
                    let i = 0;
                    i < this.timing.silentReads && !answers;
                    i += 1
                ) {
                    await session.read();
                }

                // Only this says if the motor turns. It has a calibration that
                // may be wrong, so it isn't sent to one that answered already.
                live = answers ? null : await session.probe(settings);
            } finally {
                subscription.unsubscribe();
            }

            const order = approveBlindWrite(settings, { answers, live });
            const record = this._journal.add({
                before: null,
                fields: null,
                sent: settings,
            });
            await this._send(
                session,
                order,
                record,
                last ? changedFields(last, settings) : []
            );
        });
    }

    // One at a time, also with other tabs
    private async _run(
        phase: WritePhase,
        failureId: WriteFailure['id'],
        task: (session: WriteSession) => Promise<void>
    ) {
        if (this.snapshot().phase !== 'idle') {
            return;
        }

        let running: Promise<void> = Promise.resolve();
        this._failureId = failureId;
        this._update({ attempt: 0, failure: null, page: 0, phase });
        this._wakeLockService.request('writing');

        try {
            await this._tabLock.write(async () => {
                try {
                    await this._controllerService.whileWriting(
                        (session) => (running = task(session))
                    );
                } finally {
                    // It goes on for a moment when the connection ends.
                    await running.catch(() => {});
                }
            });
        } catch (error) {
            this._note(
                `FAILED ${error instanceof Error ? error.message : error}`
            );
            this._update({
                failure: {
                    id: this._failureId,
                    text: problemText(error, (id, values) =>
                        this._i18nService.get(id, values)
                    ),
                },
            });
        } finally {
            this._wakeLockService.release('writing');
            this._update({ phase: 'idle' });
            await this._refresh();
        }
    }

    private async _send(
        session: WriteSession,
        order: WriteOrder,
        record: WriteRecord,
        names: readonly FieldName[]
    ) {
        const { before, id, sent } = record;
        const earlier = this.snapshot().record;
        let memoryFault = false;
        let confirm = () => {};
        const confirmed = new Promise<void>((resolve) => (confirm = resolve));
        const subscription = session.messages.subscribe((message) => {
            if (isProgramReply(message)) {
                memoryFault = hasMemoryFault(
                    parseShowReply(message, ShowKind.BATTERY)
                );
                this._change(id, { confirmed: true });
                confirm();
            }
        });
        this._note(
            `starts, ${before ? 'with backup' : 'BLIND'}: ${names.join(' ')}`
        );
        this._settingsService.expectWritten(names);
        this._update({ phase: 'sending', record });

        try {
            for (let page = 1; page <= PAGES; page += 1) {
                await session.pause(this.timing.pause);
                this._failureId = 'interrupted';
                await session.sendPage(order);
                this._change(id, { pages: page });
                this._update({ page });
            }

            await Promise.race([confirmed, session.pause(this.timing.answer)]);
        } catch (error) {
            if (!order.isStarted) {
                // Nothing was sent. An earlier write is the last one again.
                this._failureId = 'refused';
                this._journal.remove(id);
                this._settingsService.expectWritten([]);
                this._update({ record: earlier });
            }

            throw error;
        } finally {
            subscription.unsubscribe();
        }

        this._note(
            `byte ${WRITTEN_WEAK_FLUX_BYTE}: ${before?.[WRITTEN_WEAK_FLUX_BYTE] ?? 'unknown'} before, ${sent[WEAK_FLUX_BYTE]} sent`
        );
        this._update({ phase: 'verifying' });
        await this._verify(session, this.snapshot().record!, {
            isLater: false,
            memoryFault,
        });
    }

    // Only two answers in a row that are the same prove what the controller has.
    // Right after sending, it is certainly the one that was written.
    private async _verify(
        session: WriteSession,
        record: WriteRecord,
        {
            isLater,
            memoryFault = false,
        }: { isLater: boolean; memoryFault?: boolean }
    ) {
        let last: Settings | null = null;
        let live: LiveData | null = null;
        let now: Settings | null = null;

        // Also once more when only the live data is missing
        for (let i = 1; i <= this.timing.reads && !live; i += 1) {
            this._update({ attempt: i });
            const read: Settings | null = await session.read();

            if (read) {
                now = last && isSameSettings(read, last) ? read : null;
            }

            last = read;
            live = read && now ? await session.live() : null;
        }

        if (!now) {
            throw new Problem('writeNotRead', 'REV_4722 No two equal answers');
        }

        this._noteReturn();
        const previous = record.check;
        const check: Comparison = {
            isKept:
                !!previous &&
                previous.memoryFault !== null &&
                isSameSettings(previous.now, now) &&
                (this._wasGone || previous.isKept),
            isLater,
            memoryFault: memoryFault || (live && hasMemoryFault(live)),
            now,
            time: steadyNow(),
        };
        this._wasGone = false;
        this._change(record.id, { check });
        const stored = { ...record, check };
        const { missing, otherBytes, unexpected } = resultOf(stored)!;
        this._note(
            `read back: ${writeVerdict(stored)}, memory fault ${check.memoryFault}, missing ${missing.join(' ')}, unexpected ${unexpected.join(' ')}, bytes ${otherBytes.join(' ')}, byte ${WRITTEN_WEAK_FLUX_BYTE} is ${now[WRITTEN_WEAK_FLUX_BYTE]}`
        );
        this._closeOlder(stored, now);

        if (!isLater) {
            session.finish(now);
        }
    }

    // This is what earlier writes to the same controller led to. After one that
    // didn't arrive, and for another controller, they are still true.
    private _closeOlder(record: WriteRecord, now: Settings) {
        if (['old', 'other'].includes(writeVerdict(record))) {
            return;
        }

        for (const older of this._journal.records()) {
            const names = record.fields &&
                older.fields && [...record.fields, ...older.fields];
            const isSameController =
                !isOther(compareWrite(older.sent, now, names)) ||
                (!!older.check &&
                    !!record.before &&
                    isSameSettings(older.check.now, record.before));

            if (older.id < record.id && writeTask(older) && isSameController) {
                this._journal.update(older.id, { isClosed: true });
            }
        }
    }

    private _change(
        id: number,
        changes: Parameters<WriteJournal['update']>[1]
    ) {
        const { record } = this.snapshot();
        this._journal.update(id, changes);
        this._update({ record: record && { ...record, ...changes } });
    }

    // The controller answers. A single lost answer is no restart.
    private _noteReturn() {
        if (
            this._goneSince !== null &&
            steadyNow() - this._goneSince >= this.timing.gone
        ) {
            this._wasGone = true;
        }

        this._goneSince = null;
    }

    private _note(text: string) {
        this._reportService.note(`WRITE ${text}`);
    }

    // Finds what to show: the last write, or one of an earlier visit or another
    // tab that the user still has to do something about.
    private async _refresh() {
        const isOtherWriting = await this._tabLock.isOtherWriting();
        const { phase, record } = this.snapshot();

        if (phase !== 'idle') {
            return;
        }

        if (isOtherWriting) {
            // That tab takes care of it. What it stores last is news too early.
            clearTimeout(this._timer);
            this._timer = setTimeout(
                () => this._refresh(),
                this.timing.otherTab
            );

            return;
        }

        const records = this._journal.records();
        // The user can delete what is stored at any time.
        const last = records.find((x) => x.id === record?.id) ?? record;
        const shown = last?.isClosed ? null : last;
        const find = (task: WriteTask) =>
            records.find((x) => writeTask(x) === task);
        const next = find('problem') ?? find('learning') ?? find('compare');
        this._update({
            record: (shown && writeTask(shown) ? shown : next) ?? shown,
            records,
            task: next ? writeTask(next) : null,
        });
    }

    private _update(changes: Partial<WriteState>) {
        this._state.next({ ...this.snapshot(), ...changes });
    }
}
