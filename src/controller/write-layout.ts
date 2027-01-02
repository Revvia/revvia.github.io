import { Settings } from './field-values';

// The settings that are sent aren't in the same places as the ones that are
// read. One value has another place, and this is the only code that knows it.
// Everything else in this app uses the layout of what is read, also for files,
// backups and comparing. /docs/en/revvia/writing/ has where this is from.

// The calibration for flux weakening. It is also in every request for live data.
export const WEAK_FLUX_BYTE = 84;
// Where the controller takes it from when settings are written. What it has
// there when the settings are read isn't known. It is another number, that the
// original software never shows or uses.
export const WRITTEN_WEAK_FLUX_BYTE = 67;

// "before" is what the controller had, or null when nobody knows. The original
// software sends the new value only at the place above, and still the old one
// at the other. So this does the same.
export const toWriteLayout = (settings: Settings, before: Settings | null) => {
    const bytes = [...settings];
    bytes[WRITTEN_WEAK_FLUX_BYTE] = settings[WEAK_FLUX_BYTE];
    bytes[WEAK_FLUX_BYTE] = (before ?? settings)[WEAK_FLUX_BYTE];

    return bytes;
};
