import { changedFields, Settings } from '../controller/field-values';
import { di } from 'fudgel';
import { fileTime, utcFileTime } from '../controller/time-text';
import { FRAME_BYTES } from '../recording/frames';
import { headerText, RecordingWriter } from '../recording/recording-text';
import { HistoryService } from './history.service';
import { I18nService } from '../i18n/i18n.service';
import { isMark } from '../recording/recording';
import { PreferenceService } from './preference.service';
import { Problem } from '../controller/problem';
import { RecordingStore } from './recording-store';
import { ReportService } from './report.service';
import { RidePlaces, rideToText } from '../ride/ride-file';
import { RideService } from './ride.service';
import type { SavedSettings } from './saved-settings.service';
import { savedText } from '../controller/show-fields';
import { SettingsService } from './settings.service';
import { toIni } from '../controller/ini';
import { ToastService } from './toast.service';

const download = (name: string, contents: BlobPart, type: string) => {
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
    private _recordingStore = di(RecordingStore);
    private _rideService = di(RideService);
    private _settingsService = di(SettingsService);
    private _toastService = di(ToastService);

    // The file is only read when it can be firmware.
    openFirmware() {
        return chooseFile();
    }

    // Returns the ID of the stored ride, or null when it could not be used.
    async openRide() {
        return this._rideService.openFile(await chooseFile());
    }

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

    // What a controller had, before something is written to it
    saveBackup(settings: Settings, time: Date, suffix = '-backup') {
        this._save(
            'settings',
            'ini',
            toIni(settings),
            'application/octet-stream',
            undefined,
            suffix,
            fileTime(time)
        );
    }

    // Settings that were saved in the browser. The file has no name or note in it.
    saveNamed({ name, settings, time }: SavedSettings) {
        const words = name.match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
        this.saveBackup(
            settings,
            new Date(time),
            words.map((x) => `-${x}`).join('')
        );
    }

    // Frames on the CAN bus. Converted in parts, because it can be hundreds of
    // megabytes, and the browser keeps blobs outside of the page's memory.
    //
    // Returns false when some frames can't be read any more. The file says so too.
    async saveRecording(
        id: number,
        progress: (part: number) => void,
        withPositions = true
    ) {
        const info = await this._storedRecording(id);
        const events = await this._recordingStore.events(info.id);
        const marks = events.filter(isMark).length;
        const writer = new RecordingWriter(
            info.segments,
            events,
            withPositions
        );
        const parts: Blob[] = [];
        let frames = 0;
        await this._recordingStore.forEachChunk(info.id, (chunk) => {
            parts.push(new Blob([writer.add(chunk)]));
            frames += chunk.length / FRAME_BYTES;
            progress(frames / info.frames);
        });
        // Another tab can delete it meanwhile.
        await this._storedRecording(id);
        parts.unshift(
            new Blob([headerText(info, marks, frames, withPositions)])
        );
        parts.push(new Blob([writer.end()]));
        this._save(
            'can-recording',
            'txt',
            new Blob(parts),
            'text/plain',
            undefined,
            info.positions && withPositions ? '-with-positions' : '',
            fileTime(new Date(info.started))
        );

        return frames === info.frames;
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

    // Everything about a ride. Hills and positions are only in it when the user
    // asked for them for this file.
    async saveRide(id: number, places: RidePlaces) {
        const ride = await this._rideService.load(id, true);

        if (ride) {
            this._save(
                'ride',
                'json',
                rideToText(ride, places),
                'application/json',
                undefined,
                (['hills', 'positions'] as const)
                    .filter((x) => places[x])
                    .map((x) => `-with-${x}`)
                    .join(''),
                utcFileTime(ride.info.started)
            );
            await this._rideService.markExported(id);
        }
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
        contents: BlobPart,
        type: string,
        message = (name: string) =>
            this._i18nService.get('file.saved', { name }),
        suffix = '',
        time = fileTime(new Date())
    ) {
        const name = `revvia-${kind}-${time}${suffix}.${extension}`;
        download(name, contents, type);
        this._toastService.pop(message(name));
    }

    private async _storedRecording(id: number) {
        const info = await this._recordingStore.get(id);

        if (!info) {
            throw new Problem(
                'recordingDeleted',
                'REV_6404 The recording is gone'
            );
        }

        return info;
    }
}
