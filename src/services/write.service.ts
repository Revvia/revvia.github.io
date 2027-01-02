import {
    approveBlindWrite,
    approveWrite,
    blindSettings,
    checkWrite,
    Differences,
    differences,
    hasUnknownOf,
    isSameSettings,
    MEMORY_FAULT,
    WriteOrder,
    WritePlan,
} from '../controller/write-order';
import { BehaviorSubject, combineLatest, Observable } from 'rxjs';
import { CAN_BYTE } from '../controller/can-setting';
import { changedFields, Settings } from '../controller/field-values';
import {
    ControllerService,
    ControllerState,
    isConnected,
    WriteSession,
} from './controller.service';
import { di } from 'fudgel';
import { FieldName } from '../fields';
import { I18nService } from '../i18n/i18n.service';
import {
    isProgramReply,
    isRestartReply,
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
    isAsRead,
    isOpen,
    mostImportant,
    NO_CONTACT,
    originOf,
    readBack,
    readFrom,
    Reading,
    recordOf,
    startWrite,
    WriteTask,
    writeTask,
    writeVerdict,
} from '../controller/write-state';
import { Presence } from '../controller/presence';
import { PreferenceService } from './preference.service';
import { Problem, problemText } from '../controller/problem';
import { ReportService } from './report.service';
import { SettingsService } from './settings.service';
import { steadyNow } from '../controller/clock';
import { TabLockService } from './tab-lock.service';
import {
    afterStep,
    cannotUnlock,
    isStep,
    unlocked,
    unlockPlan,
    UnlockResult,
    UnlockStep,
} from '../controller/unlock';
import { WakeLockService } from './wake-lock.service';
import {
    WEAK_FLUX_BYTE,
    WRITTEN_WEAK_FLUX_BYTE,
} from '../controller/write-layout';
import { Backup, BACKUPS_KEY, STATE_KEY, WriteStore } from './write-store';
import {
    mayRestart,
    startsLearning,
    WriteSource,
} from '../controller/write-plan';

// The language file has "write.phase.<phase>" for all but the first.
export type WritePhase =
    // Only reads, without a write before
    | 'comparing'
    | 'idle'
    | 'reading'
    // Until it was seen that the controller has restarted, or not
    | 'restarting'
    | 'sending'
    | 'verifying';

export interface UnlockState {
    // Null while it runs
    result: UnlockResult | null;
    // Null before the first one
    step: UnlockStep | null;
}

export interface WriteFailure {
    // Comparing did not work, writing ended early, or nothing was sent. Or
    // everything was sent, but not the restart, or nobody knows if that happened.
    // The language file has "write.failed.<id>".
    id: 'compare' | 'interrupted' | 'notRestarted' | 'refused' | 'restart';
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
    // The last unlock of this tab
    unlock: UnlockState | null;
    // There is something stored that can't be read. With "all", nothing can be
    // written until it was put aside.
    unreadable: 'all' | 'some' | null;
}

const NOTHING: Differences = { bytes: [], fields: [] };

// What the connection does then is part of the write.
const isBusy = (state: ControllerState) =>
    state === 'comparing' || state === 'writing';

const isDifferent = (record: ControllerRecord) => {
    const { bytes, fields } = deviations(record);

    return bytes.length + fields.length > 0;
};

const hasMemoryFault = ({ faults }: LiveData) =>
    !!((faults >>> MEMORY_FAULT) & 1);

