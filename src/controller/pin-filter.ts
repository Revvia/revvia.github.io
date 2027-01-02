const START = [...'AT+PIN'].map((x) => x.charCodeAt(0));
const STAR = 0x2a;

const isPrintable = (byte: number) => byte >= 0x20 && byte < 0x7f;

// The blue adapter says its Bluetooth PIN whenever it starts, such as
// "AT+PIN1234". Nothing needs it, and it would be in the problem report. This
// replaces it with stars. A text can come in many parts, so use one filter for
// each connection.
export class PinFilter {
    // How many bytes of START were the last ones
    private _seen = 0;

    hide(bytes: Uint8Array) {
        return bytes.map((byte) => {
            if (this._seen === START.length && isPrintable(byte)) {
                return STAR;
            }

            if (byte === START[this._seen]) {
                this._seen += 1;
            } else {
                this._seen = byte === START[0] ? 1 : 0;
            }

            return byte;
        });
    }
}
