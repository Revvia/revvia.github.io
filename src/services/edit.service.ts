import { changeRisks, RiskId } from '../controller/risks';
import { ConfirmService } from './confirm.service';
import {
    countText,
    riskQuestion,
    roundingText,
} from '../controller/show-fields';
import { di } from 'fudgel';
import { editedFields, enterText } from '../controller/edits';
import { FieldName, fields, portOptions, portProgram } from '../fields';
import { GetText } from '../i18n/fill-text';
import { I18nService } from '../i18n/i18n.service';
import { PreferenceService } from './preference.service';
import { Problem } from '../controller/problem';
import { readField, Settings } from '../controller/field-values';
import { SettingsService } from './settings.service';
import { CHANNEL_FIELD, usualFunction } from '../controller/can-channel';

// For a port, this also has the function that it had before. Without it, a yes
// would also count for another controller whose port has that function already.
const changeText = (from: Settings, to: Settings, field: FieldName) => {
    const program = portProgram(field);

    return JSON.stringify([
        field,
        readField(from, fields[field]),
        readField(to, fields[field]),
        program && readField(from, fields[program]),
    ]);
};

// What the user does with the settings on the screens. This asks before a
// dangerous change. SettingsService has the settings, and doesn't ask.
export class EditService {
    private readonly _asking = new Set<FieldName>();
    // What the user agreed to, for every change. What a warning is about also
    // depends on other settings, such as a limit.
    private readonly _confirmed = new Map<string, Set<RiskId>>();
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

                // Options that were changed before the function of a port have
                // the same dangers now, and the user just read about them.
                for (const name of [field, ...portOptions(field)]) {
                    this._confirm(viewed.original, next, name, risks);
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

    // The user agreed to everything that is dangerous about this change.
    isConfirmed(from: Settings, to: Settings, field: FieldName) {
        const known = this._confirmed.get(changeText(from, to, field));

        return changeRisks(from, to, field).every((x) => known?.has(x));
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

    private _confirm(
        from: Settings,
        to: Settings,
        field: FieldName,
        risks: RiskId[]
    ) {
        const change = changeText(from, to, field);
        const known = this._confirmed.get(change) ?? [];
        this._confirmed.set(change, new Set([...known, ...risks]));
    }

    private readonly _text: GetText = (id, values) =>
        this._i18nService.get(id, values);
}
