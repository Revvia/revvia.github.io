import type { LanguageData } from '../../i18n/languages';

// The German texts of en-us-adapter.ts, in the same order
export const deAdapter: LanguageData = {
    'install.title': 'Adapter-Firmware installieren',
    'install.about': 'Über den Bluetooth-CAN-Adapter',
    'install.board':
        'Nur für einen M5Stack AtomS3-Lite. Revvia lehnt die meisten anderen Boards ab, kann aber nicht alle erkennen.',
    'install.warning':
        'Schließen Sie nur USB-C an und sonst nichts. Verbinden Sie den Adapter niemals gleichzeitig mit dem Fahrzeug.',
    'install.replaces':
        'Das ersetzt das Programm auf dem Adapter. Wenn er eine funktionierende Firmware hat, die Revvia installiert hat, bleiben Telefone und Computer gekoppelt. Sonst vergisst der Adapter sie, und die Schritte nach dem Installieren sagen, wie Sie neu koppeln.',
    'install.unsupported':
        'Dieser Browser kann keine Firmware installieren. Benutzen Sie Chrome oder Edge auf einem Computer.',
    'install.before': 'Vor der Installation',
    'install.picture':
        'Der Adapter auf seiner CAN-Basis. Der Kreis markiert die kleine Taste an der Seite.',
    'install.step.unplug':
        'Trennen Sie den Adapter von allem, auch vom Fahrzeug. Trennen Sie andere Boards dieser Art von diesem Computer, weil sonst das falsche überschrieben werden könnte.',
    'install.step.plug':
        'Verbinden Sie den Adapter über ein unverändertes USB-C-Kabel mit diesem Computer. Benutzen Sie niemals das Kabel, das Sie für das Fahrzeug gebaut haben. Manche Kabel können nur laden und funktionieren nicht.',
    'install.step.hold':
        'Halten Sie die kleine Taste an der Seite etwa 2 Sekunden lang gedrückt, bis ein grünes Licht angeht. Lassen Sie sie dann los. Das Licht geht wieder aus.',
    'install.step.choose':
        'Drücken Sie „Installieren“ und wählen Sie den Adapter in der Liste. Er heißt meistens „USB JTAG/serial debug unit“.',
    'install.start': 'Installieren',
    'install.again': 'Noch einmal installieren',
    'install.cancelled':
        'Es wurde nichts ausgewählt. Wenn die Liste leer war, benutzen Sie ein anderes USB-C-Kabel, das Daten übertragen kann, oder eine andere USB-Buchse. Halten Sie dann die Taste an der Seite noch einmal gedrückt, bis das grüne Licht angeht.',
    'install.keepConnected':
        'Ziehen Sie den Adapter nicht ab und lassen Sie diese Seite geöffnet.',
    'install.state.loading': 'Firmwaredatei wird geladen und geprüft',
    'install.state.connecting': 'Verbindung zum Adapter wird hergestellt',
    'install.state.checking': 'Es wird geprüft, ob es das richtige Board ist',
    'install.state.writing': 'Firmware wird installiert',
    'install.state.verifying': 'Die installierten Daten werden verglichen',
    'install.state.restarting': 'Adapter wird neu gestartet',
    'install.state.done':
        'Die Firmware ist auf dem Adapter und wurde zur Prüfung zurückgelesen.',
    'install.done': 'Installiert',
    'install.after.press':
        'Drücken Sie die kleine Taste an der Seite einmal kurz. Das startet die neue Firmware. Bis dahin kann das Licht dunkel bleiben.',
    'install.after.base':
        'Ziehen Sie USB-C ab. Wenn der Adapter nicht auf seiner CAN-Basis steckt, stecken Sie ihn darauf. Schließen Sie dann USB-C wieder an.',
    'install.after.light':
        'Er funktioniert, wenn das Licht langsam blau pulsiert. Wenn es dunkel bleibt, installieren Sie noch einmal. Ein langes rotes Licht mit kurzen Pausen bedeutet, dass die CAN-Hardware nicht gestartet ist. Verbinden Sie den Adapter dann nicht mit dem Fahrzeug.',
    'install.after.pair':
        'Für Bluetooth koppeln Sie jedes Telefon und jeden Computer nacheinander. Wenn das Gerät vorher gekoppelt war, entfernen Sie zuerst „Revvia CAN Bridge“ in seinen Bluetooth-Einstellungen. Öffnen Sie darauf die Seite „Mitschnitt“ und wählen Sie „Bluetooth-CAN-Adapter“. Halten Sie dann die große Taste oben am Adapter 3 Sekunden lang gedrückt, bis sie cyan blinkt, und lassen Sie sie los. Drücken Sie innerhalb von 60 Sekunden „Aufzeichnung starten“ und erlauben Sie das Koppeln.',
    'install.after.paired':
        'Telefone und Computer, die vorher gekoppelt waren, sind noch gekoppelt. Diese Geräte können jetzt auch die Einstellungen eines Votol-Controllers lesen und schreiben. Um ein neues Gerät zu koppeln, halten Sie die große Taste oben 3 Sekunden lang gedrückt, bis sie cyan blinkt, lassen Sie sie los, und verbinden Sie es innerhalb von 60 Sekunden. Damit der Adapter alle vergisst, halten Sie die große Taste oben 10 Sekunden lang gedrückt, bis sie weiß leuchtet.',
    'install.after.use':
        'Benutzen Sie ihn auf der Seite „Mitschnitt“ zum Aufzeichnen. Für die Einstellungen eines Votol-Controllers drücken Sie „Bluetooth-Adapter“ oder „USB-Adapter“ auf der Seite „Verbindung“. Aufzeichnen und Einstellungen gehen nicht gleichzeitig.',

    'problem.firmwareDamaged':
        'Die Firmwaredatei passt nicht zu dieser Version von Revvia, daher wurde nichts installiert. Wenn Revvia ein Update anbietet, installieren Sie es. Versuchen Sie es dann noch einmal.',
    'problem.firmwareMissing':
        'Die Firmware konnte nicht geladen werden, daher wurde nichts installiert. Prüfen Sie die Internetverbindung. Wenn Revvia ein Update anbietet, installieren Sie es. Versuchen Sie es dann noch einmal.',
    'problem.installConnect':
        'Der Adapter antwortet nicht. Dieser Versuch hat nichts auf ihm geändert. Ziehen Sie ihn ab, schließen Sie ihn wieder an, halten Sie die Taste an der Seite gedrückt, bis das grüne Licht angeht, und versuchen Sie es noch einmal.',
    'problem.installIncomplete':
        'Die Installation wurde nicht abgeschlossen, daher funktioniert der Adapter jetzt nicht. Das lässt sich beheben: Ziehen Sie ihn ab, schließen Sie ihn wieder an, halten Sie die Taste an der Seite gedrückt, bis das grüne Licht angeht, und installieren Sie noch einmal.',
    'problem.installForSettings':
        'Der Adapter ist für die Einstellungen verbunden. Trennen Sie ihn auf der Seite „Verbindung“, bevor Sie installieren.',
    'problem.installInUse':
        'Der Adapter ließ sich nicht öffnen, daher wurde nichts auf ihm geändert. Schließen Sie andere Programme und Tabs, die ihn benutzen. Ziehen Sie ihn dann ab, schließen Sie ihn wieder an und warten Sie eine Minute. Für Linux siehe „Wie fange ich an?“.',
    'problem.installOtherBoard':
        'Das scheint kein M5Stack AtomS3-Lite zu sein, oder das Board ist gesperrt. Es wurde nichts darauf geändert. Wenn es doch eines ist, ziehen Sie es ab und versuchen Sie es noch einmal. Wenn nicht, ziehen Sie es ab und schließen Sie es wieder an, damit sein eigenes Programm startet.',
    'problem.installOtherDevice':
        'Das ist ein anderes Gerät, daher wurde nichts darauf geändert. Wählen Sie den Adapter in der Liste.',
    'problem.installRecording':
        'Eine Aufzeichnung läuft. Stoppen Sie sie, bevor Sie installieren.',
};
