import { changeRisks } from '../controller/risks';
import { ConfirmService } from './confirm.service';
import {
    countText,
    riskQuestion,
    roundingText,
} from '../controller/show-fields';
import { di } from 'fudgel';
import { editedFields, enterText } from '../controller/edits';
import { FieldName, fields } from '../fields';
import { GetText } from '../i18n/fill-text';
import { I18nService } from '../i18n/i18n.service';
import { PreferenceService } from './preference.service';
import { Problem } from '../controller/problem';
import { readField, Settings } from '../controller/field-values';
import { SettingsService } from './settings.service';
import { CHANNEL_FIELD, usualFunction } from '../controller/can-channel';

// What a warning is about also depends on other settings, such as a limit.
const changeText = (from: Settings, to: Settings, field: FieldName) =>
    JSON.stringify([
        readField(from, fields[field]),
        readField(to, fields[field]),
        changeRisks(from, to, field),
    ]);

// What the user does with the settings on the screens. This asks before a
// dangerous change. SettingsService has the settings, and doesn't ask.
export class EditService {
    private readonly _asking = new Set<FieldName>();
    // The dangerous changes that the user wants, from what to what
    private readonly _confirmed = new Map<FieldName, string>();
    // What selectUsualChannel() chose
    private _usualFunction: number | null = null;
    private readonly _confirmService = di(ConfirmService);
    private readonly _i18nService = di(I18nService);
    private readonly _preferenceService = di(PreferenceService);
    private readonly _settingsService = di(SettingsService);

    // Uses what was entered in a field. Text that can't be used stays, and the
    // field says why. Returns a remark for the user, an empty text, or null when
    // the user was asked and didn't want it.
    async commit(field: FieldName): Promise<string | null> {
        const { viewed } = this._settingsService.snapshot();
        const entry = viewed?.entries[field];

        // Opening the question leaves the field, which gets here again.
        if (!viewed || entry === undefined || this._asking.has(field)) {
            return '';
        }

        let next: Settings;

        try {
            next = enterText(viewed, field, entry);
        } catch (error) {
            if (error instanceof Problem) {
                return '';
            }

            throw error;
        }

        const risks =
            next === viewed.current
                ? []
                : changeRisks(viewed.original, next, field);
        // It may be gone after waiting for an answer. That happens when the
        // settings of another controller arrive.
        const isSame = () =>
            this._settingsService.snapshot().viewed?.entries[field] === entry;

        if (risks.length) {
            this._asking.add(field);

            try {
                const isSure = await this._confirmService.ask(
                    riskQuestion(
                        viewed,
                        next,
                        field,
                        risks,
                        this._preferenceService.temperatureUnit(),
                        this._text
                    ),
                    isSame
                );

                if (!isSame()) {
                    return '';
                }

                if (!isSure) {
                    this._settingsService.clearEntry(field);

                    return null;
                }

                this._confirmed.set(
                    field,
                    changeText(viewed.original, next, field)
                );
            } finally {
                this._asking.delete(field);
            }
        }

        this._settingsService.setText(field, entry);

        return roundingText(
            this._settingsService.snapshot().viewed!,
            field,
            entry,
            this._text
        );
    }

    // Returns false when the user wants to keep the changes.
    async discardAll(): Promise<boolean> {
        const count = editedFields(
            this._settingsService.snapshot().viewed
        ).length;
        const isSure =
            count > 0 &&
            (await this._confirmService.ask({
                action: this._text('changes.discard'),
                question: this._text('changes.discardQuestion'),
                title: countText(count, this._text),
            }));

        if (isSure) {
            this._settingsService.revert();
        }

        return isSure;
    }

    enter(field: FieldName, text: string) {
        this._settingsService.setEntry(field, text);
    }

    // The user was asked about exactly this change already.
    isConfirmed(from: Settings, to: Settings, field: FieldName) {
        return this._confirmed.get(field) === changeText(from, to, field);
    }

    // So that the controller uses the usual CAN channel again after the next write.
    // "earlier" are settings that it had, with the newest first. The page for writing
    // shows what that changes.
    selectUsualChannel(earlier: readonly Settings[]) {
        this._settingsService.showVehicle();
        this._usualFunction = usualFunction(earlier);
        this._settingsService.setText(CHANNEL_FIELD, `${this._usualFunction}`);
    }

    // The user said which controller this is, so now it is known what it had. This only
    // changes what the one above selected, and nothing that the user chose after it.
    updateUsualChannel(earlier: readonly Settings[]) {
        const { viewed } = this._settingsService.snapshot();
        const field = fields[CHANNEL_FIELD];

        if (
            viewed &&
            readField(viewed.current, field) === this._usualFunction &&
            readField(viewed.original, field) !== this._usualFunction
        ) {
            this.selectUsualChannel(earlier);
        }
    }

    undo(field: FieldName) {
        this._settingsService.revert(field);
    }

    private readonly _text: GetText = (id, values) =>
        this._i18nService.get(id, values);
}
