import type { LanguageData } from '../../i18n/languages';
import { ptCapture } from './capture';
import { ptController } from './controller';
import { ptRide } from './ride';

// The Portuguese texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...ptCapture,
    ...ptController,
    ...ptRide,
};
