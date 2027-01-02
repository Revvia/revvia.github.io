// What each firmware that was read does. To add one: add an object to "firmwares"
// with every feature, and null for what wasn't checked. The page firmware/versions
// and its tables need no change.

/** true is "Yes", false is "No", null is "Not checked". */
export type Value = string | boolean | null;

// The columns, in the tables of the page firmware/versions.
export const tables = {
    answers: {
        show: 'SHOW',
        ldget: 'LDGET',
        p: 'P',
        she: 'SHE1, SHE2',
        second: 'Second protocol',
        started: 'Says that it started',
    },
    actions: {
        reset: 'RESET',
        resetTurning: 'RESET while turning',
        clerr: 'CLERR',
        clesr: 'CLESR',
        blood: 'BLOOD',
        factory: 'STFSE, RSFSE',
    },
    settings: {
        factoryMode: 'Factory mode by',
        brandStays: 'Brand 15 stays',
        weakFlux: 'Weak flux, written / read',
        byte101: 'Byte 101, read',
        checksum: 'Checksum of settings',
    },
    meanings: {
        flux: 'Bytes 24 to 27',
        temperature: 'Bytes 39, 40',
        load: 'Bytes 43, 44',
        cruise: 'Automatic cruise',
    },
    faults: {
        fault5: '5',
        fault9: '9 after a write',
        fault18: '18',
        fault22: '22',
        fault24: '24',
        fault25: '25',
    },
    ports: {
        learning: 'Self-learning (22)',
        emptyPorts: 'Functions without effect',
    },
} as const;

export type Table = keyof typeof tables;
type KeysOf<T> = T extends unknown ? keyof T : never;
export type Feature = KeysOf<(typeof tables)[Table]>;

export interface FirmwareFile {
    names: string[]; // Without the names of people
    part: 'Program' | 'Whole chip';
    sha256: string; // The first 12 digits
    size: number; // Bytes
}

export interface Firmware {
    id: string; // The short name
    answers: string; // The version that it tells programs
    bus: string; // How settings are read and written
    controller: string; // What it is said to be for, and how sure that is
    features: Record<Feature, Value>;
    files: FirmwareFile[]; // All that have exactly this program
}

// What is the same in all with CAN for settings.
const can = {
    show: 'Over CAN',
    ldget: 'Over CAN',
    p: 'Over CAN',
    she: 'Not in it',
    second: 'Not in it',
    started: false,
    reset: 'Over CAN',
    resetTurning: 'Refused',
    clerr: 'Not in it',
    clesr: 'Not in it',
    blood: 'Over CAN',
    factory: 'Not in it',
    weakFlux: '67 / 67, the adapter moves it to 84',
    checksum: false,
    fault9: true,
    fault18: true,
    fault22: false,
    fault24: true,
    fault25: false,
};

// What is the same in most with a serial connector.
const serial = {
    show: true,
    ldget: true,
    p: true,
    she: true,
    second: true,
    started: true,
    reset: true,
    resetTurning: 'Works, cuts the drive',
    clerr: 'Does nothing',
    clesr: 'Ignored',
    blood: true,
    factory: 'Ignored',
    factoryMode: 'Brand 15',
    brandStays: false,
    weakFlux: '67 / 84',
    byte101: 'Leftover',
    checksum: false,
    temperature: null,
    load: null,
    cruise: true,
    fault5: 'Current sensors',
    fault18: false,
    fault22: false,
    fault24: true,
    fault25: false,
};

const newerFlux = 'KP, start current';
const olderFlux = 'Flux weakening of two gears';
const controllerTemperature = 'Controller temperature';
const loadFactor = 'Load factor';

