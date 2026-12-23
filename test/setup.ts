// The services import `di` from fudgel, which reads a few browser globals when
// it loads. Nothing here renders, so empty stand-ins are enough.
const globals = globalThis as any;
const noop = () => {};

globals.document ??= {
    addEventListener: noop,
    createElement: () => ({}),
    createTreeWalker: noop,
    documentElement: {},
    head: {},
    body: {},
};
globals.window ??= globals;
globals.customElements ??= { define: noop, get: noop };
globals.HTMLElement ??= class {};
globals.CustomEvent ??= class {};
globals.MutationObserver ??= class {
    observe() {}
};

// The log service writes everything to the console.
console.log = noop;
