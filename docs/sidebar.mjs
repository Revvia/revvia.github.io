// The pages in the order of the menu. A test checks that none is missing.
const group = (label, slugs) => ({ label, items: slugs });

export const sidebar = [
    group('Start here', ['index', 'how-we-know', 'safety']),
    group('Protocol', [
        'protocol',
        'protocol/serial',
        'protocol/can',
        'protocol/live-data',
        'protocol/read-and-write',
        'protocol/commands',
    ]),
    group('Settings', [
        'settings',
        'settings/ports',
        'settings/calibration',
        'settings/locked',
    ]),
    group('Faults', ['faults']),
    group('Messages on the CAN bus', [
        'can-messages',
        'can-messages/controller',
        'can-messages/battery',
        'can-messages/display',
        'can-messages/other-vehicles',
    ]),
    group('Firmware', ['firmware', 'firmware/versions', 'firmware/update']),
    group('Adapters', ['adapters/blue', 'adapters/can']),
    group('Guides', [
        'guides/connecting',
        'guides/recording',
        'guides/firmware-upload',
        'guides/limp-home',
    ]),
    group('File formats', [
        'files/settings',
        'files/recordings',
        'files/rides',
    ]),
    group('How Revvia works', [
        'revvia/writing',
        'revvia/remote-control',
        'revvia/can',
    ]),
    group('Background', ['sources', 'open-questions']),
];
