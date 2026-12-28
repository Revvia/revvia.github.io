import type { LanguageData } from '../../i18n/languages';
import { frCapture } from './capture';
import { frController } from './controller';
import { frRide } from './ride';

// The French texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...frCapture,
    ...frController,
    ...frRide,
};
