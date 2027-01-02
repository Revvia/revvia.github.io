import {
    BehaviorSubject,
    combineLatest,
    merge,
    Observable,
    Subject,
} from 'rxjs';
import { BluetoothService, BluetoothState } from './bluetooth.service';
import { adapterChannel, selectedChannel } from '../controller/can-channel';
import { changedFields, Settings } from '../controller/field-values';
import { CHANNELS, USUAL_CHANNEL } from '../controller/channels';
import { ControllerLink, LinkSession } from '../controller/controller-link';
import { di } from 'fudgel';
import type { CanUploadOptions } from '../firmware/can-upload';
import type { FirmwareImage } from '../firmware/image';
import { FirmwareOrder, UploadPort } from '../firmware/upload';
import { distinctUntilChanged, filter, map } from 'rxjs/operators';
import { I18nService } from '../i18n/i18n.service';
import {
    PAGES,
    isShowReply,
    ldgetPayload,
    LiveData,
    PageCollector,
    parseShowReply,
    ShowKind,
    showPayload,
    toHex,
} from '../controller/protocol';
import { LogService } from './log.service';
import { MessageService, MessageState } from './message.service';
import { Problem, problemText } from '../controller/problem';
import { RemoteOrder } from '../controller/remote-control';
import { ReportService } from './report.service';
import { SerialService, SerialState } from './serial.service';
import { SettingsService } from './settings.service';
import { steadyNow } from '../controller/clock';
import { TabLockService } from './tab-lock.service';
import { WriteOrder } from '../controller/write-order';

export type TransportState = 'closed' | 'connecting' | 'open' | 'reconnecting';

export interface ControllerConnection {
    // In %, when this connection can hear the battery and it says so
    batteryLevel?(): number | null;
    cancelFirmware(order: FirmwareOrder): Promise<void>;
    // It looks like the blue adapter. This one and isBridge can use other CAN channels.
    isBlueAdapter?(): boolean;
    // It only passes on CAN frames, such as the Revvia CAN Bridge. Then it only writes after
    // reading.
    isBridge?(): boolean;
    close(): void;
    // What happens to the connection, to add to the problem report
    events: Observable<string>;
    // Why a connection ended, if the user didn't ask for it
    lost: Observable<Error>;
    // Payloads of complete messages, 20 bytes each
    messages: Observable<number[]>;
    // Fails when a write is not possible, before anything changes.
    prepareWrite?(): Promise<void>;
    // Everything that arrives, exactly as it was delivered
    raw: Observable<Uint8Array>;
    // For when a message may be half sent. Ends this connection and connects
    // again by itself. Returns false when that isn't possible.
    restart(): boolean;
    send(payload: Uint8Array): Promise<void>;
    // Moves the adapter to another CAN channel. "sending" gets the message for that, if
    // there is one.
    sendAdapterChannel(
        channel: string,
        sending: (payload: Uint8Array) => void
    ): Promise<void>;
    // The same as sendPage() for the message that restarts the blue adapter. Only that
    // one gets it.
    sendAdapterRestart(sending: (payload: Uint8Array) => void): Promise<void>;
    // Sends the next part of a firmware file. Only the blue adapter gets it.
    sendFirmware(order: FirmwareOrder): Promise<void>;
    // Sends the next page of settings. "sending" gets it right before that.
    sendPage(
        order: WriteOrder,
        sending: (payload: Uint8Array) => void
    ): Promise<void>;
    // The same for a message of remote control
    sendRemote(
        order: RemoteOrder,
        sending: (payload: Uint8Array) => void
    ): Promise<void>;
    // The same for the message that restarts the controller
    sendRestart(sending: (payload: Uint8Array) => void): Promise<void>;
    state: Observable<TransportState>;
    // As updateOverCan(). Only with isBridge.
    updateFirmware?(
        image: FirmwareImage,
        options: CanUploadOptions
    ): Promise<boolean>;
}

// The language file has "state.<state>" for each.
export type ControllerState =
    | 'notConnected'
    | 'connecting'
    // Bluetooth dropped and is trying to come back
    | 'reconnecting'
    | 'reading'
    // Connected to the adapter, but the vehicle is silent. This keeps trying.
    | 'noAnswer'
    // Asks on the other CAN channels
    | 'searching'
    | 'live'
    | 'paused'
    // Settings are read to compare them. Nothing else is sent meanwhile.
    | 'comparing'
    // The app controls the motor.
    | 'remote'
    // The controller or the adapter restarts, without a write before it.
    | 'restarting'
    // The adapter gets firmware, or the controller does.
    | 'updating'
    // Like comparing, before, during and after writing them
    | 'writing';

