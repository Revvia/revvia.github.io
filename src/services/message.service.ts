import { BehaviorSubject, Observable, Subject, Subscription } from 'rxjs';
import { di } from 'fudgel';
import { FirmwareOrder } from '../firmware/upload';
import {
    channelPayload,
    isReadRequest,
    resetAdapterPayload,
    resetPayload,
    toHex,
} from '../controller/protocol';
import { LogService } from './log.service';
import { Problem } from '../controller/problem';
import { RemoteOrder } from '../controller/remote-control';
import { WriteOrder } from '../controller/write-order';

export enum MessageState {
    CLOSED = 'CLOSED',
    OPEN = 'OPEN',
}

export interface MessageInterface {
    // If this looks like the adapter that stores firmware. Only that one may get it.
    // Another device with the same chip could look the same.
    isBlueAdapter?(): boolean;
    ready(): Observable<boolean>;
    receive(): Observable<Uint8Array>;
    sendBytes(bytes: Uint8Array): Promise<void>;
}

export class MessageService {
    private _interface: MessageInterface | null = null;
    private _logService = di(LogService);
    private _receiveBuffer: number[] = [];
    private _state = new BehaviorSubject(MessageState.CLOSED);
    private _subject = new Subject<number[]>();
    private _subscription: Subscription | null = null;

    listen() {
        return this._subject.asObservable();
    }

    open(iface: MessageInterface) {
        if (
            this._interface !== iface &&
            this._state.getValue() === MessageState.OPEN
        ) {
            throw new Error('REV_1140 Interface already open');
        }

        // Stay subscribed when the interface is not ready because Bluetooth can
        // reconnect by itself. Opening again replaces the subscriptions, so
        // bytes are never delivered twice.
        this._subscription?.unsubscribe();
        this._flush();
        this._interface = iface;
        this._subscription = new Subscription();
        this._subscription.add(
            iface.receive().subscribe((bytes) => this._receiveBytes(bytes))
        );
        this._subscription.add(
            iface.ready().subscribe((readyState) => {
                // Bytes from before a disconnect are not part of a message
                // that arrives after it.
                this._flush();
                this._state.next(
                    readyState ? MessageState.OPEN : MessageState.CLOSED
                );
            })
        );
    }

    // Pass in the 20-byte message payload. This refuses everything that could
    // change the controller or control the vehicle. The promise rejects when the
    // message was not fully sent.
    async sendMessage(bytes: Uint8Array): Promise<void> {
        if (!isReadRequest(bytes)) {
            throw new Error(`REV_2549 Refused to send ${toHex(bytes)}`);
        }

        await this._send(bytes);
    }

    // The only way to control the vehicle: one message that was decided just now,
    // see remote-control.ts. There is no way to choose the bytes here.
    async sendRemote(
        order: RemoteOrder,
        sending: (payload: Uint8Array) => void
    ): Promise<void> {
        this._checkOpen();
        const payload = RemoteOrder.take(order, performance.now());
        sending(payload.slice());
        await this._send(payload);
    }

    // The only way to send something that changes the settings: the next page of
    // those that were approved, see write-order.ts. There is no way to choose the
    // bytes here.
    async sendPage(
        order: WriteOrder,
        sending: (payload: Uint8Array) => void
    ): Promise<void> {
        this._checkOpen();
        const payload = WriteOrder.take(order);
        sending(payload.slice());
        await this._send(payload);
    }

    // The only way to send firmware to the blue adapter: the next part of a file that was checked, see
    // src/firmware/upload.ts. There is no way to choose the bytes here. Never add CLERR,
    // which sends whatever file the adapter has, or BLOTD.
    async sendFirmware(order: FirmwareOrder): Promise<void> {
        const adapter = this._checkBlueAdapter();
        await adapter.sendBytes(FirmwareOrder.take(order));
    }

    // Ends it early, as long as the controller isn't involved
    async cancelFirmware(order: FirmwareOrder): Promise<void> {
        const adapter = this._checkBlueAdapter();
        await adapter.sendBytes(FirmwareOrder.cancel(order));
    }

