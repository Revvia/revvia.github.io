import {
    approveBlindWrite,
    approveWrite,
    checkWrite,
    differences,
    isSameSettings,
    MEMORY_FAULT,
    WriteOrder,
    WritePlan,
} from '../controller/write-order';
import { BehaviorSubject, combineLatest, Observable } from 'rxjs';
import { changedFields, Settings } from '../controller/field-values';
import {
    ControllerService,
    isConnected,
    WriteSession,
} from './controller.service';
import { di } from 'fudgel';
import { FieldName } from '../fields';
import { I18nService } from '../i18n/i18n.service';
import {
    isProgramReply,
    LiveData,
    PAGES,
    parseShowReply,
    ShowKind,
} from '../controller/protocol';
import {
    accept,
    askAbout,
    Contact,
    ControllerRecord,
    deviations,
    isAnother,
    mostImportant,
    NO_CONTACT,
    readBack,
    Reading,
    recordOf,
    startWrite,
    WriteTask,
    writeTask,
    writeVerdict,
} from '../controller/write-state';
import { Problem, problemText } from '../controller/problem';
import { ReportService } from './report.service';
import { SettingsService } from './settings.service';
import { steadyNow } from '../controller/clock';
import { TabLockService } from './tab-lock.service';
import { WakeLockService } from './wake-lock.service';
import {
    WEAK_FLUX_BYTE,
    WRITTEN_WEAK_FLUX_BYTE,
} from '../controller/write-layout';
import { Backup, isOwn, STATE_KEY, WriteStore } from './write-store';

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
    // How often it is tried
    attempts: number;
    backups: Backup[];
    contact: Contact;
    // Why the last button that was pressed didn't do it
    failure: WriteFailure | null;
    // What is known was stored on this device.
    isStored: boolean;
    // The pages that were sent
    page: number;
    phase: WritePhase;
    // The controller that was written or compared last, or one that needs
    // attention. write-state.ts knows what that means.
    record: ControllerRecord | null;
    // All of them, the last one that was written first
    records: ControllerRecord[];
    // The most important thing to do, about any of them
    task: WriteTask | null;
}

const hasMemoryFault = ({ faults }: LiveData) =>
    !!((faults >>> MEMORY_FAULT) & 1);

const countAll = <T>(source: Observable<T>, size: (x: T) => number) => {
    const counter = { count: 0, stop: () => subscription.unsubscribe() };
    const subscription = source.subscribe((x) => (counter.count += size(x)));

    return counter;
};