// The usual texts are about the page for writing.
const unlockProblem = (error: unknown) => {
    if (error instanceof Problem) {
        if (error.id === 'writeFault') {
            return new Problem('unlockFault', `REV_4752 ${error.message}`);
        }

        if (error.id === 'writeChanged' || error.id === 'writeCompared') {
            return new Problem('unlockRefused', `REV_4753 ${error.message}`);
        }
    }

    return error;
};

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
// 5. _restart, if the user wants that: restart the controller, once, look for the
//    proof of it, and _verify again
//
// An unlock is some of these in a row, see unlock().
//
// What that means for the user is only worked out from the stored record of this
// controller, see write-state.ts. What is known about the messages is in
// /docs/en/revvia/writing/.
export class WriteService {
    timing = {
        // Until the controller confirms the write
        answer: 3000,
        // Before each page, like the original software
        pause: 100,
        // How often the settings are read until two answers are the same
        reads: 6,
        // How often before a controller counts as silent. Also after writing to
        // a silent one, where no answer is normal.
        silentReads: 3,
        // To look again if another tab finished writing
        otherTab: 1000,
        // For storing, before the controller is restarted. Votol's apps wait as
        // long. Versions 30 and 94 store it at once.
        store: 1000,
        // From then until it is read. Before that, it may still have what was
        // sent, and that would look like a success.
        start: 4000,
        // Until it is read again, when nothing shows a restart yet
        look: 2000,
        // How often that is tried
        looks: 4,
    };
    private _controllerService: ControllerService;
    // What it is called when the task that runs now fails
    private _failureId: WriteFailure['id'] = 'refused';
    private _i18nService = di(I18nService);
    private _preferenceService = di(PreferenceService);
    private _reportService = di(ReportService);
    private _settingsService: SettingsService;
    // The one to show, whatever else is important
    private _shownId: number | null = null;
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
        unlock: null,
        unreadable: null,
    });
    private _store = new WriteStore();
    private _timer: ReturnType<typeof setTimeout> | undefined;
    private _wakeLockService = di(WakeLockService);

    constructor(
        controllerService = di(ControllerService),
        settingsService = di(SettingsService),
        private _tabLock = di(TabLockService),
        // If it is still the same controller
        readonly presence = new Presence()
    ) {
        this._controllerService = controllerService;
        this._settingsService = settingsService;
        combineLatest([
            controllerService.status(),
            settingsService.state(),
        ]).subscribe(([{ state }, { controller, current }]) => {
            if (isBusy(state)) {
                return;
            }

            if (current) {
                this._answered();
                this._found(controller!.original);
            } else {
                presence.quiet(state);
                this._showContact();
            }
        });
        controllerService.live().subscribe(() => this._answered());
        // Another tab wrote something.
        window.addEventListener('storage', ({ key }) => {
            if ([BACKUPS_KEY, STATE_KEY, null].includes(key)) {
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

            // They would be offered for writing again.
            if (this._settingsService.snapshot().view === 'file') {
                this._settingsService.closeFile();
            }

            if (this._settingsService.snapshot().viewed) {
                fields.forEach((x) => this._settingsService.revert(x));
            }

            this._note('accepted what the controller has');

            return accept(record);
        });
    }

    // If the controller that is connected is the one of this record, and if it was
    // off since it was read last. Only the user can know that after a silence.
    // Then it is compared, if it answers.
    async answer(id: number, isSame: boolean, wasOff: boolean | null = false) {
        const { contact, phase } = this.snapshot();

        if (phase !== 'idle') {
            return;
        }

        this._note(
            `controller ${id}: ${isSame ? `the same, off: ${wasOff}` : 'another one'}`
        );
        const others = contact.others.filter((x) => x !== id);
        this._setContact(
            isSame
                ? { doubt: null, id, others, wasOff }
                : { ...contact, doubt: null, others: [...others, id] }
        );

        if (isSame) {
            this._shownId = id;
        }

        await this._refresh();

        const { state } = this._controllerService.snapshot();

        // Also one that the user has closed. It is shown again then.
        if (isSame && isConnected(state) && state !== 'noAnswer') {
            await this._compare(id);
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

    // The user has seen the page and goes on. A result with nothing left to do isn't
    // shown again, and neither is why nothing was sent.
    leave(isDone: boolean) {
        const { failure, phase } = this.snapshot();

        if (phase !== 'idle') {
            return;
        }

        if (failure?.id === 'refused') {
            this._update({ failure: null });
        }

        if (isDone) {
            this.close();
        }
    }

    // Asks once more, for when the user said "another one" by mistake.
    askAgain(id: number) {
        const { contact, phase } = this.snapshot();

        if (phase === 'idle') {
            this._shownId = id;
            this._ask(id, contact);
            this._refresh();
        }
    }

    // Reads the settings, to find out what the controller has. "wasOff" is when
    // the user says that it was turned off and on since the last time.
    async check(wasOff = false) {
        const { record } = this.snapshot();

        if (record) {
            await this._compare(record.id, wasOff || null);
        }
    }

    // The same for a user who doesn't need a proof of a restart
    async checkAnyway() {
        const { record } = this.snapshot();

        if (record) {
            await this._compare(record.id, null, true);
        }
    }

    // Moves what can't be read out of the way, after the user agreed. Nothing is
    // deleted.
    putAside() {
        if (this.snapshot().phase === 'idle') {
            const isDone = this._store.putAside();
            this._note(`put aside what can not be read: ${isDone}`);
            this._refresh();
        }
    }

    // Restarts the controller that was written last and compares, after the user
    // asked for that. The page only offers it when mayRestart() says so.
    async restart() {
        const { record } = this.snapshot();

        if (record) {
            await this._run('restarting', 'restart', async (session) => {
                await this._restart(session, record.id);
            });
        }
    }

    show(id: number) {
        this._shownId = id;
        this._refresh();
    }

    snapshot() {
        return this._state.getValue();
    }

    // What is known about settings that are on the screen, and about the controller
    // that they would be written to. "now" is what it has, when that is known.
    source(): WriteSource {
        const { controller, current, viewed } =
            this._settingsService.snapshot();

        return this._sourceOf(
            viewed?.original ?? null,
            controller && current ? controller.original : null
        );
    }

    private _sourceOf(
        viewed: Settings | null,
        now: Settings | null
    ): WriteSource {
        const { backups, contact, records } = this.snapshot();
        const known = now
            ? recordOf(contact, records, now)
            : (records.find((x) => x.id === contact.id) ?? null);
        const id = known?.id ?? null;

        return {
            had: readFrom(id, records, backups),
            // As the user said, although nothing was compared since
            known:
                known && contact.wasOff
                    ? { ...known, mayBeMixed: false }
                    : known,
            origin: viewed ? originOf(viewed, id, records, backups) : 'file',
        };
    }

    state() {
        return this._state.asObservable();
    }

    // The plan is what the user has confirmed, and "left" what the user left out of
    // a backup. With "restarts", the controller is restarted and compared after it.
    async write(plan: WritePlan, left = NOTHING, restarts = false) {
        await this._run('reading', 'refused', async (session) => {
            const record = await this._writePlan(session, plan, { left });

            if (restarts && mayRestart(plan, record)) {
                await this._restart(session, record.id);
            }
        });
    }

    // Why the factory mode of this controller can't be ended, or null
    cannotUnlock(settings: Settings, faults: readonly number[] = []) {
        const { contact, records } = this.snapshot();

        return cannotUnlock(settings, {
            faults,
            isAsked: !!askAbout(contact, records, true, settings),
            known: this._sourceOf(null, settings).known,
        });
    }

    // Shows what has to be solved on the page for writing before these settings can be
    // unlocked, also when the user closed that. When there is nothing left to do, it asks
    // once more, because only the answer can say that the controller was off.
    showObstacle(settings: Settings) {
        const { contact, phase, records } = this.snapshot();
        const record =
            askAbout(contact, records, true, settings) ??
            this._sourceOf(null, settings).known;

        if (phase !== 'idle' || !record) {
            return;
        }

        const open = { ...record, isClosed: false };

        if (this._changeShown(() => open, record)) {
            this.show(record.id);

            if (!writeTask(open)) {
                this.askAgain(record.id);
            }
        }
    }

    // Ends the factory mode, after the user confirmed the settings and the new limit. The
    // steps are in unlock.ts. Each one is a write, a restart and a comparison, and the
    // next one only comes when the controller has exactly what it should have by then. Only
    // a wrong undervoltage is put back at once. So wherever this ends early, it has the
    // settings from before, or the page for writing says what is wrong and offers them.
    async unlock(before: Settings, limit: number) {
        if (this.snapshot().phase !== 'idle') {
            return;
        }

        this._update({ unlock: { result: null, step: null } });
        await this._run('reading', 'refused', (session) =>
            this._unlock(session, before, limit)
        );

        const { failure, unlock } = this.snapshot();

        if (unlock && !unlock.result) {
            const isUnsent =
                failure?.id === 'refused' &&
                [null, 'limits'].includes(unlock.step);
            this._update({
                unlock: {
                    ...unlock,
                    result: isUnsent ? 'notStarted' : 'failed',
                },
            });
        }
    }

    // The user has seen how the unlock ended.
    closeUnlock() {
        if (this.snapshot().phase === 'idle') {
            this._update({ unlock: null });
        }
    }

    // Everything is replaced, and there is no backup. So this is only for a
    // controller that doesn't say anything. When it does after all, the user has
    // to go the normal way, which stores what it has.
    // "factory" is the same as in a plan.
    async writeBlind(confirmed: Settings, factory?: Settings) {
        await this._run('reading', 'refused', async (session) => {
            // It would look like silence when the adapter hears damaged answers.
            if (this._controllerService.isBridge) {
                throw new Problem('bridgeReadFirst', 'REV_4740 Not read');
            }

            this._checkContact(null);
            this._load();
            const { had, known: last } = this._sourceOf(null, null);
            const wanted = blindSettings(confirmed, had);
            // The changes of the user may be in the controller after this.
            const { controller, last: old } = this._settingsService.snapshot();
            const edited = (controller ?? old)?.original;
            // What is left over from other pages is different each time. When
            // something else is, there is no order for it.
            const settings = isSameSettings(wanted, confirmed)
                ? wanted
                : confirmed;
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
                const time = steadyNow();
                await this._send(session, {
                    approve: () =>
                        approveBlindWrite(
                            settings,
                            had,
                            {
                                answers: answers.count,
                                bytes: bytes.count,
                                live,
                            },
                            factory
                        ),
                    backup: {
                        before: null,
                        fields: null,
                        sent: settings,
                        time,
                    },
                    last,
                    names: edited ? changedFields(edited, settings) : [],
                    record: startWrite(last, {
                        before: null,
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

    // Reads, checks, stores the backup, sends and reads back. Returns the record from
    // before sending. The unlock is more than one write, but the user sees it as one: with
    // the settings from before the first one, and what the controller should have in the
    // end. Its backup is stored with the first one.
    private async _writePlan(
        session: WriteSession,
        plan: WritePlan,
        {
            left = NOTHING,
            unlock,
        }: {
            left?: Differences;
            unlock?: { backup?: Backup; before: Settings };
        } = {}
    ): Promise<ControllerRecord> {
        const reads = [await this._read(session), await this._read(session)];
        const live = reads[0] && reads[1] ? await session.live() : null;
        const evidence = { live, reads };
        const settings = checkWrite(plan, evidence);
        const before = reads[1]!;
        this._found(before);
        this._checkContact(before);
        this._load();
        const { had, known } = this._sourceOf(null, before);

        // Nobody knows what this data does, so it can only go back.
        if (
            plan.bytes.some((x) => x !== CAN_BYTE) &&
            !hasUnknownOf(plan.desired, had)
        ) {
            throw new Problem('writeChanged', 'REV_4728 Unknown data');
        }

        const time = steadyNow();
        const last =
            known &&
            readBack(known, {
                fault: hasMemoryFault(live!),
                isFirst: false,
                isRestart: !!this.snapshot().contact.wasOff,
                settings: before,
                time,
            });

        // It would be written over before the user knows about it.
        if (last && !isAsRead(known, before) && isDifferent(last)) {
            this._store.put(last);
            this._shownId = last.id;
            this._setContact({ ...this.presence.contact, wasOff: null });
            throw new Problem('writeCompared', 'REV_4731 It is different');
        }

        // Checked here, because it was only the page that knew it until now.
        if (last?.mayBeMixed) {
            throw new Problem('writeMixed', 'REV_4741 Not restarted yet');
        }

        const started = startWrite(last, {
            before,
            had,
            hadFault: hasMemoryFault(live!),
            id: this._store.nextId(),
            left,
            plan,
            settings,
            time,
        });
        const wanted = unlock ? unlocked(unlock.before) : settings;
        const backup = unlock?.backup ?? {
            before,
            fields: unlock ? changedFields(before, wanted) : [...plan.fields],
            sent: wanted,
            time,
        };
        const record = unlock
            ? {
                  ...started,
                  wanted,
                  write: {
                      ...started.write,
                      fields: backup.fields,
                      time: backup.time,
                  },
              }
            : started;
        // The backup of the unlock has other settings than this write, but they have to
        // be right, too. Only numbers that are never written back can be different.
        const isOfUnlock = (stored: Backup) =>
            !!unlock &&
            !!stored.before &&
            isSameSettings(stored.before, unlock.before) &&
            stored.sent.join() === wanted.join();
        await this._send(session, {
            approve: (stored) =>
                approveWrite(
                    plan,
                    evidence,
                    isOfUnlock(stored) ? { before, sent: settings } : stored
                ),
            backup,
            last,
            names: plan.fields,
            record,
        });

        return record;
    }

    private async _unlock(
        session: WriteSession,
        before: Settings,
        limit: number
    ) {
        this._load();
        const cannot = this.cannotUnlock(before);

        if (cannot) {
            throw new Problem('unlockRefused', `REV_4751 ${cannot}`);
        }

        let backup: Backup | undefined;
        let next: UnlockResult | UnlockStep = 'limits';
        let now = before;

        while (isStep(next)) {
            const step: UnlockStep = next;
            this._failureId = 'refused';
            this._note(`unlock: ${step}, limit ${limit}`);
            this._update({
                attempt: 0,
                page: 0,
                phase: 'reading',
                unlock: { result: null, step },
            });
            const { id } = await this._writePlan(
                session,
                unlockPlan(step, now, before, limit),
                { unlock: { backup, before } }
            ).catch((error) => {
                throw unlockProblem(error);
            });
            backup ??= this._store.backups().find((x) => x.controller === id);
            const shown = await this._restart(session, id, true);
            const { isRestarted, now: read, write } = this._store.get(id)!;
            now = read!;
            next = afterStep(step, {
                before,
                isRestarted,
                isUnconfirmed:
                    this._controllerService.isBridge && !write.confirmed,
                limit,
                now,
                shown,
            });
        }

        this._note(`unlock: ${next}`);
        this._update({
            unlock: { ...this.snapshot().unlock!, result: next },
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

    private _ask(id: number, contact: Contact) {
        this._setContact({
            doubt: id,
            id: null,
            others: contact.others.filter((x) => x !== id),
            wasOff: null,
        });
    }

    // "now" is what the controller has, when that is known.
    private _checkContact(now: Settings | null) {
        const { contact } = this.snapshot();

        if (askAbout(contact, this._store.records(), true, now)) {
            throw new Problem('writeWhich', 'REV_4725 Which controller?');
        }
    }

    // Every time that the settings were read, whatever that was for. When they
    // aren't the ones that were read last from this controller, only the user
    // can know why.
    private _found(now: Settings) {
        const { contact, record: shown } = this.snapshot();
        const id = contact.id ?? shown?.id;
        const record = id === undefined ? null : this._store.get(id);

        if (
            record &&
            !record.isUnread &&
            contact.wasOff === null &&
            contact.doubt !== record.id &&
            !isAnother(contact, record) &&
            !isAsRead(record, now)
        ) {
            this._ask(record.id, contact);
        }
    }

    private _answered() {
        this.presence.answered();
        this._showContact();
    }

    // What another tab stored, before it is decided what to send
    private _load() {
        this._update({
            backups: this._store.backups(),
            records: this._store.records(),
        });
    }

    private _compare(id: number, wasOff: true | null = null, isAnyway = false) {
        return this._run('comparing', 'compare', (session) => {
            // It is as the user said until this ends, however long it takes.
            this.presence.hold(this.snapshot().contact.wasOff !== null);

            return this._verify(session, id, {
                isAnyway,
                isFirst: false,
                wasOff,
            });
        });
    }

    private _setContact(contact: Contact) {
        this.presence.contact = contact;
        this._showContact();
    }

    private _showContact() {
        const { contact } = this.presence;

        if (this.snapshot().contact !== contact) {
            this._update({ contact });
        }
    }

    private async _read(session: WriteSession) {
        const settings = await session.read();

        if (settings) {
            this._answered();
        }

        return settings;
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
        this._update({
            attempt: 0,
            failure: null,
            page: 0,
            phase,
        });
        this._wakeLockService.request('writing');

        try {
            await this._tabLock.write(async () => {
                try {
                    await this._controllerService.whileWriting(
                        (session) => (running = task(session)),
                        phase === 'comparing' ? 'comparing' : 'writing'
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
            this.presence.hold(false);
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
            // With an ID, it is stored already.
            backup: Omit<Backup, 'controller' | 'id'> | Backup;
            // What was known about this controller before
            last: ControllerRecord | null;
            names: readonly FieldName[];
            record: ControllerRecord;
        }
    ) {
        const { id } = record;
        const { contact } = this.presence;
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
                this._changeWrite(
                    id,
                    { confirmed: true },
                    // Also when nothing can be read after this
                    memoryFault
                );
                confirm();
            }
        });

        try {
            // Until the controller confirms it
            const mayBeMixed = this._controllerService.isBridge;
            const stored = this._store.begin(
                { ...record, mayBeMixed },
                { ...backup, controller: id }
            );
            this._note(
                `starts, ${backup.before ? 'with backup' : 'BLIND'}: ${names.join(' ')}`
            );
            this._settingsService.expectWritten(names);
            this._shownId = id;
            this._setContact({ ...contact, doubt: null, id, wasOff: null });
            this._update({ phase: 'sending', record: this._store.get(id)! });

            for (let page = 1; page <= PAGES; page += 1) {
                await session.pause(this.timing.pause);
                // Only now, because something can arrive until here.
                order ??= approve(stored);
                this._failureId = 'interrupted';
                this.presence.hold(true);
                await session.sendPage(order);
                this._changeWrite(id, { pages: page });
                this._update({ page });
            }

            await Promise.race([confirmed, session.pause(this.timing.answer)]);
        } catch (error) {
            const isUnsent =
                error instanceof Problem && error.id === 'bridgeNotSent';

            if (!order?.isStarted || isUnsent) {
                // Nothing was sent. What was known before is still true.
                this._failureId = 'refused';
                this._shownId = shownId;
                this._store.undo(id, last, backups);
                this._settingsService.expectWritten([]);

                // The connection may have ended, and then it is unknown.
                if (this.presence.contact.id === id) {
                    this._setContact(contact);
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

    // The settings were sent completely and read back. This sends one message, and
    // never again, whatever happens. Returns what the controller had right before that.
    private async _restart(
        session: WriteSession,
        id: number,
        // The factory mode is on, and the user agreed to restart it.
        isUnlock = false
    ) {
        this._failureId = 'notRestarted';
        this._update({ attempt: 0, phase: 'restarting' });
        await session.pause(this.timing.store);
        const sent = await this._read(session);
        const live = sent && (await session.live());

        if (this.snapshot().contact.id !== id) {
            throw new Problem('writeWhich', 'REV_4733 Which controller?');
        }

        if (!live) {
            throw new Problem('writeNoLive', 'REV_4734 No live data');
        }

        if (live.rpm !== 0) {
            throw new Problem(
                'writeMotor',
                `REV_4735 Motor at ${live.rpm} RPM`
            );
        }

        // Another tab can have changed it since the user agreed.
        if (
            isUnlock
                ? startsLearning(sent)
                : !mayRestart(null, this._store.get(id))
        ) {
            throw new Problem('writeOnlyByHand', 'REV_4737 Not by itself');
        }

        const hadFault = hasMemoryFault(live);
        let isAnswered = false;
        let hasRestarted = false;
        const subscription = session.messages.subscribe((message) => {
            isAnswered ||= isRestartReply(message);
        });

        try {
            this._note(`restarting, memory fault ${hadFault}`);
            this._failureId = 'restart';
            this.presence.hold(true);
            await session.sendRestart();
            this._changeWrite(id, { isReset: true });
            await session.pause(this.timing.start);
            this.presence.waiting();
            await session.followChannel(sent);
            hasRestarted =
                // What was sent in the factory mode is gone. Only a restart does that.
                (isUnlock && (await this._isGone(session, sent))) ||
                (hadFault &&
                    (await this._isFaultCleared(session)) &&
                    // Only a restart of the controller ends a mix, not one of the
                    // drive.
                    (isAnswered || !this._store.get(id)?.mayBeMixed));
            this._note(
                `restart seen: ${hasRestarted}, fault before ${hadFault}, answer ${isAnswered}`
            );
        } finally {
            subscription.unsubscribe();
        }

        // An adapter for CAN frames only passes on the answer of the controller, so this ends the
        // mix. It is no proof that the drive restarted. The blue adapter gives the same
        // answer when only the adapter restarts.
        if (isAnswered && this._controllerService.isBridge) {
            this._store.put({ ...this._store.get(id)!, mayBeMixed: false });
        }

        this._update({ phase: 'verifying' });
        // Without a proof that is no failure. The page says what is left to do.
        await this._verify(session, id, {
            isFirst: false,
            wasOff: hasRestarted,
        });

        return sent;
    }

    private async _isGone(session: WriteSession, sent: Settings) {
        this.presence.waiting();
        const now = await this._read(session);

        return !!now && !isSameSettings(now, sent);
    }

    // A write sets the memory fault, and only a start clears what is shown of it:
    // of the controller, or of the drive. So when the motor turns, it is no proof.
    // The answer to RESET is none either, and some adapters don't pass it on.
    private async _isFaultCleared(session: WriteSession) {
        const { look, looks } = this.timing;

        for (let i = 1; i <= looks; i += 1) {
            this.presence.waiting();
            const live = (await this._read(session)) && (await session.live());

            if (live && (live.rpm !== 0 || !hasMemoryFault(live))) {
                return live.rpm === 0;
            }

            if (i < looks) {
                await session.pause(look);
            }
        }

        return false;
    }

    // Only two answers in a row that are the same prove what the controller has.
    // Right after sending, it is certainly the one that was written.
    private async _verify(
        session: WriteSession,
        id: number,
        {
            isAnyway = false,
            isFirst,
            memoryFault = false,
            reads = this.timing.reads,
            wasOff = null,
        }: Pick<Reading, 'isAnyway' | 'isFirst'> & {
            memoryFault?: boolean;
            reads?: number;
            // Null is what the user said before.
            wasOff?: boolean | null;
        }
    ) {
        let last: Settings | null = null;
        let live: LiveData | null = null;
        let now: Settings | null = null;

        // Also once more when only the live data is missing
        for (let i = 1; i <= reads && !live; i += 1) {
            this._update({ attempt: i, attempts: reads });

            this.presence.waiting();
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
        const isCertain = contact.id === id;
        const isRestart = wasOff ?? contact.wasOff;

        // What is on the screen is what was read now. But after sending, only
        // when it is certainly the same one.
        if (!isFirst || isCertain) {
            session.finish(now, isFirst);
        }

        if (isAnother(contact, record)) {
            throw new Problem('writeOther', 'REV_4726 Another controller');
        }

        const isNew = !isAsRead(record, now);
        const isDone = !writeTask(record) && !isOpen(record);

        // The user has to say first which one it is, and if it was off.
        if (
            isCertain
                ? isNew && !record.isUnread && isRestart === null
                : isNew || !isDone
        ) {
            this._ask(id, contact);

            return;
        }

        if (isCertain) {
            this._setContact({ ...contact, wasOff: null });
        }

        const next = readBack(record, {
            fault: memoryFault || (live && hasMemoryFault(live)),
            // Usually, matching settings are enough, and the user has nothing to
            // compare. Not where a restart can change them again.
            isAnyway:
                isAnyway ||
                (!this._preferenceService.needsProof() &&
                    mayRestart(null, record)),
            isFirst,
            isRestart: !!isRestart,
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
        changes: Partial<ControllerRecord['write']>,
        hasFault = false
    ) {
        const record = this._store.get(id)!;
        const next = {
            ...record,
            fault: hasFault || record.fault,
            isClosed: false,
            mayBeMixed: !!record.mayBeMixed && !changes.confirmed,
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
            unreadable: this._store.unreadable,
        });
    }

    private _update(changes: Partial<WriteState>) {
        this._state.next({ ...this.snapshot(), ...changes });
    }
}
