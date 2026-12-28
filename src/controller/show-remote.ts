import { alarmBits } from './faults';
import { faultName, metricText } from './show';
import { GetText } from '../i18n/fill-text';
import { metrics } from './history';
import { MAX_RUN, RemoteReason } from './remote-control';
import { RemoteState } from '../services/remote.service';
import { showDecimal, withUnit } from '../i18n/format';
import { TemperatureUnit } from './temperature';

// What the page for remote control shows. Pure functions, like in show.ts.

export interface ShownRemote {
    // The highest throttle. Only while no button is held.
    canChangeLevel: boolean;
    canPress: boolean;
    changesGear: boolean;
    hasButtons: boolean;
    // The controller still shows fault 7, because remote control ended.
    hasOldFault: boolean;
    mayTurn: boolean;
    status: string;
    values: { id: string; label: string; value: string }[];
    view: 'control' | 'done' | 'form';
}

const NOTHING = '–';

const showMetric = (id: string, value: number) =>
    metricText(
        metrics.find((x) => x.id === id)!,
        TemperatureUnit.CELSIUS
    )(value);

export const remoteReason = (
    reason: RemoteReason | null,
    text: GetText
): string => {
    if (!reason) {
        return text('remote.ended');
    }

    const { faults = [], id, values = {} } = reason;

    return text(`remote.reason.${id}`, {
        // The status can say that there is a fault, without saying which one.
        faults:
            faults.map((x) => faultName(x, text)).join(', ') ||
            text('status.7'),
        ...values,
    });
};

export const showRemote = (state: RemoteState, text: GetText): ShownRemote => {
    const { live, mayTurn, percent, phase, reason, wasInControl } = state;
    const isDone = phase === 'done';
    const canPress = phase === 'ready' || phase === 'running';

    return {
        canChangeLevel: phase === 'ready',
        canPress,
        changesGear: isDone && wasInControl && state.changesGear,
        hasButtons: canPress || phase === 'taking',
        hasOldFault:
            isDone &&
            wasInControl &&
            // Another fault is more important.
            reason?.id !== 'fault' &&
            alarmBits(live?.faults ?? 0).includes(7),
        mayTurn,
        status: isDone
            ? remoteReason(reason, text)
            : phase === 'idle'
              ? ''
              : text(`remote.phase.${phase}`, { seconds: MAX_RUN / 1000 }),
        values: [
            {
                id: 'throttle',
                label: text('remote.throttle'),
                value: withUnit(showDecimal(percent, 0), '%'),
            },
            {
                id: 'rpm',
                label: text('metric.rpm'),
                value: live ? showMetric('rpm', live.rpm) : NOTHING,
            },
            {
                id: 'current',
                label: text('metric.current'),
                value: live ? showMetric('current', live.second) : NOTHING,
            },
        ],
        view: phase === 'idle' ? 'form' : isDone ? 'done' : 'control',
    };
};