// Writes settings to the controller. This is the only one that does, and only
// when the user asked for it. From top to bottom, a write is:
//
// 1. _run: nothing else is sent, also not by other tabs
// 2. write: read twice, check that the motor stands still, and store the backup
//    or writeBlind: make sure that the controller really doesn't say anything
// 3. _send: the 7 pages, once
// 4. _verify: read until two answers in a row are the same, and store them
//
// What that means for the user is only worked out from the stored record of this
// controller, see write-state.ts. What is known about the messages is in
// docs/writing.md.
export class WriteService {
    timing = {
        // Until the controller confirms the write
        answer: 3000,
        // The shortest silence that can be a restart, or another controller
        gone: 3000,
        // Before each page, like the original software
        pause: 100,
        // How often the settings are read until two answers are the same
        reads: 6,
        // How often before a controller counts as silent. Also after writing to
        // a silent one, where no answer is normal.
        silentReads: 3,
        // Nothing takes that long after sending, only a phone that slept. The
        // adapter can be on another controller by then.
        slept: 30000,
        // To look again if another tab finished writing
        otherTab: 1000,
    };
    // Who it was before it became silent. That is still true after a moment.
    private _contactBefore = NO_CONTACT;
    private _controllerService: ControllerService;
    // What it is called when the task that runs now fails
    private _failureId: WriteFailure['id'] = 'refused';
    private _goneSince: number | null = null;
    private _i18nService = di(I18nService);
    // From the first page until it was read back
    private _isAfterSending = false;
    // The controller was silent, or the connection broke. Not only that the user
    // disconnected, or that the live data is paused.
    private _isGone = false;
    // The last answer to this page
    private _lastSeen: number | null = null;
    private _reportService = di(ReportService);
    private _settingsService: SettingsService;
    // The one to show, whatever else is important
    private _shownId: number | null = null;
    // When the last silence began that was long enough for a restart
    private _silence = -Infinity;
    private _state = new BehaviorSubject<WriteState>({
        attempt: 0,
        attempts: 0,
        backups: [],
        contact: NO_CONTACT,
        failure: null,
        isStored: true,
        page: 0,
        phase: 'idle',
        record: null,
        records: [],
        task: null,
    });
    private _store = new WriteStore();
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
        ]).subscribe(([{ error, state }, { current }]) => {
            if (state === 'writing') {
                return;
            }

            if (current) {
                this._noteAnswer();
            } else {
                this._noteSilence(
                    isConnected(state),
                    state === 'paused',
                    !!error || ['noAnswer', 'reconnecting'].includes(state)
                );
            }
        });
        // These come before the answer that they are.
        controllerService.raw().subscribe(() => this._noteBytes());
        controllerService.live().subscribe(() => this._noteAnswer());
        // Another tab wrote something.
        window.addEventListener('storage', ({ key }) => {
            if (key === STATE_KEY || key === null) {
                this._refresh();
            }
        });
        this._refresh();
    }

    // The user goes on with what the controller has instead of what was wanted.
    // This is only about the record. Nothing is sent.
    accept() {
        this._changeShown((record) => {
            const { fields } = deviations(record);
            const { view } = this._settingsService.snapshot();

            // They would be offered for writing again.
            if (view === 'controller') {
                fields.forEach((x) => this._settingsService.revert(x));
            } else if (view === 'file') {
                this._settingsService.closeFile();
            }

            this._note('accepted what the controller has');

            return accept(record);
        });
    }

    // If the controller that is connected is the one of this record. Only the
    // user can know that after a silence. Then it is compared, if it answers.
    async answer(id: number, isSame: boolean) {
        const { contact, phase } = this.snapshot();

        if (phase !== 'idle') {
            return;
        }

        this._note(`controller ${id}: ${isSame ? 'the same' : 'another one'}`);
        this._update({
            contact: isSame
                ? { ...contact, id }
                : { ...contact, others: [...contact.others, id] },
        });

        const record = this._store.get(id);

        if (record?.isStranger) {
            // What was read then was from it, and isn't in the record.
            this._store.put({
                ...record,
                isStranger: false,
                isUnread: record.isUnread || isSame,
            });
        }

        if (isSame) {
            this._shownId = id;
        }

        await this._refresh();

        const { state } = this._controllerService.snapshot();

        if (isSame && isConnected(state) && state !== 'noAnswer') {
            await this.check();
        }
    }

    // The user doesn't want to know about it any more. It is still known for the
    // next write, and the backups stay. While another tab writes, nobody can know
    // yet what there is to close.
    async close() {
        const { record } = this.snapshot();
        const isOtherWriting = await this._tabLock.isOtherWriting();

        if (
            this._changeShown(
                (x) => ({ ...x, isClosed: true }),
                record,
                !isOtherWriting
            )
        ) {
            this._shownId = null;
            this._update({ record: null });
            this._refresh();
        }
    }

    // Reads the settings, to find out what the controller has. "wasOff" is when
    // the user says that it was turned off and on since the last time.
    async check(wasOff = false) {
        const { record } = this.snapshot();

        if (record) {
            await this._run('verifying', 'compare', (session) =>
                this._verify(session, record.id, { isFirst: false, wasOff })
            );
        }
    }

    show(id: number) {
        this._shownId = id;
        this._refresh();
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
            const reads = [
                await this._read(session),
                await this._read(session),
            ];
            const live = reads[0] && reads[1] ? await session.live() : null;
            const evidence = { live, reads };
            const settings = checkWrite(plan, evidence);
            const before = reads[1]!;
            const { contact } = this.snapshot();
            const records = this._store.records();
            this._checkContact();
            const known = recordOf(contact, records, before);
            const time = steadyNow();
            const last =
                known &&
                readBack(known, {
                    fault: hasMemoryFault(live!),
                    isFirst: false,
                    isRestart: this._wasOff(known),
                    isSure: contact.id !== null,
                    settings: before,
                    time,
                });
            await this._send(session, {
                approve: (backup) => approveWrite(plan, evidence, backup),
                backup: {
                    before,
                    fields: [...plan.fields],
                    sent: settings,
                    time,
                },
                last,
                names: plan.fields,
                record: startWrite(last, {
                    before,
                    id: this._store.nextId(),
                    plan,
                    settings,
                    time,
                }),
            });
        });
    }

    // Everything is replaced, and there is no backup. So this is only for a
    // controller that doesn't say anything. When it does after all, the user has
    // to go the normal way, which stores what it has. "before" is what is known
    // from before, to keep the changes of the user.
    async writeBlind(settings: Settings, before: Settings | null) {
        await this._run('reading', 'refused', async (session) => {
            this._checkContact();
            // Before these are stored, too
            const source = {
                before,
                isOwn: isOwn(
                    this._store.backups(),
                    this._store.records(),
                    settings
                ),
            };
            const answers = countAll(session.messages, () => 1);
            // Damaged messages are no messages, but they say that it answers.
            const bytes = countAll(session.raw, (x) => x.length);
            let live: LiveData | null = null;

            try {
                for (
                    let i = 0;
                    i < this.timing.silentReads && !bytes.count;
                    i += 1
                ) {
                    await session.read();
                }

                // Only this says if the motor turns. It has a calibration that
                // may be wrong, so it isn't sent to one that answered already.
                live = bytes.count ? null : await session.probe(settings);
                const { id } = this.snapshot().contact;
                const last = id === null ? null : this._store.get(id);
                const time = steadyNow();
                await this._send(session, {
                    approve: () =>
                        approveBlindWrite(settings, source, {
                            answers: answers.count,
                            bytes: bytes.count,
                            live,
                        }),
                    backup: {
                        before: null,
                        fields: null,
                        sent: settings,
                        time,
                    },
                    last,
                    names: before ? changedFields(before, settings) : [],
                    record: startWrite(last, {
                        before,
                        id: this._store.nextId(),
                        plan: null,
                        settings,
                        time,
                    }),
                });
            } finally {
                answers.stop();
                bytes.stop();
            }
        });
    }

    // Changes what is shown, after the user pressed a button. That is only about
    // "seen", what this tab showed then. Another tab may have changed it since, and
    // then the user has to see that first. Returns false when nothing was changed.
    private _changeShown(
        change: (x: ControllerRecord) => ControllerRecord,
        seen = this.snapshot().record,
        isAllowed = true
    ) {
        if (this.snapshot().phase !== 'idle') {
            return false;
        }

        const isSame = isAllowed && (!seen || this._store.has(seen));

        if (seen && isSame) {
            this._store.put(change(seen));
        }

        this._update({ failure: null });

        if (!isSame) {
            const now = seen && this._store.get(seen.id);
            this._update({ record: now?.isClosed ? null : now });
        }

        this._refresh();

        return isSame;
    }

    private _checkContact() {
        if (askAbout(this.snapshot().contact, this._store.records())) {
            throw new Problem('writeWhich', 'REV_4725 Which controller?');
        }
    }

    // The controller answers. It may be another one when that took too long, also
    // when this page didn't notice it because the phone slept.
    private _noteAnswer() {
        const now = steadyNow();
        const { gone } = this.timing;

        // It is silent for some seconds then. A break ends the write.
        if (this._isAfterSending && now - this._lastSeen! < this.timing.slept) {
            this._lastSeen = now;

            return;
        }

        if (this._lastSeen === null || now - this._lastSeen >= gone) {
            this._setContact(NO_CONTACT);
        } else if (
            this._goneSince !== null &&
            this.snapshot().contact === NO_CONTACT
        ) {
            this._setContact(this._contactBefore);
        }

        this._goneSince = null;
        this._isGone = false;
        this._lastSeen = now;
    }

    // A silence that was long enough for a restart ends with the first byte. A
    // controller that only sends damaged answers isn't off.
    private _noteBytes() {
        if (this._goneSince !== null) {
            const now = steadyNow();

            if (this._isGone && now - this._goneSince >= this.timing.gone) {
                this._silence = this._goneSince;
            }

            this._goneSince = now;
        }
    }

    private _noteSilence(isOpen: boolean, isPaused: boolean, isGone: boolean) {
        if (this._goneSince === null && !isPaused && this._lastSeen !== null) {
            this._contactBefore = this.snapshot().contact;
            this._goneSince = steadyNow();
            this._setContact(NO_CONTACT);
        }

        this._isGone ||= isGone;

        // The next connection can be to anything. So a silence that ended before
        // says nothing about it.
        if (!isOpen) {
            this._silence = -Infinity;
            this._contactBefore = NO_CONTACT;
            this._setContact(NO_CONTACT);
        }
    }

    private _setContact(contact: Contact) {
        if (this.snapshot().contact !== contact) {
            this._update({ contact });
        }
    }

    private async _read(session: WriteSession) {
        const settings = await session.read();

        if (settings) {
            this._noteAnswer();
        }

        return settings;
    }

    // If this page saw a silence since it was read
    private _wasOff({ readTime }: ControllerRecord) {
        return this._silence >= readTime;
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
            this._isAfterSending = false;
            this._update({ phase: 'idle' });
            await this._refresh();
        }
    }

    private async _send(
        session: WriteSession,
        {
            approve,
            backup,
            last,
            names,
            record,
        }: {
            // Right before the first page
            approve: (backup: Backup) => WriteOrder;
            backup: Omit<Backup, 'id'>;
            // What was known about this controller before
            last: ControllerRecord | null;
            names: readonly FieldName[];
            record: ControllerRecord;
        }
    ) {
        const { id } = record;
        const { contact } = this.snapshot();
        const backups = this._store.backups();
        const shownId = this._shownId;
        let memoryFault = false;
        let order: WriteOrder | null = null;
        let confirm = () => {};
        const confirmed = new Promise<void>((resolve) => (confirm = resolve));
        const subscription = session.messages.subscribe((message) => {
            if (order?.isStarted && isProgramReply(message)) {
                memoryFault = hasMemoryFault(
                    parseShowReply(message, ShowKind.BATTERY)
                );
                this._changeWrite(id, { confirmed: true });
                confirm();
            }
        });

        try {
            const stored = this._store.begin(record, backup);
            this._note(
                `starts, ${backup.before ? 'with backup' : 'BLIND'}: ${names.join(' ')}`
            );
            this._settingsService.expectWritten(names);
            this._shownId = id;
            this._update({
                contact: { ...contact, id },
                phase: 'sending',
                record,
            });

            for (let page = 1; page <= PAGES; page += 1) {
                await session.pause(this.timing.pause);
                // Only now, because something can arrive until here.
                order ??= approve(stored);
                this._failureId = 'interrupted';
                this._isAfterSending = true;
                this._lastSeen = steadyNow();
                await session.sendPage(order);
                this._changeWrite(id, { pages: page });
                this._update({ page });
            }

            await Promise.race([confirmed, session.pause(this.timing.answer)]);
        } catch (error) {
            if (!order?.isStarted) {
                // Nothing was sent. What was known before is still true.
                this._failureId = 'refused';
                this._shownId = shownId;
                this._store.undo(id, last, backups);
                this._settingsService.expectWritten([]);

                // The connection may have ended, and then it is unknown.
                if (this.snapshot().contact.id === id) {
                    this._update({ contact });
                }
            } else {
                this._changeWrite(id, {});
            }

            throw error;
        } finally {
            subscription.unsubscribe();
        }

        const { before, sent } = backup;
        this._note(
            `byte ${WRITTEN_WEAK_FLUX_BYTE}: ${before?.[WRITTEN_WEAK_FLUX_BYTE] ?? 'unknown'} before, ${sent[WEAK_FLUX_BYTE]} sent`
        );
        this._update({ phase: 'verifying' });

        try {
            await this._verify(session, id, {
                isFirst: true,
                memoryFault,
                reads: before ? this.timing.reads : this.timing.silentReads,
            });
        } catch (error) {
            this._changeWrite(id, {});

            // It was silent before, and often still is until it was restarted.
            if (
                before ||
                !(error instanceof Problem && error.id === 'writeNotRead')
            ) {
                throw error;
            }
        }
    }

    // Only two answers in a row that are the same prove what the controller has.
    // Right after sending, it is certainly the one that was written.
    private async _verify(
        session: WriteSession,
        id: number,
        {
            isFirst,
            memoryFault = false,
            reads = this.timing.reads,
            wasOff = false,
        }: Pick<Reading, 'isFirst'> & {
            memoryFault?: boolean;
            reads?: number;
            wasOff?: boolean;
        }
    ) {
        let last: Settings | null = null;
        let live: LiveData | null = null;
        let now: Settings | null = null;

        // Also once more when only the live data is missing
        for (let i = 1; i <= reads && !live; i += 1) {
            this._update({ attempt: i, attempts: reads });

            // This page is still awake.
            if (
                this._isAfterSending &&
                steadyNow() - this._lastSeen! < this.timing.slept
            ) {
                this._lastSeen = steadyNow();
            }

            const read = await this._read(session);

            if (read) {
                now = last && isSameSettings(read, last) ? read : null;
            }

            last = read;
            live = read && now ? await session.live() : null;
        }

        if (!now) {
            throw new Problem('writeNotRead', 'REV_4722 No two equal answers');
        }

        const record = this._store.get(id)!;
        const { contact } = this.snapshot();

        if (contact.id !== id) {
            if (isAnother(contact, record)) {
                throw new Problem('writeOther', 'REV_4726 Another controller');
            }

            if (writeTask(record)) {
                throw new Problem('writeWhich', 'REV_4725 Which controller?');
            }
        }

        const next = readBack(record, {
            fault: memoryFault || (live && hasMemoryFault(live)),
            isFirst,
            isRestart: wasOff || this._wasOff(record),
            isSure: contact.id === id,
            settings: now,
            time: steadyNow(),
        });
        this._shownId = id;
        this._store.put(next);
        this._update({ record: next });
        const { bytes, fields } = differences(next.wanted, now);
        this._note(
            `read back: ${writeVerdict(next)}, memory fault ${next.fault}, different ${fields.join(' ')}, bytes ${bytes.join(' ')}, byte ${WRITTEN_WEAK_FLUX_BYTE} is ${now[WRITTEN_WEAK_FLUX_BYTE]}`
        );

        if (isFirst) {
            session.finish(now);
            const { file, view } = this._settingsService.snapshot();

            // It was a file or a backup, and is in the controller now.
            if (view === 'file' && isSameSettings(file!.current, now)) {
                this._settingsService.closeFile(true);
            }
        }
    }

    // A tab without locks may have closed it meanwhile, but nobody has seen yet how
    // this write ends.
    private _changeWrite(
        id: number,
        changes: Partial<ControllerRecord['write']>
    ) {
        const record = this._store.get(id)!;
        const next = {
            ...record,
            isClosed: false,
            write: { ...record.write, ...changes },
        };
        this._store.put(next);
        this._update({ record: next });
    }

    private _note(text: string) {
        this._reportService.note(`WRITE ${text}`);
    }

    // Finds what to show: the last one that this tab was about, or one of an
    // earlier visit or another tab that the user still has to do something about.
    private async _refresh() {
        const isOtherWriting = await this._tabLock.isOtherWriting();

        if (this.snapshot().phase !== 'idle') {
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

        const records = this._store.records();
        const next = mostImportant(records);
        const shown = records.find(
            (x) => x.id === this._shownId && !x.isClosed
        );
        this._update({
            backups: this._store.backups(),
            isStored: this._store.isStored,
            record: shown ?? next,
            records,
            task: next && writeTask(next),
        });
    }

    private _update(changes: Partial<WriteState>) {
        this._state.next({ ...this.snapshot(), ...changes });
    }
}
