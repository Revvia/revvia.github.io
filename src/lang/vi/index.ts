import type { LanguageData } from '../../i18n/languages';
import { viCapture } from './capture';
import { viController } from './controller';
import { viRide } from './ride';

// The Vietnamese texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...viCapture,
    ...viController,
    ...viRide,
};
