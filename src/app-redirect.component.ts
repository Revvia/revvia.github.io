import { Component, di } from 'fudgel';
import { ConnectService } from './services/connect.service';

// The first page. Without a way to connect, that is the one for files.
@Component('app-redirect', { template: '' })
export class AppRedirectComponent {
    constructor() {
        const path = di(ConnectService).supported ? '/connect' : '/controller';
        // Can't route while routing
        setTimeout(() => history.replaceState({}, '', path));
    }
}