export interface ControllerStatus {
    // The CAN channel where the controller answered last. Null when that isn't known, such
    // as on the serial connector.
    channel: string | null;
    // Counts controllers. It changes when another one may be answering.
    connection: number;
    // Why the connection ended, in plain language. The next connection clears
    // it. A silent vehicle is a state and not an error.
    error: string | null;
    // When that happened
    errorTime: Date | null;
    state: ControllerState;
}

// Connected, and nothing else uses the connection
export const isFree = (state: ControllerState) =>
    state === 'reading' ||
    state === 'noAnswer' ||
    state === 'searching' ||
    state === 'live' ||
    state === 'paused';

export const isConnected = (state: ControllerState) =>
    isFree(state) ||
    state === 'comparing' ||
    state === 'remote' ||
    state === 'restarting' ||
    state === 'updating' ||
    state === 'writing';

// What remote control can do while nothing else uses the connection. Everything
// fails after the connection ended.
export interface RemoteSession {
    // What the controller says to each message
    answers: Observable<LiveData>;
    // Null without a complete answer
    read(): Promise<Settings | null>;
    // Resolves when the next one can be sent. Fails with Unanswered when the
    // controller did not answer this one, and then it ends remote control by itself.
    send(order: RemoteOrder): Promise<void>;
}

// What a restart can do while nothing else uses the connection. Everything fails after
// the connection ended.
export interface RestartSession {
    // The same as in WriteSession
    followChannel(settings: Settings): Promise<void>;
    // Null without an answer. Only right after read().
    live(): Promise<LiveData | null>;
    pause(ms: number): Promise<void>;
    // Null without a complete answer
    read(): Promise<Settings | null>;
    sendAdapterRestart(): Promise<void>;
    // Only right after live(), unless the controller is silent. There is no way to know
    // if it does it.
    sendRestart(isSilent: boolean): Promise<void>;
}

// What an update of the firmware can do while nothing else uses the connection.
// Everything fails after the connection ended.
export interface UpdateSession extends UploadPort {
    // Throws when the last answer is so old that another controller could be there.
    checkAwake(): void;
    // Null without an answer. Only right after read().
    live(): Promise<LiveData | null>;
    // Resolves when no message arrived for this long
    quiet(ms: number): Promise<void>;
    // Null without a complete answer
    read(): Promise<Settings | null>;
    // As updateOverCan(). Only with isBridge, and then nothing else of this sends firmware.
    updateOverCan(
        image: FirmwareImage,
        options: CanUploadOptions
    ): Promise<boolean>;
}

// What a write can do while nothing else uses the connection. Everything fails
// after the connection ended.
export interface WriteSession {
    // After a restart with these settings, the controller can be on another CAN channel.
    followChannel(settings: Settings): Promise<void>;
    // The controller has these now, because of a write or not.
    finish(settings: Settings, isWritten: boolean): void;
    // Null without an answer. Only right after read().
    live(): Promise<LiveData | null>;
    messages: Observable<number[]>;
    pause(ms: number): Promise<void>;
    // The same for a controller that couldn't be read. The request has the
    // calibration of these settings, which are the ones that would be written
    // next.
    probe(settings: Settings): Promise<LiveData | null>;
    // Everything that arrives, also when it is no message
    raw: Observable<Uint8Array>;
    // Null without a complete answer. Never one to an earlier request.
    read(): Promise<Settings | null>;
    sendPage(order: WriteOrder): Promise<void>;
    // Only right after live(). There is no way to know if the controller does it.
    sendRestart(): Promise<void>;
}

