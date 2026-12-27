import type { Sample } from '../controller/history';
import type { Settings } from '../controller/field-values';

// What is kept about a ride. All times are in ms since 1970, on the clock of this
// phone or computer, and never go back.

// One position from the GPS of the phone or computer. Everything is as the
// browser gives it. Null is for what it didn't give.
export interface Fix {
    time: number;
    // In degrees. Null in a ride from a file without positions.
    latitude: number | null;
    longitude: number | null;
    // In m. The position is this far off, or less, most of the time.
    accuracy: number;
    // In m. Above the start in a file without positions, and null in one without
    // hills.
    altitude: number | null;
    altitudeAccuracy: number | null;
    // In m/s
    speed: number | null;
    // The device gave no speed, so it was calculated from positions.
    derived: boolean;
}

// What shows where somebody was. The user has to choose it for each file.
export const RIDE_PLACES = ['hills', 'positions'] as const;
export type RidePlace = (typeof RIDE_PLACES)[number];

export interface RideRows {
    fixes: Fix[];
    samples: Sample[];
}

export type RideEvent =
    // What the controller had when its first values came
    | {
          connection: number;
          kind: 'settings';
          n: number;
          settings: Settings;
          time: number;
      }
    // The page was hidden or shown again. The time went on by itself, because the
    // phone slept or its clock was set.
    | { kind: 'clock' | 'hidden' | 'shown'; n: number; time: number };

export interface RideTotals {
    // In m. Null when it isn't known for any time.
    distance: number | null;
    // In Wh, for positive and for negative battery current. Null when it isn't
    // known for any time.
    negative: number | null;
    positive: number | null;
}

export interface RideInfo extends RideTotals {
    // Version of this app
    app: string;
    // It ended because the page was closed or crashed, and the user doesn't know
    // yet.
    cutOffNews: boolean;
    // How often the clock was set or the phone slept
    clockJumps: number;
    // Null while recording, and when the page was closed or crashed.
    ended: number | null;
    // It was saved as a file, and nothing was changed after that.
    exported: boolean;
    fixes: number;
    // How often the page was hidden
    hidden: number;
    // Set by RideStore
    id: number;
    // From a file, not recorded here
    imported: boolean;
    // What the user who saved the file left out of it. Missing when nobody knows,
    // and for a ride that was recorded here.
    leftOut?: RidePlace[];
    note: string;
    // Of both kinds
    rows: number;
    // The last time that something was stored
    saved: number;
    started: number;
    // Its end is missing: the page was closed, or nothing more could be stored.
    unfinished: boolean;
    // Of the vehicle with everything on it, in kg. The user enters it.
    weight: number | null;
}

export interface Ride extends RideRows {
    events: RideEvent[];
    info: RideInfo;
}

export const NOTE_LENGTH = 500;

// What each controller had, by its connection
export const rideSettings = (events: RideEvent[]) =>
    new Map(
        events.flatMap((x) =>
            x.kind === 'settings' ? [[x.connection, x.settings] as const] : []
        )
    );
