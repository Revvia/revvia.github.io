import { di, html } from 'fudgel';
import { I18nService } from '../i18n/i18n.service';

// Toast service based off of this example:
// https://www.youtube.com/watch?v=EWveKYaX-P0
// https://codepen.io/Coding-in-Public/pen/ZEaKENX

// How long a message stays. Long ones take longer to read.
export const toastSeconds = (text: string) =>
    Math.min(Math.max(4, text.length / 12), 20);

export class ToastService {
    private _i18nService = di(I18nService);
    private _toastContainer: HTMLElement | null = null;

    pop(text: string) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        // Not as HTML: the text may come from a device or an error.
        toast.textContent = text;
        // It comes in, and goes after that.
        toast.style.animationDelay = `0s, ${toastSeconds(text)}s`;
        this._getContainer().append(toast);
        toast.addEventListener('animationend', ({ animationName }) => {
            if (animationName !== 'toastOut') {
                return;
            }

            toast.remove();

            if (this._toastContainer && !this._toastContainer.children.length) {
                this._toastContainer.remove();
                this._toastContainer = null;
            }
        });
    }

    popI18n(id: string) {
        this.pop(this._i18nService.get(id));
    }

    private _getContainer() {
        if (this._toastContainer) {
            return this._toastContainer;
        }

        document.body.insertAdjacentHTML(
            'beforeend',
            html`<div class="toast-container" role="status"></div>
                <style>
                    .toast-container {
                        position: fixed;
                        top: calc(var(--header-height) + 0.5rem);
                        left: 0.5rem;
                        right: 0.5rem;
                        display: grid;
                        justify-items: end;
                        gap: 0.5rem;
                        pointer-events: none;
                        z-index: 20;
                    }

                    .toast {
                        font-weight: bold;
                        line-height: 1.3;
                        overflow-wrap: anywhere;
                        padding: 0.5em 1em;
                        background-color: var(--toast-bg-color);
                        border: var(--toast-border);
                        border-radius: var(--radius);
                        animation:
                            toastIn 400ms ease-out,
                            toastOut 400ms ease-in forwards;
                    }

                    @keyframes toastIn {
                        from {
                            transform: translateY(-150%);
                            opacity: 0;
                        }
                    }

                    @keyframes toastOut {
                        to {
                            transform: translateY(-150%);
                            opacity: 0;
                        }
                    }
                </style>`
        );
        this._toastContainer = document.querySelector('.toast-container')!;

        return this._toastContainer;
    }
}