const defaultConnection = (): ControllerConnection => {
    const bluetoothService = di(BluetoothService);
    const messageService = di(MessageService);
    const serialService = di(SerialService);

    return {
        batteryLevel: () => bluetoothService.batteryLevel,
        cancelFirmware: (order) => messageService.cancelFirmware(order),
        isBlueAdapter: () => serialService.isBlueAdapter(),
        isBridge: () => bluetoothService.isBridge,
        close: () => {
            bluetoothService.disconnect();
            serialService.disconnect();
        },
        events: di(LogService).events(),
        lost: merge(bluetoothService.lost(), serialService.lost()),
        messages: messageService.listen(),
        prepareWrite: () => bluetoothService.prepareWrite(),
        raw: merge(bluetoothService.receive(), serialService.receive()),
        // A cable that doesn't send has to be plugged in again.
        restart: () => bluetoothService.restart(),
        send: (payload) => messageService.sendMessage(payload),
        sendAdapterChannel: (channel, sending) =>
            bluetoothService.isBridge
                ? bluetoothService.useChannel(channel)
                : messageService.sendAdapterChannel(channel, sending),
        sendAdapterRestart: (sending) =>
            messageService.sendAdapterRestart(sending),
        sendFirmware: (order) => messageService.sendFirmware(order),
        sendPage: (order, sending) => messageService.sendPage(order, sending),
        sendRemote: (order, sending) =>
            messageService.sendRemote(order, sending),
        sendRestart: (sending) => messageService.sendRestart(sending),
        state: combineLatest([
            messageService.state(),
            bluetoothService.state(),
            serialService.state(),
        ]).pipe(
            map(([message, bluetooth, serial]): TransportState => {
                if (message === MessageState.OPEN) {
                    return 'open';
                }

                if (bluetooth === BluetoothState.RECONNECTING) {
                    return 'reconnecting';
                }

                // Connected is for a moment, until messages can be sent.
                return bluetooth !== BluetoothState.CLOSED ||
                    serial === SerialState.PENDING ||
                    serial === SerialState.CONNECTED
                    ? 'connecting'
                    : 'closed';
            }),
            distinctUntilChanged()
        ),
        updateFirmware: (image, options) =>
            bluetoothService.updateFirmware(image, options),
    };
};

// Talks to the controller. By itself, it only sends LDGET and SHOW, which read, and
// moves the adapter to another CAN channel: when nobody answers, and after a restart that
// changed the one of the controller.
// WriteService sends settings and restarts the controller, with whileWriting(), and
// RemoteService controls the motor, with whileRemote(). FirmwareService updates the
// firmware, with whileUpdating(). RestartService restarts the controller or the
// adapter, with whileRestarting(). Nothing ever sends anything else that changes the
// controller.
//
// One loop runs for as long as there is a connection. It reads the settings and
// then asks for live data. SHOW contains the calibration, so it may only be
// sent to the controller that the calibration came from. After any silence that
// could be another one, and the settings are read again first.
export class ControllerService {
    timing = {
        liveInterval: 250,
        liveTimeout: 1000,
        // How long a late reply to an earlier request may take
        settle: 300,
        readTimeout: 3000,
        readAttempts: 3,
        // Between attempts while the vehicle is silent
        retryInterval: 3000,
        // How long after the last answer it is still the same controller
        trust: 2000,
        // For sending one page of settings
        writeTimeout: 2000,
        // The same with isBridge, which waits for the controller. This is also
        // for restarting it: that waits until the settings are certainly stored.
        bridgeTimeout: 15000,
        // For sending one message of remote control. The controller stops by itself
        // after half a second. With isBridge, writeTimeout: each message has a shorter limit
        // there, and the normal requests at the end have to wait after a failed one.
        remoteTimeout: 1000,
        // Until the blue adapter uses the other channel, and a controller there has
        // answered
        channel: 500,
        // For reading on one of many channels
        searchTimeout: 1500,
    };
    // Also request the values of the motor's Q and D axis
    showAxes = false;
    // The user asked to read the settings.
    private _asked: {
        done: () => void;
        promise: Promise<void>;
        // Also on the other CAN channels
        searches: boolean;
    } | null = null;
    // The settings that the connected controller sent. Null when that isn't
    // certain. Never from a file, and without the changes of the user.
    private _calibration: Settings | null = null;
    private _reportService = di(ReportService);
    private _i18nService = di(I18nService);
    // A controller sent its settings on this connection, so the channel is right.
    private _hasAnswered = false;
    // Pages of the last read may still come, even on the next connection.
    private _incomplete = false;
    // Only WriteService, RemoteService, FirmwareService or RestartService sends
    // something.
    private _reserved:
        'comparing' | 'remote' | 'restarting' | 'updating' | 'writing' | null =
        null;
    private _lastAnswer = 0;
    // To notice another controller. Survives reconnecting.
    private _lastRead: Settings | null = null;
    private _link: ControllerLink;
    private _live = new Subject<LiveData>();
    private _paused = false;
    // Replies are late. Then only ask for one kind, and wait for longer.
    private _slow = false;
    private _status = new BehaviorSubject<ControllerStatus>({
        channel: null,
        connection: 0,
        error: null,
        errorTime: null,
        state: 'notConnected',
    });
    // A request had no reply, which may still come.
    private _unanswered = false;
    private _wake = () => {};

