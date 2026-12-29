import { NOTE_LENGTH } from '../ride/ride';

// What to do for each mark, one line after the other. Nobody has to remember what
// was marked when.

// Those with an ID are in the language file as "capture.line.<id>". The others are
// from the user.
export type ScriptLine = { id: string } | { text: string };

// The language file has "capture.script.<id>" for each, and for NO_SCRIPT and
// OWN_SCRIPT.
export const scripts: { id: string; lines: string[] }[] = [
    { id: 'brakes', lines: ['frontOn', 'frontOff', 'rearOn', 'rearOff'] },
    {
        id: 'switches',
        lines: [
            'lightOn',
            'lightOff',
            'leftOn',
            'leftOff',
            'rightOn',
            'rightOff',
            'hornOn',
            'hornOff',
            'standDown',
            'standUp',
        ],
    },
    {
        id: 'gears',
        lines: ['gearLow', 'gearMid', 'gearHigh', 'reverseOn', 'reverseOff'],
    },
];

export const NO_SCRIPT = 'none';
export const OWN_SCRIPT = 'own';
// More than anybody writes. It has to fit into the storage of the browser.
export const MAX_SCRIPT = 20000;

// "own" is what the user wrote, one line for each mark.
export const scriptLines = (id: string, own: string): ScriptLine[] =>
    id === OWN_SCRIPT
        ? own
              .slice(0, MAX_SCRIPT)
              .split('\n')
              .map((x) => ({ text: x.trim().slice(0, NOTE_LENGTH) }))
              .filter((x) => x.text)
        : (scripts.find((x) => x.id === id)?.lines ?? []).map((x) => ({
              id: x,
          }));
