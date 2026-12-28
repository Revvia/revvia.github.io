import assert from 'node:assert/strict';
import { tick } from './helpers';
import { registerHooks } from 'node:module';
import { after, before, beforeEach, test } from 'node:test';
import { di } from 'fudgel';
import { BusyService } from '../src/pwa/busy.service';

// Vite provides this module when building. This one hands its options to the
// test.
const globals = globalThis as any;
const hooks = registerHooks({
    resolve: (specifier, context, nextResolve) =>
        specifier === 'virtual:pwa-register'
            ? {
                  url: 'data:text/javascript,export const registerSW = (options) => globalThis.fakeRegisterSW(options);',
                  shortCircuit: true,
              }
            : nextResolve(specifier, context),
});

let options: { onNeedRefresh: () => void; onNeedReload: () => void };
let activated = 0;
let reloads = 0;
let service: { listenForEvents(): void; performUpdate(): void };

before(async () => {
    globals.location = {
        hostname: 'revvia.github.io',
        protocol: 'https:',
        reload: () => (reloads += 1),
    };
    globals.fakeRegisterSW = (value: typeof options) => {
        options = value;

        return () => (activated += 1);
    };
    const { UpdatePwaService } = await import('../src/pwa/update-pwa.service');
    service = new UpdatePwaService();
    service.listenForEvents();
});

after(() => {
    hooks.deregister();
    delete globals.location;
    delete globals.fakeRegisterSW;
});

beforeEach(() => {
    activated = 0;
    reloads = 0;
});

test('an update from another tab reloads this one only when not busy', async () => {
    const done = di(BusyService).begin();
    options.onNeedReload();
    await tick();
    assert.equal(reloads, 0);
    done();
    await tick();
    await tick();
    assert.equal(reloads, 1);
});

test('"Reload Now" does not activate the update while busy', async () => {
    const done = di(BusyService).begin();
    service.performUpdate();
    await tick();
    assert.equal(activated, 0);
    done();
    await tick();
    await tick();
    assert.equal(activated, 1);
});

test('"Reload Now" says when the update waits for changes', async () => {
    const { UpdatePwaComponent } =
        await import('../src/pwa/update-pwa.component');
    const { UnsavedService } = await import('../src/services/unsaved.service');
    const { ToastService } = await import('../src/services/toast.service');
    const toasts: string[] = [];
    (di(ToastService) as any).popI18n = (id: string) => toasts.push(id);
    const done = di(BusyService).begin();
    const page = new UpdatePwaComponent();
    page.reload();
    assert.deepEqual(toasts, [], 'busy with something else');
    di(UnsavedService).reason = 'edits';
    page.reload();
    di(UnsavedService).reason = 'recording';
    page.reload();
    assert.deepEqual(toasts, [
        'updatePwa.waiting.edits',
        'updatePwa.waiting.recording',
    ]);
    assert.equal(activated, 0);
    done();
    await tick();
});

test('the question about an update never covers remote control', async () => {
    const { RemoteService } = await import('../src/services/remote.service');
    const state = (di(RemoteService) as any)._state;
    const idle = state.getValue();
    const drawers = new Set<object>();
    const old = globals.document;
    globals.document = {
        body: { appendChild: (x: object) => drawers.add(x) },
        createElement: () => {
            const element = { remove: () => drawers.delete(element) };

            return element;
        },
    };

    try {
        state.next({ ...idle, phase: 'running' });
        options.onNeedRefresh();
        assert.equal(drawers.size, 0);
        state.next({ ...idle, phase: 'done' });
        assert.equal(drawers.size, 1);
        // It is open when remote control begins.
        state.next({ ...idle, phase: 'reading' });
        assert.equal(drawers.size, 0);
        state.next(idle);
        assert.equal(drawers.size, 0);
        options.onNeedRefresh();
        assert.equal(drawers.size, 1);
    } finally {
        state.next(idle);
        globals.document = old;
    }
});
