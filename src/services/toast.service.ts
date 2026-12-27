import { di, html } from 'fudgel';
import { I18nService } from '../i18n/i18n.service';

// Toast service based off of this example:
// https://www.youtube.com/watch?v=EWveKYaX-P0
// https://codepen.io/Coding-in-Public/pen/ZEaKENX

export class ToastService {
    private _i18nService = di(I18nService);
    private _toastContainer: HTMLElement | null = null;

    pop(text: string) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        // Not as HTML: the text may come from a device or an error.
        toast.textContent = text;
        this._getContainer().append(toast);
        toast.addEventListener('animationend', () => {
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
                        border-radius: 0.5rem;
                        animation: toastIt 4000ms
                            cubic-bezier(0.785, 0.135, 0.15, 0.86) forwards;
                    }

                    @keyframes toastIt {
                        0%,
                        100% {
                            transform: translateY(-150%);
                            opacity: 0;
                        }
                        10%,
                        90% {
                            transform: translateY(0);
                            opacity: 1;
                        }
                    }
                </style>`
        );
        this._toastContainer = document.querySelector('.toast-container')!;

        return this._toastContainer;
    }
}
