# Revvia - Software for Votol controllers

Shows the settings of Votol motor controllers that support CAN bus, whatever vehicle they are in, and logs their live data, in the browser. Settings can be edited and saved as a file, and writing them to the controller is planned. It connects through a USB cable for CAN bus or the serial connector (Web Serial API or WebUSB API), or through a Bluetooth to serial adapter (Web Bluetooth API). The usual Bluetooth adapter has no CAN bus, so it needs the serial connector of the controller and doesn't work on the USB port of a Sondors Metacycle. Revvia is meant to replace the EM_v3-40 tool.

Use it at **<https://revvia.github.io/>** with a Chromium-based browser, such as Chrome or Edge. This is also a PWA, so you can install it and use the software offline.

**Languages:** Revvia is available in English and Turkish. It uses the first language of your browser that it has, and you can choose another one at the top of the App Settings, next to the globe. All languages are stored with the app, so changing it works offline. The translations were made with machine help, and no native speaker has checked them yet. If something is wrong or unclear, please [create an issue](https://github.com/Revvia/revvia.github.io/issues). Help with another language is welcome, see [how to translate](src/lang/README.md).

**Status:** This is a work in progress. The app reads and shows the controller's settings and live data, with graphs. It can open, edit and save settings files that work with EM_v3-40. It does not change a controller yet. The Capture page records the CAN bus with a second adapter, which only listens (or, with the first software of the CANable 2, also confirms frames after the user agreed), see [the format of the files](docs/capture-format.md). The Ride page has a speedometer that uses the GPS of the phone, and records rides, see [the format of ride files](docs/ride-format.md).

The [serial protocol](https://metacyclopedia.github.io/serial-protocol/) is documented at Metacyclopedia.

## For Developers

This project runs like most other typical Node.js projects. First clone or download the repository, then install packages, and finally serve content.

```bash
git clone https://github.com/Revvia/revvia.github.io.git
cd revvia.github.io
npm install
npm run start
```

The server is started at `http://localhost:8080/` and only your computer can reach it. To test on other devices on your network, use `npm run start:network` instead. This exposes the server to everyone on your network. The IP address and port are displayed when the server starts.

**Remote Tunnel:** This exposes your copy of the application to the whole internet behind an SSL-enabled website. Run `npm run start:tunnel` in one terminal and `npm run tunnel` in another. Go to the generated URL and enter your _public IP address_ as the password. Stop both when you are done.

**Android & Chrome:** The easiest way to test is to use a remote tunnel (see above). Another option is to go to `chrome://flags` and look for "Insecure origins treated as secure" (go there directly with `chrome://flags#unsafely-treat-insecure-origins-as-secure`). Start the server with `npm run start:network`, add your computer's URL to the exceptions box and change the option to Enabled. The screenshot is how it looks on my device; your IP address will likely be different. You can also hook up a USB cable and enable [remote debugging](https://developer.chrome.com/docs/devtools/remote-debugging).

![Chrome Flags Screenshot](chrome-flags.jpg)

**Debugging:** [Eruda](https://github.com/liriliri/eruda), a console for mobile browsers, is loaded when the URL contains "eruda", such as `http://localhost:8080/?eruda`. It is initialized before the application starts, so all messages and errors are logged. It only works with the development server and is not part of the published site.

**Tests:** The tests cover connecting with simulated cables and Bluetooth adapters, the messages, the encoding and meaning of settings, live data and its history, files, the texts and messages of the screens, updates, and the built site. They use Node's test runner without a browser, so look at changed screens yourself. A test that hangs is ended after 30 seconds. This also type-checks everything, including the tests.

```bash
npm test
```

`test/meaning.test.ts` and `test/fields.test.ts` have tables written by hand from the documentation of the protocol. Correct them from there, never from the output of the code.

**Formatting:** Run `npm run format` before committing. GitHub Actions refuses code that is formatted differently.

**Settings screens:** These are data driven. `src/fields.ts` says where each setting is in the controller's data, `src/controller/layout.ts` says on which tab it is shown, and `src/lang/en-us-controller.ts` has its label and explanation. Graphs are listed in `src/controller/history.ts`. A test reports settings that are missing from a tab or have no text.

**Editing:** `SettingsService` keeps what was read or opened (`original`), the settings with the changes (`current`), and texts that aren't used (`entries`), because the user is still typing or they can't be used. Nothing changes `original`, so undo always goes back to it. `src/setting-field.component.ts` is the control for every setting, and what the user does in it goes through `EditService`, which asks before a dangerous change. `src/controller/risks.ts` lists those changes and where each reason comes from, and `risk.<id>` in the language file says what can happen. The text says "may" or "probably" for what no source says. Without a limit from a source, a field says that none is known. As long as there are changes, `UnsavedService` makes the browser ask before leaving the page, and app updates wait. Changes are only in memory, so they are gone when the phone closes the app.

**Screens:** `src/controller/show-fields.ts` turns settings and changes into the texts of the screens and `src/controller/show.ts` does it for live data and faults, `src/controller/notices.ts` decides which messages are above the tabs, and `src/controller/tabs.ts` has the order of the tabs. These don't need a browser, so the tests cover them. Every visible text is in `src/lang`, and a test finds unused and missing ones. When the terms of use change, increase `TERMS_VERSION` in `src/services/terms.service.ts`, so that people are asked again. The translated terms are outdated then, and everybody sees the English ones until they are translated again.

**Languages:** `src/i18n/languages.ts` lists them, and each one is a file of its own that loads when it is needed. A text that a language doesn't have is shown in English, and `npm test` lists those. When you change an English text, `npm test` names the translations that are outdated. Translate them again or delete them, see [When a text changes](src/lang/README.md#when-a-text-changes). Choosing another language makes everything in `app-root` again, without loading the page: connections, changes, recordings and rides are in services, and those stay. So a component must not keep anything that would be missed. Leaving the page with the list, before the language is there, gives up the choice, and an open question is answered first. Otherwise a field could go away while somebody types in it, and it uses what it has. Messages that a service already has stay in the old language until they are closed.

Use `src/i18n/format.ts` for numbers, dates and times on the screen, never `toLocaleString()`. Files, the problem report and stored data don't use the language: use `english()` of `I18nService` when a text goes into one. Values of settings always have a decimal point, because they are next to fields. Fields accept a point or a comma for decimals and refuse more digits after it than the setting has, so "1,000" is never one or a thousand by guessing. Everything that parses typed text has to use `parseTyped()`.

For languages from right to left, use `inline-start` and `inline-end` instead of `left` and `right` in styles, and `withUnit()` for a number with a unit. The development server has the language "Pseudo (right to left)" in the list to look at this, and at long texts.

**Logs:** "Save Problem Report" on the File tab of the controller page writes everything that was sent and received to a file, which helps to find problems. The app only sends `LDGET` and `SHOW`, never a command that changes the controller.

**Capture:** `RecordingService` records the CAN bus and continues on every page. What it records from is a `RecordingSource` (`src/recording/source.ts`): the homemade adapter over Bluetooth, a USB adapter with candleLight software (gs_usb) over WebUSB, or a USB adapter that is a serial port (slcan) over Web Serial. None has anything to do with the connection to the controller. They only listen, with the one exception below: `assertCommand()` refuses every command for the Bluetooth adapter that isn't needed for that, and the USB adapter must offer listen-only and is only ever started with it. The Bluetooth adapter has to confirm it, in every status. The protocol of candleLight has no way to ask, so Revvia can't check that its software obeys. For serial ports, `SlcanCommands` makes every byte that is sent, and none of them sends a frame. The CANable 2.5 software is opened after it confirmed the silent mode, and has to say that it started in it. The software that the CANable 2 is often sold with (b158aa7) takes the command for the silent mode and ignores it, see `src/recording/slcan.ts`. It confirms frames, and disturbs the bus at a wrong speed. So `RecordingService` asks the user before each start (`question` in its state), and only the speed that the user confirmed can be opened. `confirmsFrames` in the recording says so. All other software is refused. Frames and marks are stored in IndexedDB every 2 seconds, and a mark right away. The file is made from that when it is saved. `src/recording/recording-text.ts` writes it, and [docs/capture-format.md](docs/capture-format.md) describes it, so change both together. `test/recording-devices.ts` and `test/slcan-devices.ts` have simulated adapters. The tests use the real `RecordingStore` with a database in memory (`fake-indexeddb`). Without Revvia, `candump` can record from the USB adapter with candleLight, and nRF Connect with `tools/ble2candump.py` of the adapter's project from the Bluetooth one.

**Rides:** `RideService` records the live data and the GPS, continues on every page and only listens to both. It never sends anything. `GpsService` asks for the position only after the user turned it on, and only while the speedometer or a ride needs it. Rides are in a database of their own (`revvia-rides`), stored every 2 seconds and when the page is hidden, so a crash loses at most that. `LogStore` is what rides and recordings share. An hour needs about 1.5 MB. The calculations are in `src/ride` without a browser, and `analyzeRide()` is the one for all numbers of a ride. Whatever isn't known stays a gap: nothing is added up over missing values, and the screen says how much is missing. A total is `null` until something is known, never 0. Hills are a range or nothing, because the error of a phone's elevation looks like hills (`src/ride/hills.ts`). `test/ride-simulation.ts` makes rides whose real values are known. `src/ride/ride-file.ts` writes and reads the file, and [docs/ride-format.md](docs/ride-format.md) describes it with all formulas, so change them together. Opened files can be from anybody, so everything in them is checked. A file never has positions or elevations unless the user chose that for this file, because both can show where somebody lives. `GpsService` never makes the browser ask before the user has read what for: after a reload it only starts by itself when the permission is still there. The settings of a new connection are stored as an event, so another source of values can be added as another list of rows.

**Sending settings (planned):** Settings that were read are only certain while the controller keeps answering, because an adapter can move to another vehicle. Code that writes must check `settingsAreCurrent()` of `ControllerService` inside the same `exclusive()` task that sends, and wait for `quiet()` before it reads back what was written. The page with all changes (`src/app-changes.component.ts`) is the place for the button. Refuse to write while `entries` isn't empty, because then the user typed something that isn't in the settings.

What to write is every difference between the settings that were just read from the controller and the ones to write. Show exactly that list, and ask `changeRisks()` about every field in it, with the controller's settings as `from`. `changes()` of `SettingsService` isn't enough for an opened file: it compares with the file as it was opened, so it is empty for a file that nobody edited, even when everything in it is different from the controller, and then nothing is asked about dangerous values either. The same is true for a dangerous change that was saved and opened again. A file can also be from another controller. Decide what happens with its calibration, which belongs to one controller, and with the fields that are `readOnly`.

Start from the bytes that were just read from the controller, and use `copyField()` for each field in that list, and for nothing else. Never copy whole bytes from a file or from other settings. Some bytes have no field, and some have bits without a field, such as in bytes 46 and 51 and in the first byte of every port. Nobody knows what those do, and `changedFields()` doesn't see them, so they must stay as the controller has them.

After writing, don't give what was read back to `load()` alone. The settings are different then, so it says that the changes were discarded because it may be another controller, and it forgets the ones that the controller didn't store. The end of a write needs a step of its own: what was read back is the new `original`, and changes that weren't stored stay.

**Updates:** A new version reloads the app in every open tab after the user agrees. Code that must not be interrupted calls `begin()` of `BusyService` (`src/pwa/busy.service.ts`) first, and the function it returns when done. Updates wait until no tab is busy.

**Security:** The build adds a content security policy to every page (see `vite.config.ts`). It only allows files of the site itself and no inline scripts, so a script always needs its own file. The development server doesn't have the policy, so check new scripts, images and requests with `npm run build` as well.

**Deploying:** Every push to `master` is type-checked, built and tested by GitHub Actions. When that succeeds, the result is pushed to the `gh-pages` branch, which GitHub Pages serves.

## License

[MIT](LICENSE.md)
