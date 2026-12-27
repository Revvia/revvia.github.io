import { BaseComponent } from './shared/base-component';
import { canPin, tabIds } from './controller/tabs';
import { Component, ControllerMetadata, css, di, html, metadata } from 'fudgel';
import { LayoutTab, settingsTabs } from './controller/layout';
import { SettingsService } from './services/settings.service';
import { TabService } from './services/tab.service';

@Component('app-controller', {
    style: css`
        :host {
            display: block;
        }

        .top {
            background-color: var(--bg-color);
            z-index: 1;
        }

        .pinned {
            position: sticky;
            top: 0;
        }

        .body {
            padding: 0.5rem;
        }
    `,
    template: html`
        <h1 class="visually-hidden">{{text('controller.title')}}</h1>
        <div #ref="top" class="top {{pinned ? 'pinned' : ''}}">
            <page-notices></page-notices>
            <tab-bar
                label="controller.title"
                .tabs="tabs"
                .selected="tab"
                @choose="select($event.detail)"
            ></tab-bar>
        </div>
        <div
            id="tab-panel"
            class="body"
            role="tabpanel"
            aria-labelledby="tab-{{tab}}"
        >
            <controller-dashboard
                *if="tab === 'dashboard'"
            ></controller-dashboard>
            <controller-empty *if="empty"></controller-empty>
            <controller-settings
                *for="layout of layouts track layout.id"
                .layout="layout"
            ></controller-settings>
            <controller-ports
                *if="hasSettings && tab === 'ports'"
            ></controller-ports>
            <controller-file *if="tab === 'file'"></controller-file>
            <controller-dangerous
                *if="tab === 'dangerous'"
            ></controller-dangerous>
        </div>
    `,
})
export class AppControllerComponent extends BaseComponent {
    empty = false;
    hasSettings = false;
    // One at most. A list makes a new component for another tab, without the
    // explanations that are open in this one.
    layouts: LayoutTab[] = [];
    pinned = false;
    tab = '';
    tabs = tabIds;
    top: HTMLElement | null = null;
    [metadata]!: ControllerMetadata;
    private readonly _tabService = di(TabService);
    private readonly _pin = () => {
        const { bottom, height } = this.top!.getBoundingClientRect();
        const page = this._page()?.getBoundingClientRect().top ?? 0;
        // Not hidden or removed
        if (bottom || height) {
            this.pinned = canPin(page + height, window.innerHeight);
        }
    };
    private readonly _resizeObserver = new ResizeObserver(this._pin);

    constructor() {
        super();
        this._watch(this._tabService.selected(), (tab) => {
            this.tab = tab;
            this._update();
            // Each tab starts at its top.
            this._page()?.scrollTo(0, 0);
        });
        this._watch(di(SettingsService).state(), ({ viewed }) => {
            this.hasSettings = !!viewed;
            this._update();
        });
    }

    onViewInit() {
        this._resizeObserver.observe(this.top!);
        window.addEventListener('resize', this._pin);
    }

    override onDestroy() {
        super.onDestroy();
        this._resizeObserver.disconnect();
        window.removeEventListener('resize', this._pin);
    }

    select(id: string) {
        this._tabService.select(id);
    }

    // What scrolls. See app-root.
    private _page() {
        return this[metadata]?.host.parentElement;
    }

    private _update() {
        const layout = settingsTabs.find((x) => x.id === this.tab);
        this.layouts = this.hasSettings && layout ? [layout] : [];
        this.empty = !this.hasSettings && (!!layout || this.tab === 'ports');
    }
}
