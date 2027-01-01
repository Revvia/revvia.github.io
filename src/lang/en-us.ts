import { html } from 'fudgel';
import { enUSAdapter } from './en-us-adapter';
import { enUSCapture } from './en-us-capture';
import { enUSController } from './en-us-controller';
import { enUSFirmware } from './en-us-firmware';
import { enUSRemote } from './en-us-remote';
import { enUSRide } from './en-us-ride';
import { enUSUnlock } from './en-us-unlock';
import type { LanguageData } from '../i18n/languages';

export const enUS: LanguageData = {
    ...enUSAdapter,
    ...enUSCapture,
    ...enUSController,
    ...enUSFirmware,
    ...enUSRemote,
    ...enUSRide,
    ...enUSUnlock,

    // About page
    'about.build': 'Built {date} with Node.js {node} ({system})',
    'about.changes': 'Changes in this version',
    'about.copied': 'Version copied',
    'about.copy': 'Copy Version',
    'about.html': html`
        <p>
            Free, open-source app for Votol motor controllers. Works offline
            once loaded. Wrong settings can make a vehicle dangerous or damage
            it.
        </p>
        <p>
            Suggestions and bug reports:
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> or
            <a href="mailto:fidian@rumkin.com">email to the author</a>.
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
    'connect.bluetoothUnsupported': 'This browser has no Bluetooth.',
    'connect.cable': 'USB Adapter',
    'connect.cableUnsupported': 'This browser can not use USB adapters.',
    'connect.choose': 'Choose your adapter in the list.',
    'connect.iphone':
        'An extra app can add Bluetooth to an iPhone or iPad. It could read and change what Revvia sends.',
    'connect.otherCable': 'Try the Other USB Method',
    'connect.show': 'Show Settings and Live Data',
    'connect.title': 'Connection',

    // Install
    'installPwa.action': 'Install',
    'installPwa.message': 'Install to Home Screen',

    // Choosing a language. The languages have their own names.
    'language.auto': 'Same as the browser ({name})',
    'language.failed':
        'This language could not be loaded. Check the internet connection and try again.',
    'language.helpHtml': html`
        <p>
            All languages except English are translated by a machine, and not
            checked by a native speaker. If in doubt, compare with the English
            text. Please report mistakes on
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
    'settings.afterWriting': 'After writing settings',
    'settings.afterWriting.ask': 'Let me decide',
    'settings.afterWriting.restart': 'Restart and check',
    'settings.afterWritingHelp':
        'A restart shows if the controller kept the settings. After some writes, you always have to turn the vehicle off and on yourself.',

    // Settings
    'settings.colors': 'Colors',
    'settings.colors.dark': 'Dark',
    'settings.colors.light': 'Light',
    'settings.colors.system': 'Automatic',
    'settings.restartProof': 'Require proof of a restart',
    'settings.restartProofHelp':
        'Some controllers never show that they have restarted. When this is off, matching settings are enough, also if the controller may not have stored them.',
    'settings.speed': 'Speed and distance',
    'settings.temperature': 'Temperature',
    'settings.temperatureHelp': 'Settings files always use °C.',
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
    'updatePwa.waiting.firmware':
        'The update waits until the firmware is uploaded.',
    'updatePwa.waiting.installing':
        'The update waits until the firmware is installed.',
    'updatePwa.waiting.recording':
        'The update waits until the recording has ended.',
    'updatePwa.waiting.writing':
        'The update waits until the settings are written.',

    // Welcome page
    'welcome.accept': 'I Agree To These Terms',
    'welcome.acceptUnsupported': 'I Agree, Continue Without Connecting',
    'welcome.moreHtml': html`
        <p>Revvia is not sponsored nor endorsed by Votol.</p>
    `,
    'welcome.summary':
        'Live data and settings of Votol motor controllers. Nothing is written to the controller unless you confirm it. Wrong settings can make a vehicle dangerous or damage it.',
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
                <b>FIRMWARE:</b> This software can replace the firmware of a
                motor controller with a file that the user chooses. A wrong file
                or an interrupted upload can make a vehicle dangerous or make
                the controller unusable, and the user is responsible for
                choosing the right file and testing the vehicle safely before
                using it.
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
        'This browser can not connect to a controller. Use Chrome or Edge on a computer, or Chrome on Android. You can still open a settings file here.',
};
