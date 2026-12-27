import assert from 'node:assert/strict';
import { test } from 'node:test';
import { toastSeconds, ToastService } from '../src/services/toast.service';

test('shows text as text, never as HTML', (t) => {
    const added: any[] = [];
    const container = { append: (element: any) => added.push(element) };
    let removed = 0;
    let end = (_event: object) => {};
    const element = {
        addEventListener: (_type: string, listener: typeof end) =>
            (end = listener),
        remove: () => (removed += 1),
        style: {} as any,
    };
    t.mock.method(document, 'createElement', () => element as any);
    const service = new ToastService();
    t.mock.method(service as any, '_getContainer', () => container as any);

    const text = '<img src=x onerror=alert(1)>';
    service.pop(text);
    assert.equal(added.length, 1);
    assert.equal(added[0].textContent, text);
    assert.equal(added[0].innerHTML, undefined);
    service.pop('x'.repeat(120));
    assert.equal(element.style.animationDelay, '0s, 10s');
    end({ animationName: 'toastIn' });
    assert.equal(removed, 0);
    end({ animationName: 'toastOut' });
    assert.equal(removed, 1);
});

test('a long message stays longer', () => {
    assert.equal(toastSeconds('Saved'), 4);
    assert.equal(toastSeconds('x'.repeat(120)), 10);
    assert.equal(toastSeconds('x'.repeat(5000)), 20);
});
