import { html } from 'fudgel';
import type { TranslatedTerms } from '../../i18n/terms';

// See "The terms of use" in ../README.md before changing anything here.
export const terms: TranslatedTerms = {
    english: '9d45b7ecc25dd9ec',
    html: html`
        <p>
            Durch die Nutzung dieser Software stimmt die natürliche oder
            juristische Person („der Nutzer“) den folgenden Bedingungen zu:
        </p>
        <ul>
            <li>
                <b>RISIKO:</b> Diese Software wird „wie besehen“ bereitgestellt,
                ohne Gewährleistung jeglicher Art. Der Autor und die
                Mitwirkenden haften nicht für irgendwelche Schäden oder
                Verluste. Die Nutzung der Software erfolgt auf eigenes Risiko
                des Nutzers.
            </li>
            <li>
                <b>EINSTELLUNGEN:</b> Diese Software kann die Einstellungen
                eines Motorcontrollers ändern. Falsche Einstellungen oder ein
                fehlgeschlagener Schreibvorgang können ein Fahrzeug gefährlich
                machen, es beschädigen oder den Controller unbrauchbar machen,
                und der Nutzer ist dafür verantwortlich, die Einstellungen zu
                prüfen und das Fahrzeug sicher zu testen, bevor er es benutzt.
                Der Autor und die Mitwirkenden versuchen, Fehler zu vermeiden,
                übernehmen aber keine Verantwortung für irgendwelche Schäden,
                die durch diese Software verursacht werden.
            </li>
            <li>
                <b>FIRMWARE:</b> Diese Software kann die Firmware eines
                Motorcontrollers durch eine Datei ersetzen, die der Nutzer
                auswählt. Eine falsche Datei oder ein unterbrochenes Aufspielen
                kann ein Fahrzeug gefährlich machen oder den Controller
                unbrauchbar machen, und der Nutzer ist dafür verantwortlich, die
                richtige Datei auszuwählen und das Fahrzeug sicher zu testen,
                bevor er es benutzt.
            </li>
            <li>
                <b>RECHTMÄSSIGKEIT:</b> Diese Software darf nur für rechtmäßige
                und ethische Zwecke genutzt werden. Sie darf in keiner
                Rechtsordnung genutzt werden, in der eine solche Nutzung
                rechtswidrig ist oder dem Autor oder den Mitwirkenden Pflichten
                auferlegt.
            </li>
            <li>
                <b>GELTUNGSBEREICH:</b> Bei Nutzung im Namen einer Organisation,
                eines Unternehmens oder einer anderen juristischen Person
                versichert der Nutzer, dass er befugt ist, diese juristische
                Person an diese Bedingungen zu binden, die dann sowohl für den
                einzelnen Nutzer als auch für die juristische Person gelten.
            </li>
        </ul>
        <p>
            Bitte erwägen Sie auch, jemand anderem unaufgefordert etwas Gutes zu
            tun, ohne eine Gegenleistung zu erwarten. Gemeinsam können wir die
            Welt zu einem freundlicheren Ort machen.
        </p>
    `,
    version: 3,
};
