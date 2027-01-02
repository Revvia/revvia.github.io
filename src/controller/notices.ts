import { shortTime } from '../i18n/format';
import { selectedChannel } from './can-channel';
import { USUAL_CHANNEL } from './channels';
import type { BridgeHint } from '../services/can-adapter';
import { ControllerStatus } from '../services/controller.service';
import { editedFields } from './edits';
import { GetText } from '../i18n/fill-text';
import { SettingsState } from '../services/settings.service';
import { showFieldNames } from './show-fields';
import { isLocked, isSameSettings } from './write-order';
import type { WriteTask } from './write-state';

// What is above the tabs of the controller page, whichever tab is open.

export type NoticeAction =
    | 'cancel'
    | 'closeFile'
    | 'connect'
    | 'moveChannel'
    | 'reconnect'
    | 'restartAdapter'
    | 'showFaults'
    | 'showUnlock'
    | 'showVehicle'
    | 'showWrite'
    | 'tryAgain';

export type NoticeId =
    | 'cancelled'
    | 'bridge'
    | 'channel'
    | 'connectError'
    | 'edits'
    | 'error'
    | 'faults'
    | 'file'
    | 'fileError'
    | 'keptEdits'
    | 'last'
    | 'locked'
    | 'noAnswer'
    | 'restart'
    | 'silent'
    | 'waiting'
    | 'write';

export interface Notice {
    // The language file has "action.<id>"
    action: NoticeAction | null;
    // It can be dismissed.
    closable: boolean;
    id: NoticeId;
    level: 'error' | 'info' | 'warning';
    // Another way, with a second button
    other?: NoticeAction;
    text: string;
}

export interface NoticeInput {
    // The adapter that is used now is a Bluetooth adapter for the serial connector.
    bluetooth: boolean;
    // What the user has to do with an adapter that only passes on CAN frames
    bridge: BridgeHint | null;
    // That is used, and only writes after reading.
    isBridge?: boolean;
    // An adapter was used before, so it can be used again without choosing.
    canReconnect: boolean;
    // The adapter can be restarted, and this page has no button for it.
    canRestartAdapter?: boolean;
    // The list of adapters was closed without choosing one.
    cancelled: boolean;
    connectError: string | null;
    // The last cable is still closing, and connecting starts after that.
    closing: boolean;
    // Names of the faults that are active now
    faults: string[];
    // Why the controller or the adapter was not restarted
    restartError?: string | null;
    settings: SettingsState;
    // The page is about settings, so a controller that keeps none matters there.
    showsLocked?: boolean;
    // The page has tabs for the settings.
    showsSettings: boolean;
    status: ControllerStatus;
    tab: string;
    // Settings are written now, or the user has to do something about a write.
    write: 'running' | 'unreadable' | WriteTask | null;
}

const WRITE_LEVELS = {
    compare: 'warning',
    compareOld: 'warning',
    learning: 'warning',
    memory: 'warning',
    otherData: 'warning',
    problem: 'error',
    running: 'info',
    unreadable: 'error',
} as const;

