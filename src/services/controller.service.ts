import { BehaviorSubject, merge, Observable, Subject } from 'rxjs';
import { BluetoothService } from './bluetooth.service';
import { CaptureService } from './capture.service';
import { ControllerStateService } from './controller-state.service';
import { di } from 'fudgel';
import {
    isSettingsPage,
    isShowReply,
    ldgetPayload,
    LiveData,
    PAGE_BYTES,
    PAGES,
    parseShowReply,
    ShowKind,
    showPayload,
    toHex,
} from '../controller/protocol';
import { LogService } from './log.service';
import { MessageService, MessageState } from './message.service';
import { SerialService } from './serial.service';

export interface ControllerConnection {
    // If messages can be sent
    connected: Observable<boolean>;
    // What happens to the connection, to add to the capture
    events: Observable<string>;
    // Payloads of complete messages, 20 bytes each
    messages: Observable<number[]>;
    // Everything that arrives, exactly as it was delivered
    raw: Observable<Uint8Array>;
    send(payload: Uint8Array): Promise<void>;
}

export interface SettingsSource {
    // The name of a file, or null when read from the controller
    file: string | null;
    time: Date;
}

export interface ControllerStatus {
    connected: boolean;
    error: string | null;
    // Live data is being requested
    live: boolean;
    // Live data was requested but doesn't arrive
    liveSilent: boolean;
    reading: boolean;
    source: SettingsSource | null;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const defaultConnection = (): ControllerConnection => {
    const messageService = di(MessageService);

    return {
        connected: new Observable((subscriber) =>
            messageService
                .state()
                .subscribe((state) =>
                    subscriber.next(state === MessageState.OPEN)
                )
        ),
        events: di(LogService).events(),
        messages: messageService.listen(),
        raw: merge(
            di(BluetoothService).receive(),
            di(SerialService).receive()
        ),
        send: (payload) => messageService.sendMessage(payload),
    };
};

// Talks to the controller. It only sends LDGET and SHOW, which read. It never
// sends P (program), RESET, or anything else that changes the controller.
export class ControllerService {
    timing = {
        liveInterval: 250,
        liveTimeout: 1000,
        // How long a late reply to an earlier request may take
        settle: 300,
        readTimeout: 3000,
        readAttempts: 3,
    };
    // Also request the values of the motor's Q and D axis
    showAxes = false;
    private _captureService = di(CaptureService);
    // What the connected controller sent. Not from a file, because requests for
    // live data must have the calibration of this controller.
    private _controllerSettings: number[] | null = null;
    private _live = new Subject<LiveData>();
    private _liveLoop: Promise<void> = Promise.resolve();
    private _reading: Promise<void> | null = null;
    // Changes with every connection, so nothing is mixed between controllers.
    private _session = 0;
    private _state = new ControllerStateService();
    private _status = new BehaviorSubject<ControllerStatus>({
        connected: false,
        error: null,
        live: false,
        liveSilent: false,
        reading: false,
        source: null,
    });

    constructor(
        private _connection: ControllerConnection = defaultConnection()
    ) {
        this._connection.events.subscribe((message) =>
            this._captureService.note(message)
        );
        this._connection.raw.subscribe((bytes) =>
            this._captureService.data('RX', toHex(bytes))
        );
        this._connection.connected.subscribe((connected) => {
            if (connected === this._status.getValue().connected) {
                return;
            }

            this._session += 1;
            this._controllerSettings = null;
            this._reading = null;
            this._update({
                connected,
                live: false,
                liveSilent: false,
                reading: false,
            });
            this._captureService.note(connected ? 'Connected' : 'Disconnected');

            if (connected) {
                this.read();
            }
        });
    }

    live() {
        return this._live.asObservable();
    }

    // Shows the settings in a file. These are not sent to the controller.
    openFile(name: string, contents: string) {
        try {
            this._state.fromIni(contents);
            this._update({
                error: null,
                source: { file: name, time: new Date() },
            });
        } catch (error) {
            this._fail(error);
        }
    }

    // Reads the settings and then starts the live data. Doesn't throw. Problems
    // are in the status.
    read(): Promise<void> {
        if (!this._status.getValue().connected) {
            return Promise.resolve();
        }

        this._reading ??= this._read(this._session);

        return this._reading;
    }

    settings() {
        return this._state;
    }

