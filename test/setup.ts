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
