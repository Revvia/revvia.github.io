import type { LanguageData } from '../../i18n/languages';
import { ruCapture } from './capture';
import { ruController } from './controller';
import { ruRide } from './ride';

// The Russian texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...ruCapture,
    ...ruController,
    ...ruRide,
};
