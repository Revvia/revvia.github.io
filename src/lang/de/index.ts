import type { LanguageData } from '../../i18n/languages';
import { deCapture } from './capture';
import { deController } from './controller';
import { deRide } from './ride';

// The German texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...deCapture,
    ...deController,
    ...deRide,
};
