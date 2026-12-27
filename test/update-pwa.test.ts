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

let options: { onNeedReload: () => void };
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
