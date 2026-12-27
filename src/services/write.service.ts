import { BehaviorSubject } from 'rxjs';
import { changedFields, Settings } from '../controller/field-values';
import {
    approveBlindWrite,
    approveWrite,
    checkWrite,
    compareWrite,
    isSameSettings,
    MEMORY_FAULT,
    WriteOrder,
    WritePlan,
    WriteResult,
} from '../controller/write-order';
import { ControllerService, WriteSession } from './controller.service';
import { di } from 'fudgel';
import { FieldName, fields } from '../fields';
import { I18nService } from '../i18n/i18n.service';
import { isProgramReply, PAGES } from '../controller/protocol';
import { Problem, problemText } from '../controller/problem';
import { ReportService } from './report.service';
import { SettingsService } from './settings.service';
import { WakeLockService } from './wake-lock.service';
import { JOURNAL_KEY, WriteJournal, WriteRecord } from './write-journal';

export const WRITE_LOCK_NAME = 'revvia-write';

// The language file has "write.phase.<phase>" for all but the first.
export type WritePhase = 'idle' | 'reading' | 'sending' | 'verifying';

export interface WriteState {
    // Reading wasn't possible, so writing without it can help.
    canBeBlind: boolean;
    // Why nothing was sent, or why it ended early
    error: string | null;
    // Something was sent since the last button was pressed. Otherwise the
    // controller is as it was.
    isSent: boolean;
    // The controller says that storing failed.
    memoryFault: boolean;
    // The pages that were sent
    page: number;
    phase: WritePhase;
    // The last write, or one that needs attention. Null when there is nothing
    // to say about it.
    record: WriteRecord | null;
    records: WriteRecord[];
    // What was different when it was read back
    result: WriteResult | null;
}

type Locks = Pick<LockManager, 'query' | 'request'>;

// Problems that a write without reading doesn't have. A fault is one of them,
// because wrong settings can be the reason for it.
const BLIND_HELPS = [
    'writeFault',
    'writeNoLive',
    'writeNoRead',
    'writeReadsDiffer',
];

// Something is different that wasn't to be written. When everything was written,
// only the model and versions can tell.
const isOther = ({ missing, otherBytes, unexpected }: WriteResult) =>
    unexpected.length > 0 ||
    otherBytes.length > 0 ||
    missing.some((x) => fields[x].readOnly);

// Writes settings to the controller. This is the only one that does, and only
// when the user asked for it. From top to bottom, a write is:
//
// 1. reading: read twice, and check that the motor stands still
// 2. store the backup on this device
// 3. sending: the 7 pages, once
// 4. verifying: read until two answers in a row are the same, and compare
//
// What is known about the messages is in docs/writing.md.
export class WriteService {
    timing = {
        // Until the controller confirms the write
        answer: 3000,
        // Before each page, like the original software
        pause: 100,
        // How often the settings are read until two answers are the same
        reads: 6,
    };
    private _controllerService: ControllerService;
    private _i18nService = di(I18nService);
    private _journal = new WriteJournal();
    private _reportService = di(ReportService);
    private _settingsService: SettingsService;
    private _state = new BehaviorSubject<WriteState>({
        canBeBlind: false,
        error: null,
        isSent: false,
        memoryFault: false,
        page: 0,
        phase: 'idle',
        record: null,
        records: [],
        result: null,
    });
    private _wakeLockService = di(WakeLockService);

    constructor(
        controllerService = di(ControllerService),
        settingsService = di(SettingsService),
        private _locks: Locks | undefined = globalThis.navigator?.locks
    ) {
        this._controllerService = controllerService;
        this._settingsService = settingsService;
        // Another tab wrote something.
        window.addEventListener('storage', ({ key }) => {
            if (key === JOURNAL_KEY || key === null) {
                this._findOpen();
            }
        });
        this._findOpen();
    }

    // The user doesn't want to know about it any more. The backup stays.
    close() {
        const { phase, record } = this.snapshot();

        if (phase !== 'idle') {
            return;
        }

        if (record?.state === 'open') {
            this._journal.update(record.id, { state: 'closed' });
        }

        this._update({ error: null, record: null, result: null });
        this._findOpen();
    }