    constructor(
        private _connection: ControllerConnection = defaultConnection(),
        private _settingsService = di(SettingsService),
        tabLock = di(TabLockService)
    ) {
        this._link = new ControllerLink(
            _connection,
            (payload) => this._reportService.data('TX', toHex(payload)),
            (alone, signal, task) =>
                // Another tab may have written another calibration meanwhile.
                tabLock.send(alone, signal, task, () => this._distrust())
        );
        _connection.events.subscribe((message) =>
            this._reportService.note(message)
        );
        _connection.raw.subscribe((bytes) =>
            this._reportService.data('RX', toHex(bytes))
        );
        _connection.state.subscribe((state) => this._connectionChanged(state));
        _connection.lost.subscribe((error) => this._fail(error));
    }

    clearError() {
        this._update({ error: null });
    }

    // Also stops connecting and reconnecting.
    disconnect() {
        this._connection.close();
    }

    live() {
        return this._live.asObservable();
    }

    pause() {
        this._paused = true;

        if (this.snapshot().state === 'live') {
            this._update({ state: 'paused' });
        }

        this._wake();
    }

    // "Try Again" when there is no answer
    search() {
        return this.read(true);
    }

    // Reads the settings now. Resolves when reading succeeded or failed. The status says
    // which.
    read(searches = false): Promise<void> {
        if (!isConnected(this.snapshot().state) || this._reserved) {
            return Promise.resolve();
        }

        if (this._asked) {
            this._asked.searches ||= searches;
        } else {
            let done = () => {};
            const promise = new Promise<void>((resolve) => (done = resolve));
            this._asked = { done, promise, searches };
            this._update({ state: 'reading' });
            this._wake();
        }

        return this._asked.promise;
    }

    // Everything that arrives, also when it is damaged
    raw() {
        return this._connection.raw;
    }

    snapshot() {
        return this._status.getValue();
    }

    startLive() {
        this._paused = false;

        if (this._isTrusted() && this.snapshot().state === 'paused') {
            this._update({ state: 'live' });
        } else if (this.snapshot().state !== 'live') {
            this.read();
        }

        this._wake();
    }

    status() {
        return this._status.asObservable();
    }

    // If the settings in SettingsState.controller are certainly the ones of the
    // controller that answers now. Whatever writes must check this inside of
    // its exclusive() task, right before sending, and read again first. The
    // state of SettingsService alone isn't enough, because time passes while a
    // phone sleeps and nothing runs.
    settingsAreCurrent() {
        return this._isTrusted() && this._settingsService.snapshot().current;
    }

    get isBridge() {
        return !!this._connection.isBridge?.();
    }

    private get _writeTimeout() {
        return this.isBridge
            ? this.timing.bridgeTimeout
            : this.timing.writeTimeout;
    }

    // Only for RemoteService. The same as whileWriting(). The settings are read
    // again after it.
    async whileRemote(
        task: (session: RemoteSession) => Promise<void>
    ): Promise<void> {
        await this._whileReserved('remote', (session) =>
            task({
                answers: this._connection.messages.pipe(
                    filter(isShowReply),
                    map((x) => parseShowReply(x, ShowKind.BATTERY))
                ),
                read: () => {
                    // Not a late answer to another request
                    this._incomplete = true;

                    return this._readPages(session);
                },
                send: (order) =>
                    session.sendRemote(
                        order,
                        this.isBridge
                            ? this.timing.writeTimeout
                            : this.timing.remoteTimeout
                    ),
            })
        );
    }

