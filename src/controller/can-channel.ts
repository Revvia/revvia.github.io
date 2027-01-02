import { CAN_BYTE, isFromBlueAdapter } from './can-setting';
import { CHANNELS, USUAL_CHANNEL } from './channels';
import { fields } from '../fields';
import { portFunctionNames } from './port-functions';
import { readField, Settings } from './field-values';
import { USUAL_CAN_ID } from './risks';

// The function of port PD15 selects the CAN channel, from the next start. Every other
// function leaves it at A.
export const CHANNEL_FIELD = 'portPd15Program';

// The channel of a function, or null for every other function
export const channelOf = (program: number): string | null =>
    CHANNELS[USUAL_CAN_ID - program] ?? null;

// What the settings say about it
export const selectedChannel = (settings: Settings) =>
    channelOf(readField(settings, fields[CHANNEL_FIELD])) ?? USUAL_CHANNEL;

// The blue adapter puts its own channel there, whatever the controller selects. Null for
// settings that didn't come through one.
export const adapterChannel = (settings: Settings) =>
    isFromBlueAdapter(settings) ? CHANNELS[settings[CAN_BYTE] & 0x07] : null;

// What PD15 had before it selected another channel, from settings of the same controller
// with the newest first. Without one that can be chosen, it selects A, which changes
// nothing else.
export const usualFunction = (earlier: readonly Settings[]) =>
    earlier
        .filter((x) => selectedChannel(x) === USUAL_CHANNEL)
        .map((x) => readField(x, fields[CHANNEL_FIELD]))
        .find((x) => portFunctionNames[x]) ?? USUAL_CAN_ID;