export const notices = (
    {
        bluetooth,
        bridge,
        canReconnect,
        canRestartAdapter = false,
        cancelled,
        closing,
        connectError,
        faults,
        isBridge = false,
        restartError = null,
        settings,
        showsLocked = false,
        showsSettings,
        status,
        tab,
        write,
    }: NoticeInput,
    text: GetText
): Notice[] => {
    const { channel, error, errorTime, state } = status;
    const { current, editsNews, file, fileError, last, view, viewed } =
        settings;
    const offline = state === 'notConnected';
    const waiting = state === 'connecting' || state === 'reconnecting';
    const connect = canReconnect ? 'reconnect' : 'connect';
    const result: Notice[] = [];
    const add = (
        id: NoticeId,
        level: Notice['level'],
        message: string,
        action: NoticeAction | null = null,
        closable = false,
        other?: NoticeAction
    ) =>
        result.push({
            action,
            closable,
            id,
            level,
            text: message,
            ...(other && { other }),
        });

    if (bridge) {
        add(
            'bridge',
            'warning',
            text(`notice.bridge.${bridge}`),
            waiting ? 'cancel' : null
        );
    }

    if (faults.length) {
        add(
            'faults',
            'error',
            `⚠ ${faults.join(', ')}`,
            tab === 'dashboard' ? null : 'showFaults'
        );
    }

    if (write) {
        add(
            'write',
            WRITE_LEVELS[write],
            text(`notice.write.${write}`),
            'showWrite'
        );
    }

    // While something is written, what was read says nothing.
    if (
        showsLocked &&
        write !== 'running' &&
        current &&
        isLocked(settings.controller!.original)
    ) {
        add('locked', 'warning', text('notice.locked'), 'showUnlock');
    }

    // When the settings select the usual one already, it only has to restart.
    if (
        channel &&
        channel !== USUAL_CHANNEL &&
        showsSettings &&
        write !== 'running' &&
        current &&
        selectedChannel(settings.controller!.original) !== USUAL_CHANNEL
    ) {
        add(
            'channel',
            'warning',
            text('notice.channel', { channel }),
            'moveChannel'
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

    if (restartError) {
        add('restart', 'error', restartError, null, true);
    }

    if (state === 'noAnswer') {
        const hint = bluetooth ? ` ${text('notice.noAnswerBluetooth')}` : '';
        add(
            'noAnswer',
            'warning',
            `${text('notice.noAnswer')}${hint}`,
            'tryAgain',
            false,
            canRestartAdapter ? 'restartAdapter' : undefined
        );

        // It never answered on this connection.
        if (!settings.controller && showsSettings && !write && !isBridge) {
            add('silent', 'info', text('notice.silent'), 'showWrite');
        }
    }

    if (closing) {
        add('waiting', 'info', text('notice.closing'), 'cancel');
    } else if (waiting && !bridge) {
        add('waiting', 'info', text(`notice.${state}`), 'cancel');
    }

    if (editsNews) {
        add(
            'edits',
            'warning',
            text(`edits.${editsNews.id}`, {
                fields: showFieldNames(editsNews.fields, text),
            }),
            null,
            true
        );
    }

    const vehicle = settings.controller ?? last;

    if (vehicle?.kept) {
        add(
            'keptEdits',
            'info',
            text('edits.kept', {
                fields: showFieldNames(editedFields(vehicle), text),
            }),
            null,
            true
        );
    }

    if (fileError) {
        add('fileError', 'error', fileError, null, true);
    }

    if (view === 'file' && file) {
        // Such as after a file or a backup was written
        const isKnown = current && !!settings.controller;
        const isInController =
            isKnown &&
            isSameSettings(settings.controller!.original, file.current);
        const id = isKnown ? 'notice.file' : 'notice.fileUnknown';
        add(
            'file',
            isInController ? 'info' : 'warning',
            text(isInController ? 'notice.fileSame' : id, {
                name: file.source.file ?? '',
            }),
            settings.controller || last ? 'showVehicle' : 'closeFile'
        );
    }

    // The controller above may not be there any more.
    const isOld =
        view === 'last' ||
        (view === 'controller' && !current && state === 'noAnswer');

    // The dashboard has no settings, and says itself how old its data is.
    if (isOld && viewed && showsSettings && tab !== 'dashboard') {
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
        comparing: 'empty.waiting',
        connecting: 'empty.waiting',
        live: 'empty.waiting',
        noAnswer: 'empty.noAnswer',
        notConnected: 'empty.notConnected',
        paused: 'empty.waiting',
        reading: 'empty.waiting',
        reconnecting: 'empty.waiting',
        searching: 'empty.waiting',
        remote: 'empty.waiting',
        restarting: 'empty.waiting',
        updating: 'empty.waiting',
        writing: 'empty.waiting',
    })[state];
