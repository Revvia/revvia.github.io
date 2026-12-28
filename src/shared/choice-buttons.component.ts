import { Component, css, emit, html } from 'fudgel';

export interface Choice {
    id: string;
    label: string;
}

// A few buttons, of which one is chosen. Sends a "choose" event with the ID.
@Component('choice-buttons', {
    attr: ['label'],
    prop: ['choices', 'disabled', 'selected'],
    style: css`
        .choices {
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem;
        }

        .selected {
            background-color: var(--active-background-color);
            border-color: var(--link-color);
            box-shadow: inset 0 0 0 2px var(--link-color);
            font-weight: bold;
        }
    `,
    template: html`
        <div class="choices" role="group" aria-label="{{label}}">
            <button
                *for="choice of choices track choice.id"
                class="{{choice.id === selected ? 'selected' : ''}}"
                aria-pressed="{{choice.id === selected ? 'true' : 'false'}}"
                .disabled="disabled"
                @click="choose(choice.id)"
            >
                <bdi>{{choice.label}}</bdi>
            </button>
        </div>
    `,
})
export class ChoiceButtonsComponent {
    choices: Choice[] = [];
    disabled = false;
    label = '';
    selected = '';

    choose(id: string) {
        emit(this as any, 'choose', id);
    }
}
