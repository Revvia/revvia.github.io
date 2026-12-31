// The parts of Espressif's library that are needed. Only loaded when somebody
// installs, because it is large.
export { ESPLoader } from '@espressif/esptool-js/lib/esploader.js';
export { Transport } from '@espressif/esptool-js/lib/webserial.js';
import { getStubJsonByChipName } from '@espressif/esptool-js/lib/stubFlasher.js';

// The library loads its program for the chip when it needs it. When the connection to
// the internet fails then, it is too late for a good message.
export const loadChipProgram = () => getStubJsonByChipName('ESP32-S3', 0);
