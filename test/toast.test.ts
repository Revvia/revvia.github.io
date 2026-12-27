import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ToastService } from '../src/services/toast.service';

test('shows text as text, never as HTML', (t) => {
    const added: any[] = [];
    const container = { append: (element: any) => added.push(element) };
    const element = { addEventListener: () => {} };
    t.mock.method(document, 'createElement', () => element as any);
    const service = new ToastService();
    t.mock.method(service as any, '_getContainer', () => container as any);

    const text = '<img src=x onerror=alert(1)>';
    service.pop(text);
    assert.equal(added.length, 1);
    assert.equal(added[0].textContent, text);
    assert.equal(added[0].innerHTML, undefined);
});