    // Only for RestartService. The same as whileWriting(). The settings are read again
    // after it.
    async whileRestarting(
        task: (session: RestartSession) => Promise<void>
    ): Promise<void> {
        await this._whileReserved('restarting', (link) => {
            const session = this._writeSession(link, () => {});

            return task({
                followChannel: session.followChannel,
                live: session.live,
                pause: session.pause,
                read: session.read,
                sendAdapterRestart: async () => {
                    // It makes up some of the settings, and starts over.
                    this._distrust();
                    await link.sendAdapterRestart(this.timing.writeTimeout);
                },
                sendRestart: async (isSilent) => {
                    if (isSilent) {
                        this._distrust();
                        await link.sendRestart(this._writeTimeout);
                    } else {
                        await session.sendRestart();
                    }
                },
            });
        });
    }

    // Only for FirmwareService. The same as whileWriting(). The settings are read again
    // after it.
    async whileUpdating(
        task: (session: UpdateSession) => Promise<void>
    ): Promise<void> {
        // The program that receives the firmware is on that channel, too, and nobody has
        // tried an update there.
        if ((this.snapshot().channel ?? USUAL_CHANNEL) !== USUAL_CHANNEL) {
            throw new Problem('firmwareChannel', 'REV_4746 Another channel');
        }

        await this._whileReserved('updating', (link) => {
            const session = this._writeSession(link, () => {});

            return task({
                cancel: (order) =>
                    link.cancelFirmware(order, this.timing.writeTimeout),
                checkAwake: session.checkAwake,
                live: session.live,
                pause: session.pause,
                quiet: link.quiet,
                raw: session.raw,
                read: session.read,
                send: async (order) => {
                    // What was read before may not be true any more.
                    this._distrust();
                    await link.sendFirmware(order, this.timing.writeTimeout);
                },
                updateOverCan: (image, options) => {
                    this._distrust();

                    return link.updateFirmware(image, options);
                },
            });
        });
    }

    // Only for WriteService. Nothing else is sent until the task ends, also not by
    // other tabs, and the live data stops. When the connection ends, this rejects
    // right away.
    async whileWriting(
        task: (session: WriteSession) => Promise<void>,
        state: 'comparing' | 'writing' = 'writing'
    ): Promise<void> {
        if (
            state === 'writing' &&
            this._connection.prepareWrite &&
            isConnected(this.snapshot().state)
        ) {
            await this._connection.prepareWrite();
        }

        await this._whileReserved(state, (session, finish) =>
            task(
                this._writeSession(session, (settings, isWritten) => {
                    finish();
                    // Only live data shows when the vehicle is turned off, which is needed
                    // next.
                    this._paused &&= !isWritten;
                    this._useSettings(settings, isWritten);
                })
            )
        );
    }

    // Reads the settings again after it, unless "finish" was called.
    private async _whileReserved(
        state: NonNullable<typeof this._reserved>,
        task: (session: LinkSession, finish: () => void) => Promise<void>
    ): Promise<void> {
        if (this._reserved || !isConnected(this.snapshot().state)) {
            throw new Problem('writeOffline', 'REV_4720 Not connected');
        }

        let isFinished = false;
        this._reserved = state;
        this._update({});

        try {
            await this._link.exclusive(
                (session) => task(session, () => (isFinished = true)),
                true
            );
        } catch (error) {
            if (
                this._reserved &&
                error instanceof Problem &&
                ['sendFailed', 'sendStuck'].includes(error.id)
            ) {
                this._startOver(error);
            }

            throw error;
        } finally {
            // Otherwise the connection ended, and there may be another one.
            if (this._reserved) {
                this._reserved = null;

                if (isFinished && this._isTrusted()) {
                    this._update({ state: this._paused ? 'paused' : 'live' });
                } else {
                    this._update({ state: 'reading' });
                    this.read();
                }
            }
        }
    }

    private _connectionChanged(transport: TransportState) {
        const wasConnected = isConnected(this.snapshot().state);
        this._reserved = null;
        this._link.end();
        this._calibration = null;
        this._asked?.done();
        this._asked = null;
        this._settingsService.dropController();

        if (wasConnected) {
            this._reportService.note('Disconnected');
        }

        if (transport === 'closed') {
            // Another controller may be next, even if it has the same settings.
            this._lastRead = null;
            this._hasAnswered = false;
            this._paused = false;
            this._update({ state: 'notConnected' });
        } else if (transport === 'open') {
            this._reportService.note('Connected');
            this._slow = false;
            this._unanswered = false;
            const signal = this._link.begin();
            // This makes read() possible.
            this._update({
                // The blue adapter keeps the channel that it had.
                channel: this.isBridge ? USUAL_CHANNEL : null,
                error: null,
                state: 'reading',
            });
            this.read();
            this._run(signal);
        } else {
            this._update({ error: null, state: transport });
        }
    }