    // Restarts the blue adapter. Another one could do anything with this.
    async sendAdapterRestart(
        sending: (payload: Uint8Array) => void
    ): Promise<void> {
        this._checkBlueAdapter();
        const payload = resetAdapterPayload();
        sending(payload.slice());
        await this._send(payload);
    }

    // Moves the blue adapter to another CAN channel. Only ControllerService does that.
    // Another device with the same chip could get it, too.
    async sendAdapterChannel(
        channel: string,
        sending: (payload: Uint8Array) => void
    ): Promise<void> {
        this._checkBlueAdapter();
        const payload = channelPayload(channel);
        sending(payload.slice());
        await this._send(payload);
    }

    // Restarts the controller. Only WriteService may do that, after a write, and
    // RestartService, when the user asked for it.
    async sendRestart(sending: (payload: Uint8Array) => void): Promise<void> {
        this._checkOpen();
        const payload = resetPayload();
        sending(payload.slice());
        await this._send(payload);
    }

    state() {
        return this._state.asObservable();
    }

    // Without this adapter, a firmware file would go to a controller that is connected
    // directly, and those need other firmware. The message is about that, because the
    // other messages for the adapter are only sent with this one.
    private _checkBlueAdapter() {
        const openInterface = this._checkOpen();

        if (!openInterface.isBlueAdapter?.()) {
            throw new Problem('firmwareAdapter', 'REV_4808 Not the adapter');
        }

        return openInterface;
    }

    private _checkOpen() {
        if (!this._interface || this._state.getValue() !== MessageState.OPEN) {
            throw new Error('REV_9082 Interface not open');
        }

        return this._interface;
    }

    // Drop everything before the next possible start of a message.
    private _discardToStart() {
        const start = this._receiveBuffer.indexOf(0xc0);
        const discard = this._receiveBuffer.splice(
            0,
            start < 0 ? this._receiveBuffer.length : start
        );

        if (discard.length) {
            this._logService.log(`Discarding bytes: ${toHex(discard)}`);
        }
    }

    private _flush() {
        this._receiveBuffer.length = 0;
    }

    private _messageCheck(message: number[]) {
        // Look for length of payload
        if (message[1] !== 0x14) {
            return 'Length mismatch';
        }

        // Look for end of message tag
        if (message[23] !== 0x0d) {
            return 'End byte mismatch';
        }

        // Verify checksum
        let checksum = 0;

        for (let i = 0; i < 22; i += 1) {
            checksum ^= message[i];
        }

        if (checksum !== message[22]) {
            return `Checksum ${toHex([checksum])} mismatch`;
        }

        return false;
    }

    private _receiveBytes(bytes: Uint8Array): void {
        this._receiveBuffer.push(...bytes);
        this._discardToStart();

        // An incomplete message stays in the buffer until more bytes arrive.
        while (this._receiveBuffer.length >= 24) {
            const message = this._receiveBuffer.slice(0, 24);
            const problem = this._messageCheck(message);

            if (problem) {
                this._logService.log(
                    `Skipping only first byte - ${problem}: ${toHex(message)}`
                );
                this._receiveBuffer.shift();
            } else {
                // Message could be valid. Remove the envelope.
                this._receiveBuffer.splice(0, 24);
                this._subject.next(message.slice(2, 22));
            }

            this._discardToStart();
        }
    }

    // Wraps with extra 4 bytes. Only for payloads that are known to be safe.
    private async _send(bytes: Uint8Array) {
        const openInterface = this._checkOpen();

        if (bytes.length !== 20) {
            throw new Error('REV_2548 Message must be 20 bytes');
        }

        const fullMessage = new Uint8Array(24);
        fullMessage[0] = 0xc9; // Send
        fullMessage[1] = 0x14; // Length, 0x14 = 20
        fullMessage.set(bytes, 2);
        let checksum = 0;

        for (let i = 0; i < 22; i += 1) {
            checksum ^= fullMessage[i];
        }

        fullMessage[22] = checksum;
        fullMessage[23] = 0x0d; // End

        await openInterface.sendBytes(fullMessage);
    }
}
