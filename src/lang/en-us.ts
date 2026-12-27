import { html } from 'fudgel';
import { enUSController } from './en-us-controller';
import type { LanguageData } from '../i18n/languages';

export const enUS: LanguageData = {
    ...enUSController,

    // About page
    'about.build': 'Built {date} with Node.js {node} ({system})',
    'about.changes': 'Changes in this version',
    'about.copied': 'Version copied',
    'about.copy': 'Copy Version',
    'about.html': html`
        <p>
            Revvia is a free, open-source app that shows the settings and live
            data of Votol controllers, such as the one in a Sondors Metacycle.
            It only reads for now, and changing settings is planned. It can be
            used with or without installing it. Once loaded, it works offline as
            well.
        </p>
        <p>
            Have a suggestion, bug report, or other way that this software can
            be better? Go to the project page on
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> and
            create an issue. You can also contact the author directly
            <a href="mailto:fidian@rumkin.com">through email</a>.
        </p>
    `,
    'about.notCopied': 'The browser does not allow copying',
    'about.title': 'About',
    'about.version': 'Version {version}',

    // Application-related and global strings
    'app.pageTitle': '{page} - Revvia',
    'app.subtitle': ' - Votol Controller Settings and Live Data',
    'app.title': 'Revvia',

    // Connection page
    'connect.bluetooth': 'Bluetooth Adapter',
    'connect.bluetoothUnsupported':
        'This browser has no Bluetooth. Use Chrome on Android or Chrome or Edge on a computer.',
    'connect.cable': 'USB Cable',
    'connect.cableUnsupported':
        'This browser can not use USB cables. Use Chrome on Android or Chrome or Edge on a computer.',
    'connect.choose': 'If the browser shows a list, choose your adapter in it.',
    'connect.metacycle':
        "Sondors Metacycle: use a Bluetooth adapter, or the blue USB cable with a band of black tape (CAN). Plug it into the bike's USB port in the storage compartment, turn the key on, and choose:",
    'connect.otherCable': 'Try the Other USB Method',
    'connect.otherCableHelp':
        'The browser has two ways to use USB cables. Which one works depends on the cable and the device.',
    'connect.show': 'Show Settings and Live Data',
    'connect.title': 'Connection',
    'connect.wiring': 'How do I plug it into the bike?',
    'connect.wiringBluetooth': 'How to wire a Bluetooth adapter',
    'connect.wiringGuides':
        'Both guides are on the website Metacyclopedia, with pictures of the wires.',
    'connect.wiringCable': 'How to wire the blue USB cable',
    'connect.wiringHelp':
        "The USB port of a Sondors Metacycle is in the storage compartment, where you can charge a phone. The adapters do not come with a plug for it. You need a USB data cable with a USB-A plug: cut off its other end, and connect its wires to the adapter as in one of these guides. The USB-A plug then goes into the bike's USB port.",
    'connect.wiringPort':
        'It can not work when only two wires go to the USB port of your bike, because those are for power. Four wires are needed.',
    'connect.wiringSafety':
        'Do the wiring while nothing is plugged in, neither into the bike nor into a computer. Never plug the cut cable into a computer, phone or charger. Other plugs and wires of the bike have a dangerous voltage of up to about 84 V, also when it is off. Do not touch or unplug them.',
    'connect.which': 'Which adapter do I have?',
    'adapter.bluetooth': 'Bluetooth adapter',
    'adapter.bluetoothAlt': 'Small box with a plug',
    'adapter.bluetoothHtml': html`
        <p>The case is black or white. Use "Bluetooth Adapter".</p>
        <p>
            Should work with EM50-4, EM80GTSP (with CAN), EM100SP, EM150-2SP,
            EM200-2SP, EM260SP, SV120 (with CAN).
        </p>
    `,
    'adapter.can': 'USB to CAN cable',
    'adapter.canAlt': 'Blue USB plug with black tape and a cable',
    'adapter.canHtml': html`
        <p>
            Translucent blue with a band of black electrical tape. Use "USB
            Cable".
        </p>
        <p>
            Confirmed with EM200-2SP. Should work with EM50-4, EM80GTSP (with
            CAN), EM100SP, EM150-2SP, EM260SP, SV120 (with CAN).
        </p>
    `,
    'adapter.blue': 'Blue USB to serial cable, without tape',
    'adapter.blueAlt': 'Blue USB plug with a cable',
    'adapter.blueHtml': html`
        <p>
            Not supported yet, but you can try "USB Cable". It has no CAN bus.
        </p>
        <p>
            For EM25P, EM30SP, EM50SP LIN, EM50-4 (without CAN), EM50-6,
            EM80GTSP (without CAN), SV120 (without CAN).
        </p>
    `,
    'adapter.black': 'Older cable, covered in black tape',
    'adapter.blackAlt': 'USB plug covered in black tape with a cable',
    'adapter.blackHtml': html`
        <p>
            Not supported yet, but you can try "USB Cable". It should have CAN
            bus.
        </p>
        <p>
            For EM50 (EM50S), EM100 (EM100S), EM100-4P, EM150 (EM150SP), EM200
            (EM200SP).
        </p>
    `,

    // Install
    'installPwa.action': 'Install',
    'installPwa.message': 'Install to Home Screen',

    // Menu - Navigation between pages
    'menu.about': 'About',
    'menu.connect': 'Connection',
    'menu.controller': 'Controller',
    'menu.settings': 'App Settings',
    'menu.title': 'Menu',

    // Settings
    'settings.colors': 'Colors',
    'settings.colors.dark': 'Dark',
    'settings.colors.light': 'Light',
    'settings.colors.system': 'Automatic',
    'settings.colorsHelp':
        'Automatic follows the phone or computer. Light is easier to read in the sun.',
    'settings.temperature': 'Temperature',
    'settings.temperatureHelp':
        'For live data, graphs, limits and saved live data. Settings files always stay in °C, like in the original software.',
    'settings.title': 'App Settings',

    // Services
    'service.wakeLock.released': 'Letting Screen Turn Off',
    'service.wakeLock.obtained': 'Keeping Screen On',

    // Update
    'updatePwa.message': 'Update Available!',
    'updatePwa.reload': 'Reload Now',
    'updatePwa.skip': 'Next Launch',

    // Welcome page
    'welcome.accept': 'I Agree To These Terms',
    'welcome.acceptUnsupported': 'I Agree, Continue Without Connecting',
    'welcome.moreHtml': html`
        <p>
            Revvia is not sponsored nor endorsed by Votol. Please send bug
            reports and suggestions to the
            <a href="https://github.com/Revvia/revvia.github.io/"
                >GitHub page</a
            >
            or to <a href="mailto:fidian@rumkin.com">the author</a>.
        </p>
    `,
    'welcome.summary':
        "Shows the settings and live data of the Votol motor controller in your bike, such as a Sondors Metacycle. It only reads for now, so it can't change anything.",
    'welcome.terms': 'Terms of use',
    'welcome.termsOfUseHtml': html`
        <p>
            By using this software, the individual or entity ("the user") agrees
            to the following terms:
        </p>
        <ul>
            <li>
                <b>RISK:</b> This software is provided "as is", without
                warranties of any kind. The author and contributors are not
                liable for any damages or losses. Use of the software is at the
                user's own risk.
            </li>
            <li>
                <b>LEGALITY:</b> This software must only be used for lawful and
                ethical purposes. It may not be used in any jurisdiction where
                such use is unlawful or imposes obligations on the author or
                contributors.
            </li>
            <li>
                <b>SCOPE:</b> If used on behalf of an organization, company, or
                other legal entity, the user affirms that they have the
                authority to bind that entity to these terms, which shall then
                apply to both the individual user and the entity.
            </li>
        </ul>
        <p>
            Please also consider performing an unprompted act of kindness for
            someone else, without expecting anything in return. Together, we can
            make the world a kinder place.
        </p>
    `,
    'welcome.title': 'Welcome to Revvia',
    'welcome.unsupported':
        'This browser has no USB and no Bluetooth for web pages, so it can not connect to a bike. iPhones and iPads never have it. You can still open a settings file and read what the settings do. To connect, use Chrome on Android, or Chrome or Edge on a computer.',
};
