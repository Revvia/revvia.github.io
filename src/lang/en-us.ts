import { html } from 'fudgel';
import { enUSCapture } from './en-us-capture';
import { enUSController } from './en-us-controller';
import { enUSRemote } from './en-us-remote';
import { enUSRide } from './en-us-ride';
import type { LanguageData } from '../i18n/languages';

export const enUS: LanguageData = {
    ...enUSCapture,
    ...enUSController,
    ...enUSRemote,
    ...enUSRide,

    // About page
    'about.build': 'Built {date} with Node.js {node} ({system})',
    'about.changes': 'Changes in this version',
    'about.copied': 'Version copied',
    'about.copy': 'Copy Version',
    'about.html': html`
        <p>
            Revvia is a free, open-source app for Votol motor controllers in
            electric vehicles, such as the Sondors Metacycle. It shows live
            data, and shows and changes settings. Wrong settings can make a
            vehicle dangerous or damage it. Once loaded, it also works offline.
        </p>
        <p>
            Suggestions and bug reports: create an issue on
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a>, or
            write to the author <a href="mailto:fidian@rumkin.com">by email</a>.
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
        'This browser has no Bluetooth. Use Chrome on Android, or Chrome or Edge on a computer.',
    'connect.cable': 'USB Adapter',
    'connect.cableUnsupported':
        'This browser can not use USB adapters. Use Chrome on Android, or Chrome or Edge on a computer.',
    'connect.choose': 'If the browser shows a list, choose your adapter in it.',
    'connect.general':
        'Connect the adapter to the controller, turn the vehicle on, and choose:',
    'connect.metacycle':
        'Sondors Metacycle: use the blue USB adapter with a band of black tape (CAN). Its blue plug goes into your phone or computer. The usual Bluetooth adapter does not work there. See below for the wires.',
    'connect.otherCable': 'Try the Other USB Method',
    'connect.otherCableHelp':
        'The browser has two ways to use USB adapters. Which one works depends on the adapter and the device.',
    'connect.show': 'Show Settings and Live Data',
    'connect.title': 'Connection',
    'connect.wiring': 'How do I connect the adapter?',
    'connect.wiringBluetooth': 'Why the usual Bluetooth adapter does not work',
    'connect.wiringGuides': 'Both pages are on the website Metacyclopedia.',
    'connect.wiringCable': 'How to wire the blue USB adapter',
    'connect.wiringHelp':
        'An adapter fits either the CAN bus or the serial connector of the controller, not both. The usual Bluetooth adapter needs the serial connector. Where those are is in the wiring diagram of your vehicle. Sometimes you need to make a cable. A phone with USB-C also needs a USB-C to USB-A (OTG) adapter for a USB adapter.',
    'connect.wiringMetacycle':
        'The USB port is in the storage compartment. The blue plug of the adapter does not go in there. It goes into your phone or computer. For the port, take a USB data cable with a USB-A plug, cut off its other end, and connect only its two data wires to the adapter, as in the guide below. Keep the red and black wires apart and insulated. This second plug only goes into the USB port of the Metacycle, never into a computer, phone or charger.',
    'connect.wiringPort':
        'It can not work when only two wires go to the USB port of your Metacycle, because those are for power. Four wires are needed.',
    'connect.wiringSafety':
        'Turn the vehicle off first, and make cables while they are not plugged into anything. Other wires and plugs of the vehicle have a dangerous voltage, also when it is off: 48 to 96 V, more with a full battery. Do not touch or unplug them.',
    'connect.wiringTitle': 'Sondors Metacycle',
    'connect.which': 'Which adapter do I have?',
    'adapter.bluetooth': 'Bluetooth adapter',
    'adapter.bluetoothAlt': 'Small box with a plug',
    'adapter.bluetoothHtml': html`
        <p>The case is black or white. Use "Bluetooth Adapter".</p>
        <p>
            For the serial connector of the controller, not for CAN bus. So it
            does not work on the USB port of a Sondors Metacycle.
        </p>
    `,
    'adapter.can': 'USB to CAN adapter',
    'adapter.canAlt': 'Blue USB plug with black tape and a cable',
    'adapter.canHtml': html`
        <p>
            Translucent blue with a band of black electrical tape. Use "USB
            Adapter".
        </p>
        <p>
            Confirmed with EM200-2SP. Should work with EM50-4, EM80GTSP (with
            CAN), EM100SP, EM150-2SP, EM260SP, SV120 (with CAN).
        </p>
    `,
    'adapter.blue': 'Blue USB to serial adapter, without tape',
    'adapter.blueAlt': 'Blue USB plug with a cable',
    'adapter.blueHtml': html`
        <p>
            Not supported yet, but you can try "USB Adapter". It has no CAN bus.
        </p>
        <p>
            For EM25P, EM30SP, EM50SP LIN, EM50-4 (without CAN), EM50-6,
            EM80GTSP (without CAN), SV120 (without CAN).
        </p>
    `,
    'adapter.black': 'Older adapter, covered in black tape',
    'adapter.blackAlt': 'USB plug covered in black tape with a cable',
    'adapter.blackHtml': html`
        <p>
            Not supported yet, but you can try "USB Adapter". It should have CAN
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

    // Choosing a language. The languages have their own names.
    'language.auto': 'Same as the browser ({name})',
    'language.failed':
        'This language could not be loaded. Check the internet connection and try again.',
    'language.helpHtml': html`
        <p>
            All languages except English are machine translations that no native
            speaker has checked. If in doubt, compare with the English text.
            Please report mistakes on
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            or <a href="mailto:fidian@rumkin.com">to the author</a>.
        </p>
    `,
    'language.loading': 'Loading the language ...',
    'language.title': 'Language',

    // Menu - Navigation between pages
    'menu.about': 'About',
    'menu.capture': 'Capture',
    'menu.connect': 'Connection',
    'menu.controller': 'Controller',
    'menu.ride': 'Ride',
    'menu.settings': 'App Settings',
    'menu.title': 'Menu',

    // Settings
    'settings.colors': 'Colors',
    'settings.colors.dark': 'Dark',
    'settings.colors.light': 'Light',
    'settings.colors.system': 'Automatic',
    'settings.colorsHelp':
        'Automatic follows the phone or computer. Light is easier to read in the sun.',
    'settings.speed': 'Speed and distance',
    'settings.speedHelp': 'For GPS speed and rides.',
    'settings.temperature': 'Temperature',
    'settings.temperatureHelp':
        'For live data, graphs and limits. Settings files always stay in °C.',
    'settings.title': 'App Settings',

    // Services
    'service.wakeLock.released': 'Letting Screen Turn Off',
    'service.wakeLock.obtained': 'Keeping Screen On',

    // Update
    'updatePwa.message': 'Update Available!',
    'updatePwa.reload': 'Reload Now',
    'updatePwa.skip': 'Next Launch',
    'updatePwa.waiting.edits':
        'The update waits until there are no changed settings left.',
    'updatePwa.waiting.recording':
        'The update waits until the recording has ended.',
    'updatePwa.waiting.writing':
        'The update waits until the settings are written.',

    // Welcome page
    'welcome.accept': 'I Agree To These Terms',
    'welcome.acceptUnsupported': 'I Agree, Continue Without Connecting',
    'welcome.moreHtml': html`
        <p>
            Revvia is not sponsored nor endorsed by Votol. Bug reports and
            suggestions are welcome on
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> or
            to <a href="mailto:fidian@rumkin.com">the author</a>.
        </p>
    `,
    'welcome.summary':
        'Shows live data of the Votol motor controller in your electric vehicle, and shows and changes its settings. Nothing is written to the controller unless you ask for it and confirm it. Wrong settings can make a vehicle dangerous or damage it.',
    'welcome.terms': 'Terms of use',
    // Above the terms in other languages
    'welcome.termsEnglish': 'The terms are only available in English for now.',
    'welcome.termsOriginal': 'This is the English text, which applies.',
    'welcome.termsShowEnglish': 'Show the English Terms',
    'welcome.termsShowTranslation': 'Show the Translation',
    'welcome.termsTranslated':
        'This is a translation made with machine help. If it differs from the English text, the English text applies.',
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
                <b>SETTINGS:</b> This software can change the settings of a
                motor controller. Wrong settings or a failed write can make a
                vehicle dangerous, damage it, or make the controller unusable,
                and the user is responsible for checking the settings and
                testing the vehicle safely before using it. The author and
                contributors try to avoid mistakes, but take no responsibility
                for any damage done by this software.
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
        'This browser has no USB and no Bluetooth for web pages, so it can not connect to a controller. iPhones and iPads never have it. Use Chrome on Android, or Chrome or Edge on a computer. You can still open a settings file here.',
};
