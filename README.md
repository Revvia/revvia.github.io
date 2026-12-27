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

The server is started at `http://localhost:8080/` and is exposed to everyone on your network through your computer's IP address, which makes testing on mobile devices much easier. The IP address and port will be displayed when the server starts.

**Remote Tunnel:** This will expose your copy of the application to the whole internet behind an SSL-enabled website. Run the server in one terminal and then run `npm run tunnel` in another terminal. Go to the generated URL and enter your *public IP address* as the password. You can use Eruda (see "Debugging" below) and `console.log()` statements. Use `npm run start` in one terminal and `npm run tunnel` in another.

**Android & Chrome:** The easiest way to test is to use a remote tunnel (see above). Another option is to go to `chrome://flags` and look for "Insecure origins treated as secure" (go there directly with `chrome://flags#unsafely-treat-insecure-origins-as-secure`). Add your computer's URL to the exceptions box and change the option to Enabled. The screenshot is how it looks on my device; your IP address will likely be different. You can also hook up a USB cable and enable [remote debugging](https://developer.chrome.com/docs/devtools/remote-debugging).

![Chrome Flags Screenshot](chrome-flags.jpg)

**Debugging:** [Eruda](https://github.com/liriliri/eruda), a console for mobile browsers, is loaded when the URL contains "eruda", such as `http://localhost:8080/?eruda`. It is fully initialized before the application starts, allowing all messages and errors to get logged appropriately. This is extremely useful. It comes from a CDN, so don't use it while connected to a controller unless you trust that.

**Tests:** The tests cover the message envelope, settings encoding and the connection services. They use Node's test runner and simulated devices.

```bash
node --import tsx --import ./test/setup.ts --test test/*.test.ts
```

Tests marked `todo` show known errors in how settings are written. They need to be fixed before anything can be written to a controller.

**Settings screens:** These are data driven. `src/fields.ts` says where each setting is in the controller's data, `src/controller/layout.ts` says on which tab it is shown, and `src/lang/en-us-controller.ts` has its label and explanation. Graphs are listed in `src/controller/history.ts`. A test reports settings that are missing from a tab or have no text.

**Logs:** "Save Log" on the controller page writes everything that was sent and received to a file, which helps to find problems. The app only sends `LDGET` and `SHOW`, never a command that changes the controller.

**Deploying:** Every push to `master` is type-checked, built and tested by GitHub Actions. When that succeeds, the result is pushed to the `gh-pages` branch, which GitHub Pages serves.


## License

[MIT](LICENSE.md)
