// The services import `di` from fudgel, which reads a few browser globals when
// it loads. Nothing here renders, so empty stand-ins are enough. With them, the
// classes of components can be made too, but their templates do nothing.
const globals = globalThis as any;
const noop = () => {};

const element = (): any => ({
    addEventListener: noop,
    append: noop,
    classList: { add: noop, remove: noop, toggle: noop },
    content: {},
    innerHTML: '',
    prepend: noop,
    remove: noop,
    // Styles of components
    sheet: { cssRules: [] },
});

globals.document ??= Object.assign(new EventTarget(), {
    body: Object.assign(new EventTarget(), { append: noop, prepend: noop }),
    createElement: element,
    createTextNode: element,
    createTreeWalker: () => ({ nextNode: () => null }),
    documentElement: {},
    getElementsByTagName: () => [],
    head: element(),
    implementation: {
        createHTMLDocument: () => ({
            body: element(),
            createElement: element,
            createTextNode: element,
            head: element(),
        }),
    },
    title: '',
    visibilityState: 'visible',
});
globals.window ??= globals;
// Of the window. Nothing resizes it here.
globals.addEventListener ??= noop;
globals.removeEventListener ??= noop;
globals.customElements ??= { define: noop, get: noop };
globals.Element ??= class extends EventTarget {};
globals.HTMLElement ??= class {};
globals.CustomEvent ??= class {};
globals.MutationObserver ??= class {
    observe() {}
};
globals.ResizeObserver ??= class {
    disconnect() {}
    observe() {}
};
globals.localStorage = { getItem: () => null, removeItem: noop, setItem: noop };

// The log service writes everything to the console.
console.log = noop;

// Every file has its own process, and it only ends when nothing runs any more.
// So something that a failed test left behind would keep it open forever. The
// option --test-force-exit isn't used, because it can lose results.
setTimeout(() => {
    console.error('This file did not end by itself.');
    process.exit(1);
}, 60000).unref();
