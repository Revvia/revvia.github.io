// "other" is the button of that name.
export type Answer = boolean | 'other';

export interface Question {
    // The text of the button to do it
    action: string;
    // The text of the button not to do it, instead of the usual one
    cancel?: string;
    // Such as the old and the new value
    details?: string;
    // Below the question, opens another page
    link?: { text: string; url: string };
    // Below the question
    note?: string;
    // The text of one more button, for another way to do it
    other?: string;
    // Can have more than one line
    question: string;
    title: string;
    // How many seconds the button to do it can't be used
    wait?: number;
    // Above everything else, for what can hurt somebody
    warning?: string;
}

// Asks before something that is dangerous or can't be undone. One question at a
// time, the others wait.
export class ConfirmService {
    private _last: Promise<unknown> = Promise.resolve();

    // Resolves to false when the user doesn't want it, and also when it isn't
    // needed any more once it would be asked.
    async ask(question: Question, isNeeded = () => true): Promise<boolean> {
        return (await this.choose(question, isNeeded)) === true;
    }

    // The same with one more button
    choose(question: Question, isNeeded = () => true): Promise<Answer> {
        const answer = this._last
            // Leaving a field can be the reason for asking. The dialog has to
            // open after the focus moved, to give it back to the right place.
            .then(() => new Promise((resolve) => setTimeout(resolve)))
            .then(() => isNeeded() && this._show(question));
        this._last = answer.catch(() => {});

        return answer;
    }

    // When there is no open question any more
    async closed() {
        await this._last;
    }

    private _show(question: Question) {
        return new Promise<Answer>((resolve) => {
            const dialog = Object.assign(
                document.createElement('confirm-dialog'),
                { question }
            );
            dialog.addEventListener('answer', (event) => {
                dialog.remove();
                resolve((event as CustomEvent<Answer>).detail);
            });
            document.body.append(dialog);
        });
    }
}
