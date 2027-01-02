// Who found what. <E src="..."> leads to these, so keep the IDs.
export interface Source {
    id: string;
    text: string; // What it is good for
    also?: { branch: string; commit: string; text: string };
    commit?: string;
    license?: string;
    name?: string; // For sources that aren't a repository
    repo?: string; // On GitHub
    url?: string;
}

export const sources: Source[] = [
    {
        id: 'votol-monitor',
        repo: 'nakon1122/votol-monitor',
        commit: '7fe9ca4',
        license: 'none',
        text: 'The only published recording of the broadcasts and of answers on a bike, 93 V. The effect of a wrong calibration, the exact read request, CRC and byte order. Branch "bms". Its author names MetaHack as a source',
    },
    {
        id: 'metahack',
        repo: 'virgilm/votol_bt_interface',
        commit: '31b40b6',
        license: 'CC BY-NC-SA 4.0',
        text: 'MetaHack, made for the Metacycle: a settings block with real values, the first bytes, the display ID',
        also: {
            branch: 'simulator',
            commit: '33f8b25',
            text: 'has the list of swapped values, the CRC, a simulated controller, and the document that has reading and writing the wrong way around.',
        },
    },
    {
        id: 'bananu7',
        repo: 'bananu7/votol',
        commit: '1d41c8f',
        license: 'none',
        text: 'Notes about the protocol, recorded request and answer of an EM260 (EM260SGTP)',
    },
    {
        id: 'librescoot',
        repo: 'librescoot/ecu-service',
        commit: '470b039',
        license: 'CC BY-NC-SA 4.0',
        text: 'Names, senders and periods of the broadcasts, for the Unu scooter. Votol support was removed later, this is the last version with it',
    },
    {
        id: 'scootie',
        repo: 'scootie-org/scootie',
        commit: '72de429',
        license: 'CC BY-NC-SA 4.0',
        text: '125 kbit/s on the Unu scooter. Its Votol part is a copy of the one above',
    },
    {
        id: 'fox-esp32',
        repo: 'zexry619/votol-esp32-can-bus',
        commit: '83fbbe0',
        license: 'none',
        text: 'Polytron Fox R: controller, battery and charger. Copied by many others',
    },
    {
        id: 'fox-jam',
        repo: 'atzarhika/jamFoxRS-MCP-OledBLE',
        commit: '5d9ca64',
        license: 'none',
        text: 'Fox R: bits of the gear byte, transceivers',
    },
    {
        id: 'talaria',
        repo: 'svyourmom/Talaria-Greenway-BMS-Protocol-Reference',
        commit: '39bda43',
        license: 'CC0 1.0',
        text: 'Greenway battery of a Talaria, measured very carefully',
    },
    {
        id: 'em100-files',
        repo: 'AhmedFarag3/EM-100-Votol-Motror-driver',
        commit: '3ee0590',
        license: 'none',
        text: 'Drawings of the maker with pins, two saved settings files of an EM-100',
    },
    {
        id: 'manuals',
        repo: 'Ever17lab/votol',
        commit: 'ea290d1',
        license: 'none',
        text: 'Collection of Votol manuals. Most marks "Claim: Votol manual" are from these',
    },
    {
        id: 'votol-configurator',
        repo: 'HackMan37/votol-configurator',
        commit: 'e180773',
        license: 'MIT, with a notice',
        text: 'A saved settings file of an EM-50',
    },
    {
        id: 'votol-aio',
        repo: 'Ming2k8-Coder/VotolAIO',
        commit: 'b16ed1c',
        license: 'GPL-3.0',
        text: 'Serial recordings of an EM-100S, among them a complete write, and a log with axis values',
    },
    {
        id: 'elead-dash',
        repo: 'laurencecrew/elead_dash',
        commit: '56ed11e',
        license: 'none',
        text: 'Serial messages of a vehicle, 96 °C at the start',
    },
    {
        id: 'votol-studio',
        repo: 'Musabbarel/votol-studio',
        commit: '7169fee',
        license: 'GPL-3.0',
        text: 'Rebuild of EM_V60: the serial commands CLESR, RSFSE and SWTCE',
    },
    {
        id: 'bako',
        repo: 'Amine8GHRIBI/App-bako-motors',
        commit: '8ed9716',
        license: 'none',
        text: 'Bako vehicles: 10261022, 10261023 and 1026105A, with voltage and speed',
    },
    {
        id: 'f103-bms',
        repo: 'Hisyamfaiz/F103RG_BMS10S13P',
        commit: '385ae8f',
        license: 'none',
        text: 'A battery that stays awake while it sees 1026105A',
    },
    {
        id: 'surron-bms',
        repo: 'patagonaa/surron-light-bee',
        commit: '9f66a79',
        license: 'CC0 1.0',
        text: 'The serial protocol of a Greenway battery of a Sur-Ron. Another battery than the one of a Metacycle',
    },
    {
        id: 'blink-codes',
        repo: 'ccityninja/ebike-firmware-research',
        commit: 'bedfaad',
        license: 'MIT',
        text: 'Blink codes from manuals of sellers. Other parts have clear mistakes, such as the bus speed',
    },
    {
        id: 'canable2',
        repo: 'normaldotcom/canable2-fw',
        commit: 'b158aa7',
        license: 'see its files',
        text: 'Firmware of the CANable 2 adapter',
    },
    {
        id: 'votol-software',
        name: 'Votol programs',
        license: 'not open',
        text: 'EM_V3-40, V3-50, EMsport-SIA-1, sport-9 and others for Windows, the WeChat mini apps and Android apps. Taken apart to see what they send and expect',
    },
    {
        id: 'forum-can',
        name: 'Endless Sphere: Votol EM100 CAN bus protocols',
        url: 'https://endless-sphere.com/sphere/threads/votol-em100-canbus-protocols.114159/',
        text: 'Where the request for live data was first described',
    },
    {
        id: 'forum-serial',
        name: 'Endless Sphere: Votol serial communication protocol',
        url: 'https://endless-sphere.com/sphere/threads/votol-serial-communication-protocol.112970/',
        text: 'The serial messages, worked out by several people',
    },
    {
        id: 'forum-main',
        name: 'Endless Sphere: Votol EM-100, EM-150 controllers',
        url: 'https://endless-sphere.com/sphere/threads/votol-em-100-em-150-controllers.95969/',
        text: 'The main thread about these controllers, 125 pages: settings, ports, faults and repairs',
    },
    {
        id: 'forum-metahack',
        name: 'Endless Sphere: CAN to Bluetooth interface',
        url: 'https://endless-sphere.com/sphere/threads/127350/',
        text: 'The thread about MetaHack',
    },
    {
        id: 'forum-em200',
        name: 'Endless Sphere: Problems with an EM200-2',
        url: 'https://endless-sphere.com/sphere/threads/130455/',
        text: 'A controller that kept no settings, and what was tried',
    },
    {
        id: 'forum-em180',
        name: 'Endless Sphere: A locked EM180',
        url: 'https://endless-sphere.com/sphere/threads/131087/',
        text: 'Another controller that kept no settings',
    },
    {
        id: 'forum-android',
        name: 'Endless Sphere: Post about an Android app',
        url: 'https://endless-sphere.com/sphere/threads/votol-em-100-em-150-controllers.95969/page-97#post-1752579',
        text: 'More details of the serial protocol',
    },
    {
        id: 'forum-firmware',
        name: 'Endless Sphere: Votol firmware',
        text: 'What happened to people who replaced the firmware. A wrong one can make a controller unusable',
    },
    {
        id: 'forum-onelin',
        name: 'Endless Sphere: One-LIN',
        url: 'https://endless-sphere.com/sphere/threads/120345/',
        text: 'The one-wire message to displays, measured and decoded. Not used by the display of a Metacycle',
    },
    {
        id: 'forum-dead-metacycle',
        name: 'Endless Sphere: A Metacycle that died',
        url: 'https://endless-sphere.com/sphere/threads/120505/',
        text: 'A faulty Hall sensor of the motor, and how it was found',
    },
    {
        id: 'forum-settings',
        name: 'Endless Sphere: Controller settings',
        url: 'https://endless-sphere.com/sphere/threads/105230/',
        text: 'What some settings did on one vehicle',
    },
    {
        id: 'forum-speed',
        name: 'Endless Sphere: Speed on the display',
        url: 'https://endless-sphere.com/sphere/threads/126645/',
        text: 'A display that shows the wrong speed',
    },
    {
        id: 'forum-versions',
        name: 'Endless Sphere: Software versions',
        url: 'https://endless-sphere.com/sphere/threads/125038/',
        text: "A program and a controller that didn't fit together",
    },
    {
        id: 'fault-sheet',
        name: 'Votol fault codes, a spreadsheet',
        url: 'https://metacyclopedia.github.io/Downloads/Fault%20Codes.xlsx',
        text: 'Fault bits, blink codes and port functions, from Votol',
    },
    {
        id: 'display-manual',
        name: 'Manual of the SiAECOSYS DKD display',
        url: 'https://metacyclopedia.github.io/Downloads/SiAECOSYS%20DKD%20Display%20User%20Manual.pdf',
        text: 'The display of a Metacycle: its settings, its connection and its warning lights',
    },
    {
        id: 'unlock-video',
        name: 'Video of a repair',
        text: 'A controller that kept no settings, repaired with other firmware',
    },
];
