import type { LanguageData } from '../../i18n/languages';
import { idCapture } from './capture';
import { idController } from './controller';
import { idRide } from './ride';

// The Indonesian texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...idCapture,
    ...idController,
    ...idRide,
};
