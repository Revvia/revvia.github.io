# Revvia - Software to program a Votol controller

A browser-based programmer and data logger for Votol motor controllers that support CAN bus. It connects through a USB to serial adapter (Web Serial API or WebUSB API) or a Bluetooth adapter (Web Bluetooth API) and is meant to replace the EM_v3-40 tool.

Use it at **<https://revvia.github.io/>** with a Chromium-based browser, such as Chrome or Edge. This is also a PWA, so you can install it and use the software offline.

**Status:** This is a work in progress. The app reads and shows the controller's settings and live data, with graphs. It can open and save settings files that work with EM_v3-40. It does not change a controller yet.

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

**Remote Tunnel:** This exposes your copy of the application to the whole internet behind an SSL-enabled website. Run `npm run start:tunnel` in one terminal and `npm run tunnel` in another. Go to the generated URL and enter your *public IP address* as the password. Stop both when you are done.

**Android & Chrome:** The easiest way to test is to use a remote tunnel (see above). Another option is to go to `chrome://flags` and look for "Insecure origins treated as secure" (go there directly with `chrome://flags#unsafely-treat-insecure-origins-as-secure`). Start the server with `npm run start:network`, add your computer's URL to the exceptions box and change the option to Enabled. The screenshot is how it looks on my device; your IP address will likely be different. You can also hook up a USB cable and enable [remote debugging](https://developer.chrome.com/docs/devtools/remote-debugging).

![Chrome Flags Screenshot](chrome-flags.jpg)

**Debugging:** [Eruda](https://github.com/liriliri/eruda), a console for mobile browsers, is loaded when the URL contains "eruda", such as `http://localhost:8080/?eruda`. It is initialized before the application starts, so all messages and errors are logged. It only works with the development server and is not part of the published site.

**Tests:** The tests cover the message envelope, settings encoding and the connection services. They use Node's test runner and simulated devices. This also type-checks everything, including the tests.

```bash
npm test
```

Tests marked `todo` show known errors in how settings are written. They need to be fixed before anything can be written to a controller.

**Settings screens:** These are data driven. `src/fields.ts` says where each setting is in the controller's data, `src/controller/layout.ts` says on which tab it is shown, and `src/lang/en-us-controller.ts` has its label and explanation. Graphs are listed in `src/controller/history.ts`. A test reports settings that are missing from a tab or have no text.

**Logs:** "Save Log" on the controller page writes everything that was sent and received to a file, which helps to find problems. The app only sends `LDGET` and `SHOW`, never a command that changes the controller.

**Updates:** A new version reloads the app in every open tab after the user agrees. Code that must not be interrupted calls `begin()` of `BusyService` (`src/pwa/busy.service.ts`) first, and the function it returns when done. Updates wait until no tab is busy.

**Deploying:** Every push to `master` is type-checked, built and tested by GitHub Actions. When that succeeds, the result is pushed to the `gh-pages` branch, which GitHub Pages serves.


## License

[MIT](LICENSE.md)
