import type { LanguageData } from '../../i18n/languages';
import { zhCapture } from './capture';
import { zhController } from './controller';
import { zhRide } from './ride';

// The Simplified Chinese texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...zhCapture,
    ...zhController,
    ...zhRide,
};