    // The next answer may be from another controller.
    private _distrust() {
        this._calibration = null;
        this._settingsService.expire();
    }

    private _fail(error: unknown) {
        this._reportService.note(
            `FAILED ${error instanceof Error ? error.message : error}`
        );
        this._update({
            error: problemText(error, (id, values) =>
                this._i18nService.get(id, values)
            ),
            errorTime: new Date(),
        });
    }

    private _isTrusted() {
        return !!this._calibration && this._trustLeft() >= 0;
    }

    private _nextKind(count: number) {
        if (!this.showAxes || this._slow || count % 2 === 0) {
            return ShowKind.BATTERY;
        }

        return count % 4 === 1 ? ShowKind.AXIS_CURRENT : ShowKind.AXIS_VOLTAGE;
    }

    // Reads once. The settings are null when there was no complete answer. The
    // pages don't say to which request they belong, so late ones of the last
    // request must be gone. A read that checks what was written has to wait for
    // quiet too, whatever happened before it.
    private async _readPages(
        { quiet, request }: LinkSession,
        timeout = this.timing.readTimeout
    ) {
        if (this._incomplete) {
            await quiet(this.timing.settle);
        }

        const collector = new PageCollector();
        this._incomplete = true;
        await request(ldgetPayload(), timeout, (payload) =>
            collector.add(payload)
        );

        if (collector.settings) {
            this._hasAnswered = true;
            this._incomplete = false;
            this._lastAnswer = steadyNow();
            const channel = adapterChannel(collector.settings);

            if (channel) {
                this._update({ channel });
            }
        } else {
            this._reportService.note(
                `Reading failed: got pages ${collector.seen.join(', ') || 'none'}`
            );
        }

        return collector.settings;
    }

    private async _readSettings(signal: AbortSignal, attempts: number) {
        for (let i = 0; i < attempts; i += 1) {
            const settings = await this._link.exclusive((session) =>
                this._readPages(session)
            );
            // The connection may have ended after the last page.
            signal.throwIfAborted();

            if (settings) {
                this._useSettings(settings);

                return true;
            }
        }

        this._distrust();

        return false;
    }

    private get _hasChannels() {
        return this.isBridge || !!this._connection.isBlueAdapter?.();
    }

    private async _useChannel(session: LinkSession, channel: string) {
        this._reportService.note(`Adapter: CAN channel ${channel}`);
        // Another controller may be there.
        this._distrust();
        await session.sendAdapterChannel(channel, this._writeTimeout);
        this._update({ channel });

        if (!this.isBridge) {
            await session.pause(this.timing.channel);
        }
    }

    // Nobody answered where the adapter is. The blue adapter keeps its channel, also
    // without power, so it can be on the wrong one. That is repaired after connecting. When
    // the user tries again, this looks for the controller on all channels. Without an
    // answer, the adapter is on the usual one after that. Returns the settings.
    //
    // This comes after all attempts of a read, and not earlier: when the page was loaded
    // again during an update of the firmware, the adapter may still send the file. Most
    // updates are finished by then, but not all. Nobody knows what the adapter does with
    // this in the middle of one. It ignores LDGET then.
    private async _search(searches: boolean, lastAnswer: number) {
        if (
            !this._hasChannels ||
            (!searches && (this._hasAnswered || this.isBridge))
        ) {
            return null;
        }

        return this._link.exclusive(async (session) => {
            // A task that waited longer, such as a restart, may have had an answer.
            if (this._lastAnswer !== lastAnswer) {
                return null;
            }

            const tried = this.snapshot().channel;
            let channels = [USUAL_CHANNEL];

            if (searches) {
                this._update({ state: 'searching' });
                channels = [...CHANNELS].filter((x) => x !== tried);
            }

            for (const channel of channels) {
                await this._useChannel(session, channel);
                const settings = await this._readPages(
                    session,
                    this.timing.searchTimeout
                );

                if (settings) {
                    return settings;
                }
            }

            if (searches) {
                await this._useChannel(session, USUAL_CHANNEL);
            }

            return null;
        });
    }

