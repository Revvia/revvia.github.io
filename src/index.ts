export * from './app-about.component';
export * from './app-connect.component';
export * from './app-controller.component';
export * from './app-redirect.component';
export * from './app-root.component';
export * from './app-settings.component';
export * from './app-welcome.component';
export * from './connection-state.component';
export * from './controller-dangerous.component';
export * from './controller-dashboard.component';
export * from './controller-empty.component';
export * from './controller-file.component';
export * from './controller-ports.component';
export * from './controller-settings.component';
export * from './flyout-menu.component';
export * from './history-chart.component';
export * from './i18n/i18n.module';
export * from './menu-items.component';
export * from './page-notices.component';
export * from './page-title.component';
export * from './pwa/pwa.module';
export * from './shared/shared.module';
export * from './tab-bar.component';

export { bootstrap } from './bootstrap';
import { defineRouterComponent } from 'fudgel';

defineRouterComponent('app-router');
