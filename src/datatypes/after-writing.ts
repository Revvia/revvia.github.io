// What happens after settings were written to the controller. The language file has
// "settings.afterWriting.<value>".
export enum AfterWriting {
    // The app restarts the controller and compares.
    RESTART = 'restart',
    // The user decides each time.
    ASK = 'ask',
}