    // Some versions only store the channel, and don't use it. So without an answer, this
    // goes back to the last one.
    private async _followChannel(session: LinkSession, settings: Settings) {
        // Null when a blue adapter says something else in its settings than the known one.
        const last = this.snapshot().channel ?? USUAL_CHANNEL;
        const next = selectedChannel(settings);

        if (!this._hasChannels || last === next) {
            return;
        }

        await this._useChannel(session, next);

        for (let i = 0; i < this.timing.readAttempts; i += 1) {
            if (await this._readPages(session)) {
                return;
            }
        }

        await this._useChannel(session, last);
    }

    // Waits, but not when there is something to do.
    private _rest(signal: AbortSignal, ms: number) {
        return new Promise<void>((resolve) => {
            if (signal.aborted) {
                resolve();

                return;
            }

            const timer = setTimeout(() => this._wake(), ms);
            this._wake = () => {
                clearTimeout(timer);
                signal.removeEventListener('abort', this._wake);
                this._wake = () => {};
                resolve();
            };
            signal.addEventListener('abort', this._wake);
        });
    }

    private async _run(signal: AbortSignal) {
        try {
            for (let count = 0; !signal.aborted; count += 1) {
                const asked = this._asked;

                if (
                    asked ||
                    !this._calibration ||
                    (!this._paused && !this._isTrusted())
                ) {
                    await this._runRead(signal, asked);
                } else if (this._paused) {
                    this._update({ state: 'paused' });

                    if (this._isTrusted()) {
                        await this._rest(signal, this._trustLeft() + 1);
                    } else {
                        this._settingsService.expire();
                        // There is nothing to do. This is only a long time.
                        await this._rest(signal, 60000);
                    }
                } else {
                    await this._runLive(signal, count);
                }
            }
        } catch (error) {
            // Everything that was started ends like this after disconnecting.
            if (!signal.aborted) {
                this._startOver(error);
            }
        }
    }

    private async _runLive(signal: AbortSignal, count: number) {
        const started = steadyNow();
        const kind = this._nextKind(count);
        const reply = await this._link.exclusive(async (session) => {
            if (this._unanswered) {
                await session.quiet(this.timing.settle);
                this._unanswered = false;
            }

            return this._show(session, kind);
        });
        signal.throwIfAborted();

        if (reply === 'untrusted') {
            return;
        }

        if (!reply) {
            this._distrust();
            this._slow = true;
            this._unanswered = true;
            this._reportService.note('No answer to the request for live data');

            if (!this._asked) {
                this._update({ state: 'noAnswer' });
            }

            return;
        }

        if (this._paused) {
            return;
        }

        this._live.next({
            ...parseShowReply(reply, kind),
            batteryLevel: this._connection.batteryLevel?.() ?? null,
        });
        // At most the interval, whatever the clock does
        const elapsed = Math.max(0, steadyNow() - started);
        await this._rest(
            signal,
            Math.max(0, this.timing.liveInterval - elapsed)
        );
    }

    private async _runRead(signal: AbortSignal, asked: typeof this._asked) {
        if (!this._isTrusted()) {
            this._settingsService.expire();

            // Such as after a phone slept. The last live data is old by now.
            if (this.snapshot().state === 'live') {
                this._update({ state: 'reading' });
            }
        }

        const lastAnswer = this._lastAnswer;
        let success = await this._readSettings(
            signal,
            asked ? this.timing.readAttempts : 1
        );

        // Once for each time that the user connects or tries again
        if (!success && asked) {
            const settings = await this._search(asked.searches, lastAnswer);
            signal.throwIfAborted();

            if (settings) {
                this._useSettings(settings);
                success = true;
            } else if (this._lastAnswer !== lastAnswer) {
                // Somebody else had an answer meanwhile, so this isn't silence.
                return;
            }
        }

        // The user may have asked again while this was trying by itself.
        if (this._asked === asked) {
            this._asked = null;

            if (success) {
                this._update({ state: this._paused ? 'paused' : 'live' });
            } else {
                this._update({ state: 'noAnswer' });
            }
        }

        asked?.done();

        if (!success && !this._asked) {
            await this._rest(signal, this.timing.retryInterval);
        }
    }

