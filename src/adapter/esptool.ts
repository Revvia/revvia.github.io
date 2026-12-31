import { getStubJsonByChipName } from '@espressif/esptool-js/lib/stubFlasher.js';

// The parts of Espressif's library that are needed. Only loaded when somebody
// installs, because it is large.
export { ESPLoader } from '@espressif/esptool-js/lib/esploader.js';
export { Transport } from '@espressif/esptool-js/lib/webserial.js';

// The library loads what it knows about the chip, and its program for it, when it needs
// them. When the connection to the internet fails then, it is too late for a good message.
export const loadChipProgram = () =>
    Promise.all([
        import('@espressif/esptool-js/lib/targets/esp32s3.js'),
        getStubJsonByChipName('ESP32-S3', 0),
    ]);