export const firmwares: Firmware[] = [
    {
        id: '94',
        files: [
            {
                names: ['EM150-3(CAN_BOOT)_HALL_94.bin'],
                part: 'Program',
                size: 57340,
                sha256: '9e02d58faa90',
            },
        ],
        controller:
            'EM150-3 by its name. Runs in a Sondors Metacycle, which has a custom EM200-2/SP',
        answers: 'None',
        bus: 'CAN',
        features: {
            ...can,
            factoryMode: 'Brand 15, or 2.1 V',
            brandStays: true,
            byte101: '0, the adapter fills it',
            flux: newerFlux,
            temperature: controllerTemperature,
            load: '43: speed number. 44: no effect found',
            cruise: false,
            fault5: 'Never',
            learning: true,
            emptyPorts:
                '3 to 5, 14, 20, 21, 23, 25, 29, 32 to 34, 37, 43, 45, 46, 48, 49, 51, 53, 57 to 60, 65 to 70, 72 to 118',
        },
    },
    {
        id: '30',
        files: [
            {
                names: ['EM150-3(CAN_BOOT)_HALL_30.bin'],
                part: 'Program',
                size: 57340,
                sha256: '842d9f27e3d0',
            },
        ],
        controller:
            'EM150-3 by its name. Ran for a while in the same Sondors Metacycle',
        answers: 'None',
        bus: 'CAN',
        features: {
            ...can,
            factoryMode: 'Brand 15',
            brandStays: false,
            byte101: '0, the adapter fills it',
            flux: newerFlux,
            temperature: 'The temperature limits are fixed',
            load: '43: ignored. 44: no effect found',
            cruise: true,
            fault5: 'Current sensors',
            learning: false,
            emptyPorts:
                '3 to 5, 14, 20 to 25, 29, 32 to 34, 37, 48, 49, 51, 53, 57 to 61, 63 to 120',
        },
    },
    {
        id: '260S',
        files: [
            {
                names: ['260s_big_size_STlink_….bin'],
                part: 'Whole chip',
                size: 65536,
                sha256: '58c35cc6c07d',
            },
        ],
        controller: '260S by its name. The code is very close to 94',
        answers: 'None',
        bus: 'CAN',
        features: {
            ...can,
            factoryMode: 'Brand 15, or 2.1 V',
            brandStays: true,
            byte101: '0, the adapter fills it',
            flux: newerFlux,
            temperature: controllerTemperature,
            load: '43: speed number. 44: no effect found',
            cruise: false,
            fault5: 'Current sensors',
            learning: true,
            emptyPorts:
                '3 to 5, 14, 20, 21, 23, 25, 29, 32 to 34, 37, 43, 45, 46, 48, 49, 51, 53, 57 to 61, 65 to 70, 72 to 118',
        },
    },
    {
        id: 'CAN_63',
        files: [
            {
                names: ['CAN_63.bin', 'CAN_x2.bin'],
                part: 'Program',
                size: 56199,
                sha256: '4a1be0c6ba30',
            },
        ],
        controller: 'Unknown. 63 is probably the version',
        answers: '2.32 / 1.13',
        bus: 'Serial, 115200 baud, and two CAN broadcasts',
        features: {
            ...serial,
            she: false,
            clerr: 'Ignored',
            flux: newerFlux,
            temperature: loadFactor,
            load: 'One load limit',
            fault9: true,
            learning: false,
            emptyPorts: '3, 4, 20, 21, 50, 57 to 128',
        },
    },
    {
        id: 'GD73',
        files: [
            {
                names: ['EM-100S_Firmware_73_55_(GD).bin'],
                part: 'Program',
                size: 54901,
                sha256: '74141a37479e',
            },
        ],
        controller: 'EM100S by its name, version 73-55',
        answers: '2.33 / 1.13',
        bus: 'Serial',
        features: {
            ...serial,
            flux: newerFlux,
            temperature: loadFactor,
            load: 'The load limits are fixed',
            fault9: true,
            learning: false,
            emptyPorts: '3, 4, 20, 21, 37, 50, 58, 62 to 128',
        },
    },
    {
        id: 'V3V4',
        files: [
            {
                names: ['V3 V4 Firmware 66-8.bin'],
                part: 'Program',
                size: 51927,
                sha256: '16954265aef1',
            },
        ],
        controller: 'Boards V3 and V4 by its name, version 66-8',
        answers: '2.33 / 1.13',
        bus: 'Serial',
        features: {
            ...serial,
            flux: olderFlux,
            temperature: loadFactor,
            load: 'One load limit',
            fault9: false,
            learning: false,
            emptyPorts: '3, 4, 37, 50, 54 to 128',
        },
    },
    {
        id: 'W232',
        files: [
            {
                names: ['2.32-1.13 ….bin'],
                part: 'Program',
                size: 51354,
                sha256: 'ac457e4752d3',
            },
        ],
        controller: 'Unknown',
        answers: '2.32 / 1.13',
        bus: 'Serial',
        features: {
            ...serial,
            flux: olderFlux,
            temperature: loadFactor,
            load: 'One load limit',
            fault9: false,
            learning: false,
            emptyPorts: '3, 4, 20, 21, 50, 54 to 128',
        },
    },
    {
        id: 'EM100',
        files: [
            {
                names: [
                    'EM100-72350.bin',
                    'EM 50S 2.33 .bin',
                    'EM150SP-….bin',
                    'Self Learning ….bin',
                    '2.33 4.1hu. V4 FILE logic 2023xx DEBUG SW 2.33 ….bin',
                ],
                part: 'Program',
                size: 59388,
                sha256: 'db8c556633ff',
            },
            {
                names: ['STLink_votol_7255_7280_new_20xx_….bin'],
                part: 'Whole chip',
                size: 128898,
                sha256: 'fd76e7c29042',
            },
        ],
        controller:
            'Doubtful: the same program goes around as EM100-72350, EM50S, EM150SP and 7255/7280',
        answers: '2.33 / 1.13',
        bus: 'Serial',
        features: {
            ...serial,
            flux: newerFlux,
            temperature: loadFactor,
            load: 'The load limits are fixed',
            fault9: true,
            learning: true,
            emptyPorts: '3, 4, 20, 21, 37, 50, 58, 62 to 128',
        },
    },
    {
        id: 'EM50',
        files: [
            {
                names: ['EM50-7255.bin', '7255em50firmware.bin'],
                part: 'Program',
                size: 52739,
                sha256: 'd22b8265f8b8',
            },
        ],
        controller: 'EM50-7255 by its name',
        answers: '2.33 / 1.13',
        bus: 'Serial',
        features: {
            ...serial,
            flux: olderFlux,
            temperature: loadFactor,
            load: 'One load limit',
            fault9: false,
            learning: false,
            emptyPorts: '3, 4, 50, 54 to 128',
        },
    },
    {
        id: 'EM234',
        files: [
            {
                names: ['EM234-203-10 ….bin'],
                part: 'Program',
                size: 48253,
                sha256: 'd3d9eed1995c',
            },
        ],
        controller: 'Unknown. 234 is the version, probably not the model',
        answers: '2.34 / 2.03',
        bus: 'Serial, only 4 pages',
        features: {
            ...serial,
            ldget: '4 pages',
            p: '4 pages',
            she: false,
            reset: 'Ignored',
            resetTurning: 'Ignored',
            clerr: 'Ignored',
            weakFlux: 'Has none',
            byte101: 'Not sent',
            flux: olderFlux,
            temperature: loadFactor,
            load: 'One load limit',
            fault9: true,
            fault24: false,
            learning: 'Ports can’t be set',
            emptyPorts: 'Ports can’t be set',
        },
    },
    {
        id: 'V5.0',
        files: [
            {
                names: ['STLink_EM_100S_V5.0(Verified)….bin'],
                part: 'Whole chip',
                size: 128898,
                sha256: '64e962da0f14',
            },
            {
                names: [
                    'V3_3CBOOT_GENERAL(overvoltage_stop)_08( 100s 2025).bin',
                ],
                part: 'Program',
                size: 59388,
                sha256: 'eba88645bae4',
            },
        ],
        controller: 'EM100S by its name',
        answers: '2.32 / 1.13',
        bus: 'Serial',
        features: {
            ...serial,
            she: 'No answer',
            flux: newerFlux,
            temperature: controllerTemperature,
            load: '43: speed number. 44: no effect found',
            cruise: false,
            fault9: true,
            fault24: false,
            learning: true,
            emptyPorts:
                '3, 4, 34, 37, 39, 40, 50, 57 to 61, 64 to 69, 72 to 119',
        },
    },
    {
        id: 'EM80S',
        files: [
            {
                names: ['STLink_EM80S_2025_Lock_after_first_connect_….bin'],
                part: 'Whole chip',
                size: 131072,
                sha256: '53f7c7dc8468',
            },
        ],
        controller: 'EM80S by its name, 2025',
        answers: '2.33 / 1.13',
        bus: 'Serial, after 20 starts only with a handshake',
        features: {
            ...serial,
            flux: newerFlux,
            temperature: loadFactor,
            load: 'The load limits are fixed',
            fault9: true,
            learning: true,
            emptyPorts:
                '3, 4, 20, 21, 37, 38, 50, 52, 53, 58, 62 to 64, 66 to 68, 71 to 74, 77 to 81, 83, 85 to 87, 89 to 128',
        },
    },
    {
        id: 'EM100GT',
        files: [
            {
                names: [
                    'File_program_EM100GT_GTi_115200_…_mandatory power supply.bin',
                ],
                part: 'Whole chip',
                size: 65536,
                sha256: 'f43f3031b32a',
            },
        ],
        controller: 'EM100GT and GTi by its name',
        answers: '2.34 / 1.13',
        bus: 'Serial, 115200 baud',
        features: {
            ...serial,
            she: 'No answer',
            checksum: true,
            flux: newerFlux,
            temperature: controllerTemperature,
            load: '43: speed number. 44: no effect found',
            cruise: false,
            fault5: 'Never',
            fault9: false,
            fault24: false,
            learning: true,
            emptyPorts:
                '3, 4, 34, 37, 39, 40, 50, 57 to 61, 63 to 71, 73 to 79, 82 to 119',
        },
    },
    {
        id: 'FD',
        files: [
            {
                names: ['Firmware STM32F103C8T6 .bin'],
                part: 'Whole chip',
                size: 65536,
                sha256: '0ce4d8d0e7fe',
            },
        ],
        controller: 'A self-made copy of a Votol board, by its maker',
        answers: '1.46 / 0.43',
        bus: 'Serial, 9600 baud',
        features: {
            ...serial,
            she: 'No answer',
            factoryMode: 'Brand 15, or 2.1 V',
            brandStays: true,
            checksum: true,
            flux: newerFlux,
            temperature: controllerTemperature,
            load: '43: speed number. 44: limits how fast the motor speeds up while traction control is on',
            cruise: false,
            fault5: 'Never',
            fault9: false,
            fault24: false,
            learning: true,
            emptyPorts:
                '3, 4, 20, 21, 34, 37, 39, 40, 50, 57 to 61, 63, 69 to 71, 73 to 119',
        },
    },
];