    private async _show(
        session: LinkSession,
        kind: ShowKind
    ): Promise<number[] | 'untrusted' | null> {
        // Something else could have used the link for a long time.
        return this._calibration && this._isTrusted()
            ? this._requestLive(session, kind, this._calibration)
            : 'untrusted';
    }

    private async _requestLive(
        { request }: LinkSession,
        kind: ShowKind,
        calibration: Settings
    ) {
        const sent = steadyNow();
        let reply: number[] | null = null;
        await request(
            showPayload(calibration, kind),
            this._slow ? this.timing.readTimeout : this.timing.liveTimeout,
            (payload) => {
                if (isShowReply(payload)) {
                    reply = payload;
                }

                return !!reply;
            }
        );

        if (reply) {
            this._lastAnswer = steadyNow();
            this._slow = this._lastAnswer - sent > this.timing.liveTimeout;
        }

        return reply as number[] | null;
    }

    // For when it isn't known what was sent
    private _startOver(error: unknown) {
        if (error instanceof Problem && this._connection.restart()) {
            this._reportService.note(`FAILED ${error}`);
        } else {
            this._connection.close();
            this._fail(error);
        }
    }

    private _trustLeft() {
        return this._lastAnswer + this.timing.trust - steadyNow();
    }

    private _update(changes: Partial<ControllerStatus>) {
        const before = this.snapshot();
        const after = {
            ...before,
            ...changes,
            ...(this._reserved && { state: this._reserved }),
        };

        if (
            after.channel !== before.channel ||
            after.connection !== before.connection ||
            after.error !== before.error ||
            after.state !== before.state
        ) {
            this._status.next(after);
        }
    }

    // "isWritten" is for what was read back after writing.
    private _useSettings(settings: Settings, isWritten = false) {
        this._calibration = Object.freeze(settings);
        this._reportService.note(`SETTINGS ${toHex(settings)}`);

        // Without a last one, this is the first read of a new connection.
        const isSame = !!this._lastRead;

        if (!this._lastRead || changedFields(this._lastRead, settings).length) {
            this._update({ connection: this.snapshot().connection + 1 });
        }

        this._lastRead = settings;
        this._settingsService.load(
            settings,
            { file: null, time: new Date() },
            isSame,
            isWritten
        );
    }

    private _writeSession(
        session: LinkSession,
        finish: WriteSession['finish']
    ): WriteSession & Pick<UpdateSession, 'checkAwake'> {
        // The last sign that this is still the same controller. When a phone
        // sleeps for a moment, the adapter can be on another one after that.
        let last = steadyNow();
        let pages = 0;
        const checkAwake = (extra = 0) => {
            if (steadyNow() - last > this.timing.trust + extra) {
                throw new Problem(
                    'writeSlept',
                    'REV_4721 Too much time passed'
                );
            }
        };

        return {
            checkAwake,
            followChannel: (settings) => this._followChannel(session, settings),
            finish,
            live: async () => {
                const reply = await this._show(session, ShowKind.BATTERY);
                last = steadyNow();

                return Array.isArray(reply)
                    ? parseShowReply(reply, ShowKind.BATTERY)
                    : null;
            },
            messages: this._connection.messages,
            pause: (ms) => session.pause(ms),
            probe: async (settings) => {
                // An answer says nothing about settings that were read before.
                this._distrust();
                const reply = await this._requestLive(
                    session,
                    ShowKind.BATTERY,
                    settings
                );
                last = steadyNow();

                return reply && parseShowReply(reply, ShowKind.BATTERY);
            },
            raw: this._connection.raw,
            read: async () => {
                // Not a late answer to another request
                this._incomplete = true;
                const settings = await this._readPages(session);

                if (settings) {
                    this._calibration = Object.freeze(settings);
                    last = this._lastAnswer;
                }

                return settings;
            },
            sendPage: async (order) => {
                checkAwake();
                // What was read before may not be true any more.
                this._distrust();
                await session.sendPage(order, this._writeTimeout);
                pages += 1;
                // Then it waited for the controller, which takes seconds.
                const isSlow = this.isBridge && pages === PAGES;
                checkAwake(isSlow ? this._writeTimeout : 0);
                last = steadyNow();
            },
            sendRestart: async () => {
                checkAwake();
                this._distrust();
                await session.sendRestart(this._writeTimeout);
            },
        };
    }
}
