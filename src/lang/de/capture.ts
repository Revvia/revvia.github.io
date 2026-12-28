import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The German texts of en-us-capture.ts, in the same order
export const deCapture: LanguageData = {
    'capture.title': 'Mitschnitt',
    'capture.intro':
        'Zeichnet die Nachrichten auf dem CAN-Bus des Fahrzeugs in einer Datei auf, um herauszufinden, was sie bedeuten. Das braucht einen zweiten Adapter, der mithört. Der Controller kann gleichzeitig mit seinem eigenen Kabel verbunden sein, muss es aber nicht.',
    'capture.notReport':
        'Bei Problemen mit Revvia benutzen Sie stattdessen den Problembericht auf dem Tab „Datei“ der Controller-Seite.',

    // Choices
    'capture.adapter': 'Adapter',
    'capture.source.bluetooth': 'Bluetooth-CAN-Adapter',
    'capture.source.usb': 'USB-CAN-Adapter mit candleLight',
    'capture.source.usbSerial': 'USB-CAN-Adapter als serielle Schnittstelle',
    'capture.sourceHelp.bluetooth':
        'Der selbst gebaute Adapter mit der Software „Revvia Adapter“, mit dem Namen „BLE Adapter“. Halten Sie beim ersten Mal seine große Taste 3 Sekunden lang gedrückt, bis er cyan blinkt. Starten Sie dann innerhalb von 60 Sekunden und erlauben Sie das Koppeln. Der übliche Bluetooth-Adapter für den seriellen Anschluss funktioniert hier nicht.',
    'capture.sourceHelp.usb':
        'Ein Adapter mit der Software candleLight (gs_usb), an einem Computer. Wenn Ihrer nicht in der Liste ist, die der Browser zeigt, schließen Sie die Liste und wählen Sie den, der eine serielle Schnittstelle ist. Das blaue USB-Kabel für den Controller funktioniert hier nicht.',
    'capture.sourceHelp.usbSerial':
        'Ein CANable 2, der als serielle Schnittstelle erscheint, an einem Computer. Die Software, mit der er oft verkauft wird, hört nicht nur mit. Sie bestätigt die Nachrichten anderer. Wenn Ihrer sie hat, fragt Revvia Sie, bevor es startet. Mit der Software CANable 2.5 hört er nur mit. Siehe „Software für einen CANable 2“ unten. Wenn Ihrer nicht in der Liste ist, die der Browser zeigt, schließen Sie die Liste und wählen Sie den mit candleLight. Das blaue USB-Kabel für den Controller funktioniert hier nicht.',
    'capture.unsupported.bluetooth':
        'Dieser Browser hat kein Bluetooth. Benutzen Sie Chrome unter Android oder Chrome oder Edge auf einem Computer.',
    'capture.unsupported.usb':
        'Dieser Browser kann keine USB-Geräte benutzen. Benutzen Sie Chrome oder Edge auf einem Computer.',
    'capture.unsupported.usbSerial':
        'Dieser Browser kann keine seriellen Schnittstellen benutzen. Benutzen Sie Chrome oder Edge auf einem Computer.',
    'capture.bitRate': 'Geschwindigkeit des CAN-Busses',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp':
        'Beginnen Sie mit 250. Zum Beispiel berichten Besitzer der Sondors Metacycle von 250.',
    'capture.safety': 'Bevor Sie ihn anschließen',
    'capture.safetyHtml': html`
        <ul>
            <li>
                Schließen Sie den Adapter nur an, während das Fahrzeug geparkt
                ist. Stecken Sie ihn nie während der Fahrt ein, und setzen Sie
                ihn nie während der Fahrt zurück.
            </li>
            <li>
                Schalten Sie den Abschlusswiderstand des Adapters aus (120 Ohm,
                oft ein kleiner Schalter oder Jumper). Das Fahrzeug hat seinen
                eigenen.
            </li>
            <li>
                Revvia sendet mit dem Adapter nie Nachrichten auf dem CAN-Bus.
                Der Adapter hört nur mit, mit einer Ausnahme: Ein CANable 2 mit
                der Software, mit der er oft verkauft wird, bestätigt auch die
                Nachrichten anderer. Revvia bemerkt das und fragt Sie zuerst.
                Der Bluetooth-Adapter bestätigt, dass er nur mithört, sonst
                startet Revvia nicht. Jeder andere USB-Adapter, der eine
                serielle Schnittstelle ist, muss das ebenfalls angeben, aber
                Revvia kann seine Hardware nicht prüfen. Einem mit candleLight
                wird immer befohlen, nur mitzuhören, aber er kann nicht
                bestätigen, dass er es tut.
            </li>
        </ul>
    `,

    // Recording
    'capture.start': 'Aufzeichnung starten',
    'capture.stop': 'Aufzeichnung stoppen',
    'capture.connecting': 'Verbindung zum Adapter wird hergestellt',
    'capture.connectingHelp':
        'Wenn der Browser eine Liste zeigt, wählen Sie darin Ihren Adapter. Wenn das Telefon fragt, ob gekoppelt werden soll, erlauben Sie es.',
    'capture.question': 'Dieser Adapter hört nicht nur mit',
    'capture.questionHtml': html`
        <p>
            Die Software dieses Adapters ignoriert den Befehl, nur mitzuhören.
            Sie bestätigt die Nachrichten auf dem CAN-Bus, wie jedes andere
            Gerät dort. Sie sendet keine eigenen Nachrichten, und Revvia sendet
            mit ihr keine.
        </p>
        <p>
            Bei einer falschen Geschwindigkeit stört der Adapter den CAN-Bus des
            Fahrzeugs. Dann können Teile des Fahrzeugs Fehler melden oder nicht
            mehr funktionieren, bis das Fahrzeug aus- und wieder eingeschaltet
            wird. Seine Uhr ist nicht sehr genau, daher kann er auch bei der
            richtigen Geschwindigkeit Nachrichten stören. Mit einem schlechten
            Adapter kann das immer wieder passieren.
        </p>
        <p>
            Wenn das Fahrzeug einen Fehler anzeigt, stoppen Sie die
            Aufzeichnung, ziehen Sie den Adapter vom Computer ab, und schalten
            Sie das Fahrzeug aus und wieder ein. Ziehen Sie den Adapter auch ab,
            wenn diese Seite abstürzt oder neu geladen wird, oder wenn der
            Adapter nicht mehr antwortet. Er kann ohne Revvia auf dem CAN-Bus
            aktiv bleiben.
        </p>
        <p>
            Der Adapter ist noch nicht auf dem CAN-Bus aktiv. Wenn Sie nicht
            sicher sind, brechen Sie ab. Mit anderer Software hört er nur mit.
            Das ist freiwillig, siehe „Software für einen CANable 2“ auf dieser
            Seite.
        </p>
    `,
    'capture.questionParked':
        'Das Fahrzeug ist geparkt und bleibt während der Aufzeichnung geparkt.',
    'capture.questionSpeed':
        '{count} kbit/s ist die richtige Geschwindigkeit für den CAN-Bus dieses Fahrzeugs.',
    'capture.questionAgree': 'Mit diesem Adapter aufzeichnen',
    'capture.stopping':
        'Die letzten Frames werden vom Adapter geholt und gespeichert. Das kann einige Sekunden dauern.',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'CAN-Aufzeichnung',
    'capture.bar.stopping': 'Letzte Frames werden geholt',
    'capture.bar.disconnected': 'Adapter getrennt',
    'capture.bar.errors': 'Nur Fehler, falsche Geschwindigkeit?',
    'capture.bar.quiet': 'Nichts empfangen',
    'capture.bar.wrongSpeed':
        'Nichts empfangen. Stoppen, wenn das Fahrzeug an ist',
    'capture.bar.space': 'Wenig Platz übrig',
    'capture.bar.lost': 'Frames fehlen',
    'capture.bar.maybe': 'Vielleicht fehlen Frames',
    'capture.bar.ended': 'Die Aufzeichnung endete wegen eines Problems.',
    'capture.bar.notStarted': 'Die Aufzeichnung hat nicht begonnen.',
    'capture.bar.cutOff': 'Eine Aufzeichnung wurde abgebrochen.',
    'capture.bar.cutOffUsb':
        'Eine Aufzeichnung wurde abgebrochen. Ziehen Sie den USB-CAN-Adapter ab',
    'capture.bar.show': 'Anzeigen',
    // For screen readers
    'capture.announce.stored': 'Aufzeichnung gespeichert',
    'capture.announce.empty':
        'Es wurde nichts empfangen. Die Aufzeichnung ist leer.',
    'capture.announce.short': 'Die Aufzeichnung endete wegen eines Problems.',
    'capture.time': 'Zeit',
    'capture.frames': 'Frames',
    'capture.rate': 'Pro Sekunde',
    'capture.missing': 'Fehlend',
    'capture.missingUnknown': '{count}, vielleicht mehr',
    'capture.neverReceived':
        'Es wird nichts empfangen. Ist das Fahrzeug an? Sind CAN H und CAN L verbunden und nicht vertauscht? Wenn das stimmt, versuchen Sie eine andere Geschwindigkeit.',
    'capture.neverReceivedSpeed':
        'Es wird nichts empfangen. Das ist normal, solange das Fahrzeug noch aus ist. Wenn es an ist und immer noch nichts ankommt, stoppen Sie jetzt und ziehen Sie den Adapter vom Computer ab. Die Geschwindigkeit ist wahrscheinlich falsch, und dann stört dieser Adapter den CAN-Bus. Er kann das nicht melden. Versuchen Sie mit ihm keine anderen Geschwindigkeiten. Prüfen Sie vor einer weiteren Aufzeichnung, dass CAN H und CAN L verbunden und nicht vertauscht sind.',
    'capture.nothingNow':
        'Im Moment wird nichts empfangen. Ist das Fahrzeug noch an? Wenn ja, stoppen Sie, stecken Sie den Adapter neu ein, während das Fahrzeug geparkt ist, und starten Sie eine neue Aufzeichnung.',
    'capture.busErrors':
        'Es werden nur Fehler empfangen. Die Geschwindigkeit ist wahrscheinlich falsch. Stoppen Sie und versuchen Sie eine andere.',
    'capture.interrupted':
        'Der Adapter ist getrennt. Es wird versucht, ihn wieder zu verbinden. Gehen Sie näher heran und prüfen Sie, ob der Adapter Strom hat.',
    'capture.lowSpace':
        'Auf diesem Gerät ist wenig Platz übrig. Die Aufzeichnung endet, wenn es voll ist.',
    'capture.warning.lost':
        'In dieser Aufzeichnung fehlen Frames, weil der Adapter oder die Verbindung zu langsam war.',
    'capture.warning.lostUnknown':
        'In dieser Aufzeichnung fehlen Frames, und niemand weiß, wie viele.',
    'capture.warning.damaged':
        'Einige Nachrichten des Adapters konnten nicht gelesen werden, daher können Frames fehlen.',
    'capture.warning.interrupted':
        'Die Verbindung zum Adapter war eine Zeit lang unterbrochen, daher können Frames fehlen.',
    'capture.warning.background':
        'Diese Seite war eine Zeit lang im Hintergrund, daher können Frames fehlen. Lassen Sie sie während der Aufzeichnung offen.',

    // Marks
    'capture.mark': 'Markieren',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Markierungen',
    'capture.marksHelp':
        'Drücken Sie „Markieren“ in dem Moment, in dem etwas passiert, zum Beispiel wenn Sie die Bremse betätigen. Sie können später aufschreiben, was es war.',
    'capture.markSet': 'Markierung {mark} um {time}',
    'capture.markTitle': 'Markierung {mark}',
    'capture.markTime': '{time} ({passed} nach dem Start)',
    'capture.markNote': 'Notiz zu Markierung {mark}',
    'capture.noMarks': 'Es gibt noch keine Markierungen.',
    'capture.notePlaceholder': 'Was ist passiert?',
    'capture.undo': 'Rückgängig',
    'capture.undoMark': 'Markierung {mark} rückgängig machen',
    'capture.undone': 'Rückgängig gemacht',
    'capture.restore': 'Wiederherstellen',
    'capture.restoreMark': 'Markierung {mark} wiederherstellen',

    // Guided steps
    'capture.steps': 'Geführte Schritte',
    'capture.stepsHelp':
        'Diese sind freiwillig. Jeder setzt eine Markierung an seinem Anfang und an seinem Ende.',
    'capture.step.quiet': 'Ruhige Minute',
    'capture.stepHelp.quiet':
        'Nur der Adapter ist angeschlossen, und nicht das Kabel des Controllers. Das Fahrzeug ist an und geparkt. Berühren Sie eine Minute lang nichts. Das zeigt, was gesendet wird, ohne dass danach gefragt wird.',
    'capture.step.actions': 'Bremse, Modus und Akku',
    'capture.stepHelp.actions':
        'Tun Sie eines nach dem anderen, drücken Sie in diesem Moment die passende Schaltfläche und warten Sie dazwischen einige Sekunden. Halten Sie den Bremshebel eine Weile. Schreiben Sie beim Akku den Stand auf dem Display des Fahrzeugs in die Notiz.',
    'capture.quickMark.brake': 'Bremse',
    'capture.quickMark.mode': 'Modus gewechselt',
    'capture.quickMark.battery': 'Akkustand',
    'capture.step.settings': 'Einstellungen lesen',
    'capture.stepHelp.settings':
        'Braucht den Controller mit seinem eigenen Kabel. Liest die Einstellungen noch einmal und endet, wenn das fertig ist.',
    'capture.step.live': 'Livedaten',
    'capture.stepHelp.live':
        'Braucht den Controller mit seinem eigenen Kabel. Fragt eine Minute lang Livedaten ab, damit die bekannten Werte mit den CAN-Nachrichten verglichen werden können.',
    'capture.step.program': 'Ein anderes Programm',
    'capture.stepHelp.program':
        'Für etwas, das ein Programm auf einem Computer tut, zum Beispiel Firmware aufspielen. Starten Sie diesen Schritt, kurz bevor es beginnt, und beenden Sie ihn, wenn es fertig ist.',
    'capture.stepStartButton': 'Starten',
    'capture.stepEndButton': 'Beenden',
    'capture.stepRunning': 'Läuft',
    'capture.stepLeft': 'Verbleibende Sekunden: {count}',
    'capture.stepConnect': 'Controller verbinden',
    'capture.stepDisconnect': 'Controller trennen',
    'capture.notQuiet':
        'Der Controller ist verbunden, daher ist das nicht ruhig. Trennen Sie ihn zuerst.',

    // The recording that just ended
    'capture.result.stored':
        'Aufzeichnung gespeichert: {duration}, {frames} Frames',
    'capture.result.stored#frames.one':
        'Aufzeichnung gespeichert: {duration}, {frames} Frame',
    'capture.result.short':
        'Die Aufzeichnung endete zu früh. Gespeichert: {duration}, {frames} Frames',
    'capture.result.short#frames.one':
        'Die Aufzeichnung endete zu früh. Gespeichert: {duration}, {frames} Frame',
    'capture.result.empty':
        'Es wurde nichts empfangen, daher ist diese Aufzeichnung leer.',
    'capture.emptyHelp':
        'Prüfen Sie, dass das Fahrzeug an ist und die Leitungen verbunden sind, oder versuchen Sie eine andere Geschwindigkeit.',
    'capture.emptyHelpSpeed':
        'Ziehen Sie den Adapter vom Computer ab. Prüfen Sie dann, dass das Fahrzeug an ist und die Leitungen verbunden sind. Versuchen Sie mit diesem Adapter keine anderen Geschwindigkeiten, denn bei einer falschen stört er den CAN-Bus. Wenn jetzt etwas im Fahrzeug nicht funktioniert, schalten Sie das Fahrzeug aus und wieder ein.',
    'capture.notesFirst':
        'Schreiben Sie unten auf, was bei jeder Markierung passiert ist, und speichern Sie dann die Datei.',
    'capture.share':
        'Aufzeichnungen bleiben auf diesem Gerät. Revvia lädt sie nicht hoch. Um zu helfen, speichern Sie die Datei und senden Sie sie an den Autor (siehe „Info“).',
    'capture.another': 'Neue Aufzeichnung',

    // Stored recordings
    'capture.recordings': 'Aufzeichnungen auf diesem Gerät',
    'capture.noRecordings': 'Es gibt noch keine Aufzeichnungen.',
    'capture.recordingFrom': '{date}, {time}',
    'capture.recordingDetails': '{duration}, {frames} Frames, {size}',
    'capture.recordingDetails#frames.one': '{duration}, {frames} Frame, {size}',
    'capture.megabytes': '{count} MB',
    'capture.space':
        'Aufzeichnungen belegen {used}. Es ist noch Platz für etwa {left}.',
    'capture.spaceUnknown': 'Aufzeichnungen belegen {used}.',
    'capture.inOtherTab': 'Wird in einem anderen Tab aufgezeichnet',
    'capture.cutOff': 'Das Ende fehlt.',
    'capture.unfinished':
        'Die Aufzeichnung vom {date}, {time} wurde abgebrochen, zum Beispiel weil die Seite geschlossen wurde. Alles bis {end} ist gespeichert.',
    'capture.unfinishedUsb':
        'Wenn der USB-CAN-Adapter noch eingesteckt ist, ziehen Sie ihn jetzt vom Computer ab. Er ist möglicherweise ohne Revvia auf dem CAN-Bus aktiv geblieben.',
    'capture.keep': 'Behalten',
    'capture.save': 'Datei speichern',
    'capture.saving': 'Datei wird vorbereitet: {percent} %',
    'capture.saveFailed': 'Die Datei konnte nicht vorbereitet werden.',
    'capture.saveIncomplete':
        'Die Datei wurde gespeichert, aber der Browser konnte nicht alle Frames dieser Aufzeichnung lesen. In der Datei steht, wie viele fehlen.',
    'capture.showMarks': 'Markierungen und Notizen',
    'capture.delete': 'Löschen',
    'capture.deleteQuestion':
        'Diese Aufzeichnung von diesem Gerät löschen? Das kann nicht rückgängig gemacht werden. Dateien, die Sie gespeichert haben, bleiben.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} Frames',
    'capture.deleteDetails#frames.one':
        '{date}, {time}, {duration}, {frames} Frame',
    'capture.notExported': 'Sie haben sie nicht als Datei gespeichert.',
    'capture.changedSinceExport':
        'Sie haben sie seit der letzten Änderung nicht als Datei gespeichert.',
    'capture.private':
        'Bevor Sie eine Datei weitergeben: Sie enthält alles, was das Fahrzeug auf dem CAN-Bus gesendet hat, und Ihre Notizen. Wenn der Controller verbunden war, enthält sie auch seine Einstellungen. Wenn das Aufspielen einer Firmware aufgezeichnet wurde, kann die Datei die Firmware enthalten.',

    // Help
    'capture.how': 'Wie schließe ich die Adapter an?',
    'capture.howHtml': html`
        <p>
            Der Adapter zum Mithören wird an CAN H und CAN L des Fahrzeugs
            angeschlossen. Um aufzuzeichnen, was Revvia oder ein anderes
            Programm tut, wird das blaue USB-Kabel für den Controller
            gleichzeitig an dieselben zwei Leitungen angeschlossen.
        </p>
        <p>
            Zum Beispiel hat die USB-Buchse im Staufach einer Sondors Metacycle
            diese Leitungen. Beide Adapter brauchen dort einen Verteiler, der
            alle vier Kontakte verbindet, und keinen USB-Hub.
        </p>
        <p>
            Lassen Sie diese Seite während der Aufzeichnung offen und im
            Vordergrund. Sie können währenddessen die anderen Seiten von Revvia
            benutzen.
        </p>
    `,
    'capture.canable': 'Software für einen CANable 2',
    'capture.canableHtml': html`
        <p>
            Viele CANable-2-Adapter werden mit einer Software verkauft, die den
            Befehl ignoriert, nur mitzuhören. Sie bestätigt jede Nachricht auf
            dem CAN-Bus. Wenn die Geschwindigkeit falsch ist, stört sie den Bus
            auch. Das ist die Software, deren Name in <code>lsusb</code> mit
            <code>normaldotcom/canable2.git</code> endet. Revvia bemerkt sie und
            fragt Sie jedes Mal, bevor es startet.
        </p>
        <p>
            Jeder CANable 2 kann auf dem CAN-Bus aktiv bleiben, wenn diese Seite
            abstürzt oder neu geladen wird, oder wenn der Adapter nicht mehr
            antwortet. Ziehen Sie ihn dann vom Computer ab.
        </p>
        <p>
            Mit anderer Software hört der Adapter nur mit. Das ist freiwillig,
            aber sicherer für das Fahrzeug. Zum Beispiel funktioniert Revvia mit
            <a
                href="https://github.com/Elmue/CANable-2.5-firmware-Slcan-and-Candlelight"
                >CANable 2.5</a
            >, die selbst angibt, dass sie nur mithört. Sie ist nicht vom Autor
            von Revvia. In ihrer Anleitung steht, welche Datei zu Ihrem Adapter
            passt und wie man sie installiert. Nehmen Sie eine Datei, die mit
            „Slcan2.5“ beginnt, um den Adapter als serielle Schnittstelle zu
            benutzen. Die, die mit „Candlelight2.5“ beginnen, sind für die
            andere Auswahl.
        </p>
        <p>
            Tun Sie das, während der Adapter nicht mit dem Fahrzeug verbunden
            ist. Schalten Sie den Abschlusswiderstand wieder aus, wenn Sie einen
            Schalter oder Jumper geändert haben.
        </p>
    `,
    'capture.linux': 'USB-CAN-Adapter unter Linux',
    'capture.linuxHtml': html`
        <h3>Als serielle Schnittstelle</h3>
        <p>
            Sie brauchen die Berechtigung, serielle Schnittstellen zu benutzen.
            Auf den meisten Systemen hat sie die Gruppe <code>dialout</code>.
            Tun Sie das nur einmal, und melden Sie sich dann ab und wieder an:
        </p>
        <p><code>sudo usermod -aG dialout $USER</code></p>
        <p>
            Sonst ist nichts nötig. Benutzen Sie nicht gleichzeitig
            <code>slcand</code>. Wenn der Adapter direkt nach dem Einstecken
            nicht geöffnet werden kann, warten Sie eine Minute und versuchen Sie
            es noch einmal. Der Dienst ModemManager sucht nach Modems und
            benutzt ihn möglicherweise gerade.
        </p>
        <h3>Mit candleLight</h3>
        <p>
            Linux hat für diese Adapter einen eigenen Treiber mit dem Namen
            gs_usb. Solange er den Adapter benutzt, kann der Browser es nicht.
            Der Browser braucht außerdem die Berechtigung, ihn zu öffnen.
        </p>
        <ol>
            <li>
                Nur einmal: Schreiben Sie diese Zeile in die Datei
                <code>/etc/udev/rules.d/70-candle-usb.rules</code>. Wenn Ihr
                Adapter andere Nummern hat (siehe <code>lsusb</code>), ändern
                Sie sie.
                <p>
                    <code
                        >SUBSYSTEMS=="usb", ATTRS{idVendor}=="1d50",
                        ATTRS{idProduct}=="606f", MODE="660",
                        TAG+="uaccess"</code
                    >
                </p>
                Führen Sie dann <code>sudo udevadm control --reload</code> aus.
            </li>
            <li>Stecken Sie den Adapter ein.</li>
            <li>
                Nehmen Sie ihn danach jedes Mal dem Treiber weg:
                <p><code>sudo modprobe -r gs_usb</code></p>
            </li>
        </ol>
        <p>
            Ohne Revvia können der Treiber und <code>candump</code> aus
            can-utils ebenfalls aufzeichnen, aber ohne Markierungen:
        </p>
        <p>
            <code
                >sudo modprobe gs_usb<br />sudo ip link set can0 up type can
                bitrate 250000 listen-only on<br />candump -L can0 &gt;
                recording.log</code
            >
        </p>
    `,
};
