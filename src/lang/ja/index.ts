import type { LanguageData } from '../../i18n/languages';
import { jaCapture } from './capture';
import { jaController } from './controller';
import { jaRide } from './ride';

// The Japanese texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...jaCapture,
    ...jaController,
    ...jaRide,
};
