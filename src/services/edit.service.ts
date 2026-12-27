import { changeRisks } from '../controller/risks';
import { ConfirmService } from './confirm.service';
import {
    countText,
    riskQuestion,
    roundingText,
} from '../controller/show-fields';
import { di } from 'fudgel';
import { editedFields, enterText } from '../controller/edits';
import { FieldName } from '../fields';
import { GetText } from '../i18n/fill-text';
import { I18nService } from '../i18n/i18n.service';
import { PreferenceService } from './preference.service';
import { Problem } from '../controller/problem';
import { Settings } from '../controller/field-values';
import { SettingsService } from './settings.service';

// What the user does with the settings on the screens. This asks before a
// dangerous change. SettingsService has the settings, and doesn't ask.
export class EditService {
    private readonly _asking = new Set<FieldName>();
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

    undo(field: FieldName) {
        this._settingsService.revert(field);
    }

    private readonly _text: GetText = (id, values) =>
        this._i18nService.get(id, values);
}
