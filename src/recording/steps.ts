// The guided steps. Each start and end is a mark. The language file has
// "capture.step.<id>" and "capture.stepHelp.<id>" for each step, and
// "capture.quickMark.<id>" for each mark in it.

export interface GuidedStep {
    id: string;
    // Buttons for marks that already have a note
    marks: string[];
    // Revvia has to be connected to the controller.
    needsController?: boolean;
    // Revvia must not be connected to it.
    needsQuiet?: boolean;
    // It ends by itself after this many seconds.
    seconds?: number;
}

export const guidedSteps: GuidedStep[] = [
    { id: 'quiet', marks: [], needsQuiet: true, seconds: 60 },
    { id: 'actions', marks: ['brake', 'mode', 'battery'] },
    // This one ends when the settings were read.
    { id: 'settings', marks: [], needsController: true },
    { id: 'live', marks: [], needsController: true, seconds: 60 },
    { id: 'program', marks: [] },
];
