import { Component, ControllerMetadata, css, html, metadata } from 'fudgel';

@Component('flyout-menu', {
    style: css`
        :host {
            background: var(--menu-bg-color);
            color: var(--fg-color);
            display: none;
            left: 0;
            padding: 8px;
            position: fixed;
            top: 0;
            /* Slide with a transform for a smoother, GPU-friendly animation. */
            transform: translateX(
                calc(-1 * (var(--menu-width) + var(--menu-handle-size)))
            );
            transition: transform 0.3s cubic-bezier(0.77, 0.2, 0.05, 1);
            width: calc(var(--menu-width) + var(--menu-handle-size));
            border-right: var(--menu-border);
            border-bottom: var(--menu-border);
            border-bottom-right-radius: 10px;
            box-sizing: border-box;
        }

        :host.open {
            transform: translateX(0);
        }

        .toggle {
            background: var(--menu-bg-color);
            border-bottom: var(--menu-border);
            border-right: var(--menu-border);
            border-bottom-right-radius: 10px;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            gap: 5.5px;
            height: var(--menu-handle-size);
            left: 100%;
            padding: 12px 8px;
            position: absolute;
            top: 0;
            width: var(--menu-handle-size);
        }

        /* Hamburger bars that morph into an X while the drawer is open. */
        .bar {
            background: var(--fg-color);
            border-radius: 3px;
            height: 100%;
            transition: all 0.2s ease-in-out;
        }

        :host.open .bar-top {
            transform: translateY(10.3px) rotate(135deg);
        }

        :host.open .bar-mid {
            transform: scale(0);
        }

        :host.open .bar-bot {
            transform: translateY(-10.3px) rotate(-135deg);
        }

        @media (max-width: 600px) {
            :host {
                display: block;
            }
        }
    `,
    template: html`
        <a href="#" class="toggle" @click.stop.prevent="toggle()">
            <span class="bar bar-top"></span>
            <span class="bar bar-mid"></span>
            <span class="bar bar-bot"></span>
        </a>
        <menu-items class="menu"></menu-items>
    `,
})
export class FlyoutMenu {
    _listener = () => this._routeUpdate();
    [metadata]!: ControllerMetadata;

    onInit() {
        document.body.addEventListener('routeChange', this._listener);
    }

    onDestroy() {
        document.body.removeEventListener('routeChange', this._listener);
    }

    toggle() {
        this[metadata].host.classList.toggle('open');
    }

    _routeUpdate() {
        this[metadata].host.classList.remove('open');
    }
}
