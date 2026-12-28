import { html } from 'fudgel';
import { enUSCapture } from './en-us-capture';
import { enUSController } from './en-us-controller';
import { enUSRide } from './en-us-ride';
import type { LanguageData } from '../i18n/languages';

export const enUS: LanguageData = {
    ...enUSCapture,
    ...enUSController,
    ...enUSRide,

    // About page
    'about.build': 'Built {date} with Node.js {node} ({system})',
    'about.changes': 'Changes in this version',
    'about.copied': 'Version copied',
    'about.copy': 'Copy Version',
    'about.html': html`
        <p>
            Revvia is a free, open-source app that shows and changes the
            settings of Votol motor controllers, and shows their live data.
            These are in motorcycles, scooters, go-karts and other electric
            vehicles, such as the Sondors Metacycle. Changes stay on the screen
            until you save them as a file or write them to the controller. Wrong
            settings can make a vehicle dangerous or damage it. It can be used
            with or without installing it. Once loaded, it works offline as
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
    'connect.general':
        'Connect an adapter to the controller, turn the vehicle on, and choose. A USB cable is for the CAN bus or the serial connector, depending on the cable. A phone with USB-C needs a USB-C to USB-A (OTG) adapter for the cable. The Bluetooth adapter is only for vehicles where you can reach the serial connector of the controller.',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.iphoneHtml': html`
        <p>
            On an iPhone or iPad, one of these apps can add Bluetooth. Only
            Bluetooth adapters work there, not the USB cable. Nobody has tried
            Revvia with these apps yet. Please report on
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            how it went.
        </p>
        <ul>
            <li>
                <a href="https://apps.apple.com/us/app/id1492822055">Bluefy</a>,
                a separate browser, free in the App Store: Its privacy policy
                lets it collect device IDs, usage data and the domain names of
                websites. As a separate browser, it only sees what you open in
                it.
            </li>
            <li>
                <a href="https://apps.apple.com/us/app/id6761301368">beacio</a>,
                an extension for Safari, free in the App Store: It tells its
                maker which websites use Bluetooth, with your IP address and an
                ID, and you can not turn that off. Allow it only for Revvia, not
                for every website.
            </li>
        </ul>
        <p>
            Both are from other companies. They could read what Revvia stores
            and change what it sends. Settings and rides that are stored in one
            browser are not in the other. Try reading the settings before you
            write any.
        </p>
    `,
    'connect.metacycle':
        'Sondors Metacycle: use the blue USB cable with a band of black tape (CAN). Its blue plug goes into your phone or computer. Its wires need a second USB plug for the port in the storage compartment, see below. The usual Bluetooth adapter does not work on that port.',
    'connect.otherCable': 'Try the Other USB Method',
    'connect.otherCableHelp':
        'The browser has two ways to use USB cables. Which one works depends on the cable and the device.',
    'connect.show': 'Show Settings and Live Data',
    'connect.title': 'Connection',
    'connect.wiring': 'How do I connect the adapter?',
    'connect.wiringBluetooth': 'Why the usual Bluetooth adapter does not work',
    'connect.wiringGuides':
        'Both pages are on the website Metacyclopedia. The USB port has CAN bus, and the usual Bluetooth adapter only has a serial connection.',
    'connect.wiringCable': 'How to wire the blue USB cable',
    'connect.wiringHelp':
        'A cable or adapter fits either the CAN bus or the serial connector of the controller, not both. Where those are depends on the vehicle, so look at its wiring diagram. Sometimes the plug fits, and sometimes you need to make a cable.',
    'connect.wiringMetacycle':
        'The USB port is in the storage compartment, where you can charge a phone. The blue plug of the cable with a band of black tape does not go in there. It goes into your phone or computer. The port needs a second plug, from a USB data cable with a USB-A plug: cut off its other end, and connect only its two data wires to the blue cable as in the guide below. Keep the red and black wires apart and insulated. This second plug only goes into the USB port of the Metacycle, never into a computer, phone or charger.',
    'connect.wiringPort':
        'It can not work when only two wires go to the USB port of your Metacycle, because those are for power. Four wires are needed.',
    'connect.wiringSafety':
        'Turn the vehicle off first, and make cables while they are not plugged into anything. Other wires and plugs of the vehicle have a dangerous voltage: 48 to 96 V, more with a full battery, and also when it is off. Do not touch or unplug them.',
    'connect.wiringTitle': 'Sondors Metacycle',
    'connect.which': 'Which adapter do I have?',
    'adapter.bluetooth': 'Bluetooth adapter',
    'adapter.bluetoothAlt': 'Small box with a plug',
    'adapter.bluetoothHtml': html`
        <p>The case is black or white. Use "Bluetooth Adapter".</p>
        <p>
            It connects to the serial connector of the controller and has no CAN
            bus. So it does not work on the USB port of a Sondors Metacycle.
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

    // Choosing a language. The languages have their own names.
    'language.auto': 'Same as the browser ({name})',
    'language.failed':
        'This language could not be loaded. Check the internet connection and try again.',
    'language.helpHtml': html`
        <p>
            All languages except English were translated with machine help, and
            no native speaker has checked them yet. If in doubt, compare with
            the English text. Please report mistakes on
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
    'settings.afterWriting': 'After writing settings',
    'settings.afterWriting.ask': 'Let me decide',
    'settings.afterWriting.restart': 'Restart and check',
    'settings.afterWritingHelp':
        'Revvia can restart the controller after a write and check if it kept the settings, or ask you what to do. After some writes, you always have to turn the vehicle off and on yourself.',
    'settings.colors': 'Colors',
    'settings.colors.dark': 'Dark',
    'settings.colors.light': 'Light',
    'settings.colors.system': 'Automatic',
    'settings.colorsHelp':
        'Automatic follows the phone or computer. Light is easier to read in the sun.',
    'settings.restartProof': 'Require proof of a restart',
    'settings.restartProofHelp':
        'After a restart, Revvia looks for signs that it really happened. Some controllers never give them. When this is off, the settings are compared at once, and Revvia only says if they match.',
    'settings.speed': 'Speed and distance',
    'settings.speedHelp':
        'For GPS speed and rides, with km, m and kg, or miles, feet and pounds.',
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
    'updatePwa.waiting.edits':
        'The update waits until there are no changed settings left.',
    'updatePwa.waiting.recording':
        'The update waits until the recording has ended.',
    'updatePwa.waiting.writing':
        'The update waits until the settings are written to the controller.',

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
        'Shows and changes the settings of the Votol motor controller in your electric vehicle, such as a motorcycle, scooter or go-kart. It also shows live data. You can save settings as a file, or write them to the controller. It never writes anything unless you ask for it and confirm it. Wrong settings can make a vehicle dangerous or damage it.',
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
        'This browser has no USB and no Bluetooth for web pages, so it can not connect to a controller. You can still open a settings file and read what the settings do. To connect, use Chrome on Android, or Chrome or Edge on a computer.',
};
