import { GetText } from '../i18n/fill-text';
import { Count, longTime, showDate, showRounded } from '../i18n/format';
import {
    Mark,
    recordingBytes,
    RecordingInfo,
    recordingWarnings,
} from './recording';
import { passedTime } from '../controller/time-text';

// Turns recordings into the texts of the screen.

export interface ShownRecording {
    deleteDetails: string;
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

export const megabytes = (bytes: number, text: GetText) =>
    text('capture.megabytes', {
        count: showRounded(bytes / 1e6, bytes < 10e6 ? 1 : 0),
    });

export const recordingTime = (time: number) => ({
    date: showDate(time),
    time: longTime(time),
});

export const warningTexts = (info: RecordingInfo, text: GetText) =>
    recordingWarnings(info).map((id) => text(`capture.warning.${id}`));

export const missingText = (info: RecordingInfo, text: GetText) => {
    const { background, damaged, interrupted, lost, lostUnknown } = info;

    // Serial ports can lose something without anybody noticing.
    return background ||
        damaged ||
        interrupted ||
        lostUnknown ||
        info.sourceKind === 'usbSerial'
        ? text('capture.missingUnknown', { count: new Count(lost) })
        : `${new Count(lost)}`;
};

const durationAndFrames = (info: RecordingInfo) => ({
    duration: passedTime((info.ended ?? info.saved) - info.started),
    frames: new Count(info.frames),
});

export const resultTitle = (
    info: RecordingInfo,
    result: 'stored' | 'short',
    text: GetText
) =>
    result === 'stored' && !info.frames
        ? text('capture.result.empty')
        : text(`capture.result.${result}`, durationAndFrames(info));

// Which one it is, for the question before it is deleted
export const deleteDetails = (info: RecordingInfo, text: GetText) =>
    [
        text('capture.deleteDetails', {
            ...recordingTime(info.started),
            ...durationAndFrames(info),
        }),
        ...(info.exported
            ? []
            : [
                  text(
                      info.exported === undefined
                          ? 'capture.notExported'
                          : 'capture.changedSinceExport'
                  ),
              ]),
    ].join('. ');

// How many there are, for the question before all of them are deleted
export const deleteAllDetails = (all: RecordingInfo[], text: GetText) =>
    text('capture.deleteAllDetails', {
        count: new Count(all.length),
        unsaved: new Count(all.filter((x) => !x.exported).length),
    });

export const showRecording = (
    info: RecordingInfo,
    inOtherTab: boolean,
    text: GetText
): ShownRecording => ({
    deleteDetails: deleteDetails(info, text),
    details: text('capture.recordingDetails', {
        ...durationAndFrames(info),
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
