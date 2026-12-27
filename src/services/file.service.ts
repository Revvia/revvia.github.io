import { changedFields } from '../controller/field-values';
import { di } from 'fudgel';
import { fileTime } from '../controller/time-text';
import { HistoryService } from './history.service';
import { I18nService } from '../i18n/i18n.service';
import { PreferenceService } from './preference.service';
import { ReportService } from './report.service';
import { savedText } from '../controller/show-fields';
import { SettingsService } from './settings.service';
import { ToastService } from './toast.service';

const download = (name: string, contents: string, type: string) => {
    const url = URL.createObjectURL(new Blob([contents], { type }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
};

const chooseFile = () =>
    new Promise<File>((resolve) => {
        const input = document.createElement('input');
        input.type = 'file';
        input.addEventListener('change', () => {
            const file = input.files?.[0];

            if (file) {
                resolve(file);
            }
        });
        input.click();
    });

// Opens and saves files on the device of the user.
export class FileService {
    private _reportService = di(ReportService);
    private _historyService = di(HistoryService);
    private _i18nService = di(I18nService);
    private _preferenceService = di(PreferenceService);
    private _settingsService = di(SettingsService);
    private _toastService = di(ToastService);

    async openSettings() {
        await this._settingsService.openFile(await chooseFile());
    }

    saveHistory() {
        this._save(
            'history',
            'csv',
            this._historyService.history.toCsv(
                this._preferenceService.temperatureUnit()
            ),
            'text/csv'
        );
    }

    // What was sent and received, to find out what went wrong
    saveReport() {
        this._save(
            'problem-report',
            'txt',
            this._reportService.text(),
            'text/plain'
        );
    }

    saveSettings() {
        const { current, original, source } =
            this._settingsService.snapshot().viewed!;
        // Tells it from a backup of what is in the controller.
        const unchanged = source.file === null ? '' : '-copy';
        this._save(
            'settings',
            'ini',
            this._settingsService.toIni(),
            // Android adds ".txt" to the name when this is plain text.
            'application/octet-stream',
            (name) =>
                savedText(
                    name,
                    this._settingsService.snapshot().viewed!,
                    (id, values) => this._i18nService.get(id, values)
                ),
            changedFields(original, current).length ? '-changed' : unchanged
        );
    }

    private _save(
        kind: string,
        extension: string,
        contents: string,
        type: string,
        message = (name: string) =>
            this._i18nService.get('file.saved', { name }),
        suffix = ''
    ) {
        const name = `revvia-${kind}-${fileTime(new Date())}${suffix}.${extension}`;
        download(name, contents, type);
        this._toastService.pop(message(name));
    }
}
