export interface Question {
    // The text of the button to do it
    action: string;
    // Such as the old and the new value
    details?: string;
    // Below the question, opens another page
    link?: { text: string; url: string };
    // Below the question
    note?: string;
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
    ask(question: Question, isNeeded = () => true): Promise<boolean> {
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
        return new Promise<boolean>((resolve) => {
            const dialog = Object.assign(
                document.createElement('confirm-dialog'),
                { question }
            );
            dialog.addEventListener('answer', (event) => {
                dialog.remove();
                resolve((event as CustomEvent<boolean>).detail);
            });
            document.body.append(dialog);
        });
    }
}
