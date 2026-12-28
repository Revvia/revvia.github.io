import type { LanguageData } from '../../i18n/languages';
import { arCapture } from './capture';
import { arController } from './controller';
import { arRide } from './ride';

// The Arabic texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...arCapture,
    ...arController,
    ...arRide,
};
