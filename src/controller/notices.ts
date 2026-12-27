import { ControllerStatus } from '../services/controller.service';
import { GetText } from '../i18n/fill-text';
import { SettingsState } from '../services/settings.service';
import { shortTime } from './time-text';

// What is above the tabs of the controller page, whichever tab is open.

export type NoticeAction =
    | 'cancel'
    | 'closeFile'
    | 'connect'
    | 'reconnect'
    | 'showFaults'
    | 'showVehicle'
    | 'tryAgain';

export type NoticeId =
    | 'cancelled'
    | 'connectError'
    | 'error'
    | 'faults'
    | 'file'
    | 'fileError'
    | 'last'
    | 'noAnswer'
    | 'waiting';

export interface Notice {
    // The language file has "action.<id>"
    action: NoticeAction | null;
    // It can be dismissed.
    closable: boolean;
    id: NoticeId;
    level: 'error' | 'info' | 'warning';
    text: string;
}

export interface NoticeInput {
    // An adapter was used before, so it can be used again without choosing.
    canReconnect: boolean;
    // The list of adapters was closed without choosing one.
    cancelled: boolean;
    connectError: string | null;
    // Names of the faults that are active now
    faults: string[];
    settings: SettingsState;
    status: ControllerStatus;
    tab: string;
}

export const notices = (
    {
        canReconnect,
        cancelled,
        connectError,
        faults,
        settings,
        status,
        tab,
    }: NoticeInput,
    text: GetText
): Notice[] => {
    const { error, errorTime, state } = status;
    const { file, fileError, last, view, viewed } = settings;
    const offline = state === 'notConnected';
    const waiting = state === 'connecting' || state === 'reconnecting';
    const connect = canReconnect ? 'reconnect' : 'connect';
    const result: Notice[] = [];
    const add = (
        id: NoticeId,
        level: Notice['level'],
        message: string,
        action: NoticeAction | null = null,
        closable = false
    ) => result.push({ action, closable, id, level, text: message });

    if (faults.length) {
        add(
            'faults',
            'error',
            `⚠ ${faults.join(', ')}`,
            tab === 'dashboard' ? null : 'showFaults'
        );
    }

    if (error) {
        add(
            'error',
            'error',
            errorTime ? `${shortTime(errorTime)}: ${error}` : error,
            offline ? connect : null,
            true
        );
    }

    if (connectError) {
        add('connectError', 'error', connectError, null, true);
    } else if (cancelled) {
        add('cancelled', 'info', text('notice.cancelled'), null, true);
    }

    if (state === 'noAnswer') {
        add('noAnswer', 'warning', text('notice.noAnswer'), 'tryAgain');
    }

    if (waiting) {
        add('waiting', 'info', text(`notice.${state}`), 'cancel');
    }

    if (fileError) {
        add('fileError', 'error', fileError, null, true);
    }

    if (view === 'file' && file) {
        add(
            'file',
            'warning',
            text('notice.file', { name: file.source.file ?? '' }),
            settings.controller || last ? 'showVehicle' : 'closeFile'
        );
    }

    // The dashboard has no settings, and says itself how old its data is.
    if (view === 'last' && viewed && tab !== 'dashboard') {
        add(
            'last',
            'warning',
            text('notice.last', { time: shortTime(viewed.source.time) }),
            // One button for this is enough.
            offline && !error ? connect : null
        );
    }

    return result;
};

// What a tab for settings says while there are none.
export const emptyText = (state: ControllerStatus['state']) =>
    ({
        connecting: 'empty.waiting',
        live: 'empty.waiting',
        noAnswer: 'empty.noAnswer',
        notConnected: 'empty.notConnected',
        paused: 'empty.waiting',
        reading: 'empty.waiting',
        reconnecting: 'empty.waiting',
    })[state];
