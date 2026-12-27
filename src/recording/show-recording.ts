import { GetText } from '../i18n/fill-text';
import { longTime, passedTime, shortTime } from '../controller/time-text';
import {
    Mark,
    recordingBytes,
    RecordingInfo,
    recordingWarnings,
} from './recording';

// Turns recordings into the texts of the screen.

export interface ShownRecording {
    details: string;
    id: number;
    inOtherTab: boolean;
    title: string;
    warnings: string[];
}

export interface ShownMark {
    id: number;
    note: string;
    time: string;
    undone: boolean;
}

// More space than this isn't interesting, and browsers make it up.
const megabytes = (bytes: number, text: GetText) =>
    text('capture.megabytes', {
        count: (bytes / 1e6).toLocaleString([], {
            maximumFractionDigits: bytes < 10e6 ? 1 : 0,
        }),
    });

export const recordingTime = (time: number) => ({
    date: new Date(time).toLocaleDateString(),
    time: shortTime(time),
});

export const warningTexts = (info: RecordingInfo, text: GetText) =>
    recordingWarnings(info).map((id) => text(`capture.warning.${id}`));

export const missingText = (
    { lost, lostUnknown, damaged }: RecordingInfo,
    text: GetText
) =>
    lostUnknown || damaged
        ? text('capture.missingUnknown', { count: lost.toLocaleString() })
        : lost.toLocaleString();

export const showRecording = (
    info: RecordingInfo,
    inOtherTab: boolean,
    text: GetText
): ShownRecording => ({
    details: text('capture.recordingDetails', {
        duration: passedTime((info.ended ?? info.saved) - info.started),
        frames: info.frames.toLocaleString(),
        size: megabytes(recordingBytes(info), text),
    }),
    id: info.id,
    inOtherTab,
    title: text('capture.recordingFrom', recordingTime(info.started)),
    warnings: [
        ...(info.unfinished ? [text('capture.cutOff')] : []),
        ...warningTexts(info, text),
    ],
});

export const spaceText = (
    all: RecordingInfo[],
    space: number | null,
    text: GetText
) => {
    const used = megabytes(
        all.reduce((sum, x) => sum + recordingBytes(x), 0),
        text
    );

    return space === null
        ? text('capture.spaceUnknown', { used })
        : text('capture.space', { left: megabytes(space, text), used });
};

// The newest first, because that is the one to write about
export const showMarks = (marks: Mark[], started: number, text: GetText) =>
    marks
        .map(({ mark, text: note, time, undone = false }): ShownMark => ({
            id: mark,
            note,
            time: text('capture.markTime', {
                passed: passedTime(time - started),
                time: longTime(time),
            }),
            undone,
        }))
        .reverse();
