import type { LanguageData } from '../../i18n/languages';
import { esCapture } from './capture';
import { esController } from './controller';
import { esRide } from './ride';

// The Spanish texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...esCapture,
    ...esController,
    ...esRide,
};