    // Reads the settings, to find out what the controller has after a write.
    async check() {
        const { record } = this.snapshot();

        if (record) {
            await this._run('verifying', (session) =>
                this._verify(session, record, false)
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
        await this._run('reading', async (session) => {
            const reads = [await session.read(), await session.read()];
            const live = reads[0] && reads[1] ? await session.live() : null;
            const sent = checkWrite(plan, { live, reads });
            const record = this._journal.add({
                before: reads[1],
                fields: [...plan.fields],
                sent,
            });
            let order: WriteOrder;

            try {
                order = approveWrite(plan, { live, reads }, record);
            } catch (error) {
                this._journal.remove(record.id);

                throw error;
            }

            await this._send(session, order, record, plan.fields);
        });
    }

    // Without reading first. All settings are replaced, and there is no backup.
    async writeBlind(settings: Settings, before: Settings | null) {
        await this._run('sending', async (session) => {
            const order = approveBlindWrite(settings);
            const record = this._journal.add({
                before: null,
                fields: null,
                sent: settings,
            });
            await this._send(
                session,
                order,
                record,
                before ? changedFields(before, settings) : []
            );
        });
    }

    // Finds a write of an earlier visit, or of a tab that crashed, that nobody
    // knows the end of.
    private async _findOpen() {
        const locks = await this._locks?.query?.().catch(() => null);
        const { phase, record } = this.snapshot();
        const records = this._journal.records();

        // Another tab can be writing right now. It takes care of its own.
        const isWriting =
            phase !== 'idle' ||
            locks?.held?.some((x) => x.name === WRITE_LOCK_NAME);

        this._update({
            record: isWriting
                ? record
                : (records.find((x) => x.id === record?.id) ??
                  records.find((x) => x.state === 'open') ??
                  null),
            records,
        });
    }

    // This is what earlier writes to the same controller led to.
    private _closeOlder({ fields: names, id }: WriteRecord, now: Settings) {
        for (const older of this._journal.records()) {
            const result = compareWrite(
                older.sent,
                now,
                names && older.fields && [...names, ...older.fields]
            );

            if (older.id < id && older.state === 'open' && !isOther(result)) {
                this._journal.update(older.id, { state: 'closed' });
            }
        }
    }

    private _note(text: string) {
        this._reportService.note(`WRITE ${text}`);
    }

    // One at a time, also with other tabs
    private async _run(
        phase: WritePhase,
        task: (session: WriteSession) => Promise<void>
    ) {
        const { phase: current, record } = this.snapshot();

        if (current !== 'idle') {
            return;
        }

        // It goes on for a moment when the connection ends.
        let running: Promise<void> = Promise.resolve();
        this._update({
            canBeBlind: false,
            error: null,
            isSent: false,
            memoryFault: false,
            page: 0,
            phase,
            // What happened to an earlier one is only news until the next.
            record:
                phase === 'verifying' || record?.state === 'open'
                    ? record
                    : null,
            result: null,
        });
        this._wakeLockService.request('writing');

        try {
            await this._withLock(() =>
                this._controllerService.whileWriting(
                    (session) => (running = task(session))
                )
            );
        } catch (error) {
            this._note(
                `FAILED ${error instanceof Error ? error.message : error}`
            );
            this._update({
                canBeBlind:
                    error instanceof Problem && BLIND_HELPS.includes(error.id),
                error: problemText(error, (id, values) =>
                    this._i18nService.get(id, values)
                ),
            });
        } finally {
            await running.catch(() => {});
            this._wakeLockService.release('writing');
            this._update({ phase: 'idle' });
        }
    }

    private async _send(
        session: WriteSession,
        order: WriteOrder,
        record: WriteRecord,
        names: readonly FieldName[]
    ) {
        const { id } = record;
        let confirm = () => {};
        const confirmed = new Promise<void>((resolve) => (confirm = resolve));
        const subscription = session.messages.subscribe((message) => {
            if (isProgramReply(message)) {
                this._change(id, { confirmed: true });
                confirm();
            }
        });
        this._note(
            `starts, ${record.before ? 'with backup' : 'BLIND'}: ${names.join(' ')}`
        );
        this._settingsService.expectWritten(names);
        this._update({ page: 0, phase: 'sending', record });

        try {
            for (let page = 1; page <= PAGES; page += 1) {
                await session.pause(this.timing.pause);
                this._update({ isSent: true });
                await session.sendPage(order);
                this._change(id, { pages: page });
                this._update({ page });
            }

            await Promise.race([confirmed, session.pause(this.timing.answer)]);
        } catch (error) {
            if (!order.isStarted) {
                // Nothing was sent.
                this._journal.remove(id);
                this._settingsService.expectWritten([]);
                this._update({
                    isSent: false,
                    record: null,
                    records: this._journal.records(),
                });
            }

            throw error;
        } finally {
            subscription.unsubscribe();
        }

        this._update({ phase: 'verifying' });
        await this._verify(session, this._journal.get(id) ?? record, true);
    }

    // Only two answers in a row that are the same prove what the controller has.
    // "isWritten" is right after sending. Later, it can be another controller.
    private async _verify(
        session: WriteSession,
        record: WriteRecord,
        isWritten: boolean
    ) {
        let last: Settings | null = null;
        let now: Settings | null = null;

        for (let i = 0; i < this.timing.reads && !now; i += 1) {
            const read = await session.read();
            now = read && last && isSameSettings(read, last) ? read : null;
            last = read;
        }

        if (!now) {
            this._note('could not be read back');

            throw new Problem('writeNotRead', 'REV_4722 No two equal answers');
        }

        const live = await session.live();
        const memoryFault = !!live && !!((live.faults >>> MEMORY_FAULT) & 1);
        const result = compareWrite(record.sent, now, record.fields);
        const isStored = isSameSettings(record.sent, now) && !memoryFault;
        this._note(
            `read back: ${isStored ? 'everything stored' : `memory fault ${memoryFault}, missing ${result.missing.join(' ')}, unexpected ${result.unexpected.join(' ')}, bytes ${result.otherBytes.join(' ')}`}`
        );

        if (isWritten) {
            session.finish(now);
        }

        // Another controller says nothing about the one that was written.
        if (isWritten || !isOther(result)) {
            this._change(record.id, { state: isStored ? 'stored' : 'partly' });
            this._closeOlder(record, now);
        }

        this._update({
            memoryFault,
            record: this._journal.get(record.id) ?? record,
            records: this._journal.records(),
            result,
        });
    }

    private _change(
        id: number,
        changes: Parameters<WriteJournal['update']>[1]
    ) {
        this._journal.update(id, changes);
        this._update({
            record: this._journal.get(id) ?? this.snapshot().record,
            records: this._journal.records(),
        });
    }

    private _update(changes: Partial<WriteState>) {
        this._state.next({ ...this.snapshot(), ...changes });
    }

    private async _withLock(action: () => Promise<void>) {
        if (!this._locks) {
            return action();
        }

        await this._locks.request(
            WRITE_LOCK_NAME,
            { ifAvailable: true },
            async (lock) => {
                if (!lock) {
                    throw new Problem('writeOtherTab', 'REV_4723 Another tab');
                }

                await action();
            }
        );
    }
}
