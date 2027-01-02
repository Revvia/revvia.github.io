import { CanFrame, FrameBuffer } from '../recording/frames';
import { ClockEstimator, MAX_CLOCKS } from '../recording/clock-relation';
import { steadyNow } from '../controller/clock';

// In ms. The clock was set, or the phone slept.
const CLOCK_JUMP = 50;

// Collects the CAN messages of a ride, from every adapter that is connected, in the
// same form as a recording.
export class CanCollector {
    private _buffer = new FrameBuffer();
    private _clocks: ClockEstimator[] = [];
    // The index of the clock that each adapter has now
    private _current = new WeakMap<object, number>();
    private _isActive = false;
    private _lost = 0;
    private _skew = 0;

    // "source" stands for an adapter until its clock starts over. "received" is in
    // microseconds since 1970.
    add(source: object, frames: CanFrame[], received: number) {
        if (!this._isActive || !frames.length) {
            return;
        }

        // Normally, both clocks of the browser run at the same speed.
        const skew = steadyNow() - performance.now();

        if (Math.abs(skew - this._skew) > CLOCK_JUMP) {
            this._current = new WeakMap();
        }

        this._skew = skew;
        const clock = this._current.get(source) ?? this._clocks.length;

        if (clock >= MAX_CLOCKS) {
            this._lost += frames.length;

            return;
        }

        this._current.set(source, clock);
        this._clocks[clock] ??= new ClockEstimator();
        this._clocks[clock].add(frames[frames.length - 1].time, received);
        frames.forEach((x) => this._buffer.add(x, clock));
    }

    begin() {
        this._buffer = new FrameBuffer();
        this._clocks = [];
        this._current = new WeakMap();
        this._isActive = true;
        this._lost = 0;
        this._skew = steadyNow() - performance.now();
    }

    end() {
        this._isActive = false;
    }

    // At least this many are missing.
    lose(count: number) {
        if (this._isActive) {
            this._lost += count;
        }
    }

    // The clock of this adapter started over.
    restart(source: object) {
        this._current.delete(source);
    }

    // Everything since the last time, and all clocks, as far as they are known now
    take() {
        const lost = this._lost;
        this._lost = 0;

        return {
            // Each has a message.
            clocks: this._clocks.map((x) => x.relation()!),
            frames: this._buffer.take(),
            lost,
        };
    }
}