    startLive() {
        const status = this._status.getValue();

        if (
            status.connected &&
            !status.live &&
            !status.reading &&
            this._controllerSettings
        ) {
            this._update({ live: true, liveSilent: false });
            const session = this._session;
            this._liveLoop = this._liveLoop.then(() => this._runLive(session));
        }
    }

    status() {
        return this._status.asObservable();
    }

    stopLive() {
        this._update({ live: false, liveSilent: false });
    }

    _fail(error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        this._captureService.note(`FAILED ${message}`);
        this._update({ error: message });
    }

    async _read(session: number) {
        this._update({
            error: null,
            live: false,
            liveSilent: false,
            reading: true,
        });

        try {
            // Its last request has to finish first.
            await this._liveLoop;
            const settings = await this._readSettings(session);
            this._controllerSettings = settings;
            this._state.fromHex(toHex(settings).replace(/ /g, ''));
            this._captureService.note(`SETTINGS ${toHex(settings)}`);
            this._update({ source: { file: null, time: new Date() } });
        } catch (error) {
            if (session === this._session) {
                this._fail(error);
            }
        }

        if (session === this._session) {
            this._reading = null;
            this._update({ reading: false });
            this.startLive();
        }
    }

    async _readSettings(session: number): Promise<number[]> {
        for (let i = 1; i <= this.timing.readAttempts; i += 1) {
            const pages = new Map<number, number[]>();

            if (session !== this._session) {
                throw new Error('Disconnected');
            }

            await this._request(ldgetPayload(), this.timing.readTimeout, (x) => {
                if (isSettingsPage(x)) {
                    pages.set(x[2], x.slice(3));
                }

                return pages.size === PAGES;
            });

            if (session !== this._session) {
                throw new Error('Disconnected');
            }

            const settings = Array.from(
                { length: PAGES },
                (_ignore, page) => pages.get(page + 1) ?? []
            ).flat();

            if (settings.length === PAGES * PAGE_BYTES) {
                return settings;
            }

            this._captureService.note(
                `Read ${i}: got pages ${[...pages.keys()].join(', ') || 'none'}`
            );
        }

        throw new Error('The controller did not send its settings');
    }

    // Sends a request and waits until a reply is accepted. Returns false when
    // there wasn't one in time.
    async _request(
        payload: Uint8Array,
        timeout: number,
        accept: (payload: number[]) => boolean
    ): Promise<boolean> {
        let done = (_accepted: boolean) => {};
        const finished = new Promise<boolean>((resolve) => (done = resolve));
        const subscription = this._connection.messages.subscribe((message) => {
            if (accept(message)) {
                done(true);
            }
        });
        const timer = setTimeout(() => done(false), timeout);

        try {
            this._captureService.data('TX', toHex(payload));
            await this._connection.send(payload);

            return await finished;
        } finally {
            clearTimeout(timer);
            subscription.unsubscribe();
        }
    }

    async _runLive(session: number) {
        const running = () =>
            session === this._session && this._status.getValue().live;

        try {
            for (let count = 0; running(); count += 1) {
                const started = Date.now();
                const kind = this._nextKind(count);
                const settings = this._controllerSettings!;
                let reply: number[] | null = null;
                await this._request(
                    showPayload(settings, kind),
                    this.timing.liveTimeout,
                    (message) => {
                        if (isShowReply(message)) {
                            reply = message;
                        }

                        return !!reply;
                    }
                );

                if (!running()) {
                    return;
                }

                if (!!reply === this._status.getValue().liveSilent) {
                    this._update({ liveSilent: !reply });
                }

                if (reply) {
                    this._live.next(parseShowReply(reply, kind));
                    await wait(
                        Math.max(
                            0,
                            this.timing.liveInterval - (Date.now() - started)
                        )
                    );
                } else {
                    // A late reply must not be taken for the next one, because
                    // it could be about something else.
                    await wait(this.timing.settle);
                }
            }
        } catch (error) {
            if (session === this._session) {
                this.stopLive();
                this._fail(error);
            }
        }
    }

    _nextKind(count: number) {
        if (!this.showAxes || count % 2 === 0) {
            return ShowKind.BATTERY;
        }

        return count % 4 === 1 ? ShowKind.AXIS_CURRENT : ShowKind.AXIS_VOLTAGE;
    }

    _update(changes: Partial<ControllerStatus>) {
        this._status.next({ ...this._status.getValue(), ...changes });
    }
}
