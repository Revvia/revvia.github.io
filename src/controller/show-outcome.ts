import { CAN_BYTE, canText } from './can-setting';
import { readField, Settings } from './field-values';
import {
    countText,
    fieldLabel,
    optionText,
    showChange,
    showFieldNames,
    showValue,
} from './show-fields';
import {
    differentBytes,
    Differences,
    hasUnknownOf,
    isSameSettings,
} from './write-order';
import { FieldName, fields } from '../fields';
import { GetText } from '../i18n/fill-text';
import { learningPorts, mayRestart, selectsCanId } from './write-plan';
import { PAGES } from './protocol';
import {
    canAccept,
    ControllerRecord,
    deviations,
    hasAny,
    isAnother,
    isFactory,
    isInVain,
    isLearning,
    isLimited,
    isOpen,
    isWaiting,
    mayBeLearned,
    writeTask,
    WriteVerdict,
    writeVerdict,
} from './write-state';
import { arrow, isolate } from '../i18n/format';
import { dayTime } from './time-text';
import { TemperatureUnit } from './temperature';
import type { Backup } from '../services/write-store';
import type { WriteState } from '../services/write.service';

// Turns what is known about a controller into the texts and the buttons of the page
// for writing. Everything here is a pure function.

// The language file has "write.button.<id>".
export type WriteButton =
    // Keep what the controller has
    | 'accept'
    // Compare, and go on without a proof of a restart
    | 'anyway'
    // Open the settings from before
    | 'base'
    | 'close'
    // Read and compare
    | 'compare'
    | 'connect'
    // It is this controller after all.
    | 'isSame'
    | 'report'
    // Restart the controller, and compare
    | 'restart'
    // Compare after the user turned it off and on
    | 'restarted'
    // Open what it should have
    | 'wanted';

export interface WriteOutcome {
    buttons: WriteButton[];
    details: string[];
    // It worked, and the user has nothing to do on this page any more.
    isDone: boolean;
    // How others repaired one in the factory mode may help.
    isFactory: boolean;
    level: 'ok' | 'problem' | 'warning';
    // What the user can do instead of the steps
    others: string[];
    // The button for the next step. Null when that isn't on this page, such as
    // turning the vehicle off, or when the user has to choose.
    primary: WriteButton | null;
    // What to do now, in this order
    steps: string[];
    title: string;
    // What isn't as it should be. It is also in the details.
    values: string[];
}

// What is different for each verdict
interface Texts {
    details: (string | false)[];
    // Usually a warning
    level?: WriteOutcome['level'];
    others?: (string | false)[];
    steps: (string | false)[];
}

// More of them would hide the rest.
const MAX_VALUES = 8;

// Such as "Deceleration rate" or "32 changes"
export const whatText = (
    names: readonly FieldName[] | null,
    text: GetText,
    label = (name: FieldName) => fieldLabel(name, text)
) => {
    if (!names) {
        return text('write.everything');
    }

    if (names.length > 2) {
        return countText(names.length, text);
    }

    return names.length
        ? names.map(label).join(', ')
        : text('write.withoutField');
};

// The same with the values, such as "Deceleration rate: 3 → 4"
export const changesText = (
    { before, fields: names, sent }: Backup,
    temperatureUnit: TemperatureUnit,
    text: GetText
) =>
    whatText(
        names,
        text,
        before
            ? (x) => {
                  const { from, label, to } = showChange(
                      { current: sent, entries: {}, original: before },
                      x,
                      temperatureUnit,
                      text
                  );

                  return text('write.valueNow', {
                      field: label,
                      value: `${isolate(from)} ${arrow()} ${isolate(to)}`,
                  });
              }
            : undefined
    );

// It has the value from before the write.
const isStillOld = ({ base, now }: ControllerRecord, name: FieldName) =>
    !!base && readField(base, fields[name]) === readField(now!, fields[name]);

// "Charging current limit: still 120 A. It should be 140 A."
export const showDeviations = (
    record: ControllerRecord,
    { bytes, fields: names }: Differences,
    temperatureUnit: TemperatureUnit,
    text: GetText
) => {
    const { now, wanted } = record;
    const unknown = bytes.filter((x) => x !== CAN_BYTE);

    return [
        ...names.slice(0, MAX_VALUES).map((x) => {
            const value = (settings: Settings) =>
                showValue(settings, x, temperatureUnit, text);

            return text(
                isStillOld(record, x) ? 'write.stillOld' : 'write.isOther',
                {
                    field: fieldLabel(x, text),
                    now: value(now!),
                    wanted: value(wanted),
                }
            );
        }),
        ...(names.length > MAX_VALUES
            ? [
                  text('write.alsoOther', {
                      fields: showFieldNames(names.slice(MAX_VALUES), text),
                  }),
              ]
            : []),
        ...(bytes.includes(CAN_BYTE)
            ? [
                  text('write.canOther', {
                      now: canText(now!, text),
                      wanted: canText(wanted, text),
                  }),
              ]
            : []),
        ...(unknown.length
            ? [text('write.otherBytes', { bytes: unknown.join(', ') })]
            : []),
    ];
};

// "Charging current limit: 120 A", as the controller has it
const showNow = (
    { now }: ControllerRecord,
    { bytes, fields: names }: Differences,
    temperatureUnit: TemperatureUnit,
    text: GetText
) =>
    [
        ...names.map((x) =>
            text('write.valueNow', {
                field: fieldLabel(x, text),
                value: showValue(now!, x, temperatureUnit, text),
            })
        ),
        ...(bytes.includes(CAN_BYTE)
            ? [
                  text('write.valueNow', {
                      field: text('write.canSettings'),
                      value: canText(now!, text),
                  }),
              ]
            : []),
        ...(bytes.some((x) => x !== CAN_BYTE)
            ? [text('write.unknownData')]
            : []),
    ].join(', ');

// If the page for writing can change something of it after reading. The model
// number never, and data without a known meaning only when it was there before.
const canWriteAgain = (record: ControllerRecord) => {
    const { bytes, fields: names } = deviations(record);

    return (
        names.some((x) => x !== 'model') ||
        bytes.includes(CAN_BYTE) ||
        (bytes.length > 0 &&
            !!record.base &&
            hasUnknownOf(record.wanted, [record.base]))
    );
};

export const writeOutcome = (
    {
        backups = [],
        contact,
        failure,
        isAsked = false,
        isConnected,
        isOutdated = false,
        isStored,
        needsProof = true,
        record,
    }: Pick<WriteState, 'contact' | 'failure' | 'isStored' | 'record'> & {
        // With the values of the last write
        backups?: readonly Backup[];
        // The page asks if this is the one that is connected.
        isAsked?: boolean;
        isConnected: boolean;
        // The settings that this app has aren't the ones that were compared.
        isOutdated?: boolean;
        // Otherwise nobody has to wait before turning it on again.
        needsProof?: boolean;
    },
    temperatureUnit: TemperatureUnit,
    text: GetText
): WriteOutcome | null => {
    if (!record) {
        return null;
    }

    const { accepted, base, fault, faultStays, isRestarted, now } = record;
    const { arrived, confirmed, isBack, left, pages } = record.write;
    const names = record.write.fields;
    const verdict = writeVerdict(record);
    const different = deviations(record);
    const values = showDeviations(record, different, temperatureUnit, text);
    const learning = isLearning(record);
    // Everything that is written now would go to another one.
    const isOther = isAnother(contact, record);
    const isRight =
        [
            'kept',
            'learned',
            'memory',
            'stored',
            'unchecked',
            'unproven',
        ].includes(verdict) && !hasAny(different);
    const time = dayTime(record.write.time);
    const backup = backups.find(
        (x) => x.controller === record.id && x.time === record.write.time
    );
    const what = backup
        ? changesText(backup, temperatureUnit, text)
        : whatText(names, text);
    const was = text(
        isRight && !hasAny(accepted) ? 'write.written' : 'write.sent',
        { time, what }
    );
    const readTime = dayTime(record.readTime);
    const isInterrupted = pages < PAGES;
    const parts = text('write.pages', { count: pages, total: PAGES });
    const doNotDrive = text(
        isOther ? 'write.step.doNotDriveThat' : 'write.step.doNotDrive'
    );
    const stopLearning = learning && text('write.step.learning');
    const setPortBack =
        learning &&
        text('write.step.learningPort', {
            ports: learningPorts(record.wanted)
                .map((x) => {
                    const old = record.portsBefore[x];
                    const port = showFieldNames([x], text);

                    return old === undefined
                        ? port
                        : text('write.valueNow', {
                              field: port,
                              value: optionText(x, old, text),
                          });
                })
                .join(', '),
        });
    const accept = hasAny(accepted) && [
        text('write.accepted.details', {
            fields: showNow(record, accepted, temperatureUnit, text),
        }),
    ];
    const leftOut = hasAny(left) && [
        text('write.left.details', {
            fields: now ? showNow(record, left, temperatureUnit, text) : '',
        }),
    ];
    // What was to be changed, and has the new value
    const count = names?.filter((x) => !different.fields.includes(x)).length;
    const mayMoveCanId =
        selectsCanId(record.wanted) ||
        !base ||
        selectsCanId(base) ||
        differentBytes(base, record.wanted).includes(CAN_BYTE);
    const isWritable = canWriteAgain(record);
    // It is no way back when it is there already, or when going back is what was
    // written.
    const hasBase =
        !!base &&
        !isBack &&
        !isSameSettings(base, record.wanted) &&
        (record.isUnread || !now || !isSameSettings(base, now));
    const common = [
        was,
        ...(accept || []),
        ...(leftOut || []),
        // After a restart, it doesn't matter any more how the write went.
        isRight &&
            !isRestarted &&
            isInterrupted &&
            text('write.interrupted', { count: pages, total: PAGES }),
        isRight &&
            !isRestarted &&
            !isInterrupted &&
            !confirmed &&
            verdict !== 'unproven' &&
            text('write.notConfirmed'),
    ];
    const waits = isWaiting(record);
    const isStuck = isInVain(record);
    const mayBeFactory = isFactory(record);
    // Going back would not work either.
    const isBroken = faultStays || mayBeFactory;
    const stop = text(
        mayBeFactory
            ? 'write.step.factory'
            : !faultStays && isLimited(record)
              ? 'write.step.limited'
              : 'write.step.stop'
    );
    const counts = [
        !!names &&
            count! < names.length &&
            text('write.count', { count: count!, total: names.length }),
        isInterrupted && parts,
        ...values,
        ...(leftOut || []),
    ];
    const faultText =
        fault === null
            ? text('write.noMemoryState')
            : fault &&
              text(faultStays ? 'write.failed.details' : 'write.fault9');
    const isChoice = !isStuck && mayBeLearned(record);
    // Something was right before, or has a value that this one never had.
    const mayBeOther =
        arrived || different.fields.some((x) => !isStillOld(record, x));
    // The other cases need a real restart, or something else first.
    const canGoOn =
        isConnected &&
        !isAsked &&
        isRight &&
        !isRestarted &&
        !isInterrupted &&
        !learning &&
        !mayBeFactory &&
        verdict !== 'unproven';
    // The fault shows that it didn't restart, or nobody told it to. After it was
    // silent, it was probably turned off and on. Nobody has to say so.
    const isRestartDue =
        !isRestarted &&
        contact.id === record.id &&
        (fault === true || !record.write.isReset);
    const connect = !isConnected && text('write.step.connect');
    const rightDetails = text(
        hasAny(accepted) || hasAny(left)
            ? 'write.stored.others'
            : 'write.stored.details'
    );
    const restart = [
        stopLearning,
        text(
            learning
                ? 'write.step.learningRestart'
                : needsProof
                  ? 'write.step.restart'
                  : 'write.step.restartNow'
        ),
    ];

    const canRestart = isConnected && !isAsked && mayRestart(null, record);

    const texts: Record<WriteVerdict, () => Texts> = {
        failed: () => ({
            details: [was, text('write.failed.details'), ...(accept || [])],
            level: 'problem',
            steps: [doNotDrive, stopLearning, text('write.step.repair')],
        }),
        kept: () => ({
            details: [
                ...common,
                text('write.kept.details', { time: readTime }),
            ],
            level: 'ok',
            steps: learning ? [stopLearning, setPortBack] : [],
        }),
        learned: () => ({
            details: [
                ...common,
                text('write.learned.details', {
                    values: showNow(
                        record,
                        { bytes: [], fields: record.learned },
                        temperatureUnit,
                        text
                    ),
                }),
            ],
            steps: learning ? [stopLearning, setPortBack] : [],
        }),
        memory: () => ({
            details: isRight
                ? [...common, text('write.memory.details')]
                : [was, text('write.waits'), ...counts, faultText],
            steps: [
                // When it is right, this is what every write does before a restart.
                !isRight && doNotDrive,
                !isRight && mayBeOther && text('write.step.wrongOne'),
                ...restart,
                connect,
                needsProof && text('write.step.checkMemory'),
                text('write.step.memoryStays'),
            ],
        }),
        // Whatever was read says nothing.
        mixed: () => ({
            details: [was, text('write.mixed.details')],
            level: 'problem',
            steps: [
                doNotDrive,
                canRestart && text('write.step.restartButton'),
                ...restart,
                connect,
                text('write.step.checkMemory'),
            ],
        }),
        old: () => ({
            details: [
                was,
                text(isRestarted ? 'write.old.kept' : 'write.old.details'),
                text(
                    waits && !isInterrupted
                        ? 'write.old.waits'
                        : arrived
                          ? 'write.old.lost'
                          : isInterrupted
                            ? 'write.old.interrupted'
                            : 'write.old.refused'
                ),
                faultText,
            ],
            others: [!isRestarted && !waits && text('write.step.tryAgain')],
            steps: isRestarted
                ? [stopLearning, isStuck ? stop : text('write.step.oldAgain')]
                : [
                      doNotDrive,
                      ...restart,
                      connect,
                      needsProof && text('write.step.checkOld'),
                  ],
        }),
        otherData: () => ({
            details: [
                ...common,
                text('write.otherData.details'),
                ...values,
                text('write.otherData.meaning'),
            ],
            others: [
                hasBase && text('write.step.restore'),
                text('write.step.report'),
            ],
            steps: [stopLearning, text('write.step.keepOther'), setPortBack],
        }),
        partly: () => ({
            details: [was, ...counts, faultText],
            level: 'problem',
            others: [
                hasBase && !isBroken && text('write.step.restore'),
                (isStuck || (isWritable && !isChoice)) &&
                    text('write.step.accept'),
                !base && !isBroken && text('write.step.noBackup'),
            ],
            steps: [
                doNotDrive,
                stopLearning,
                connect,
                mayBeOther && text('write.step.wrongOne'),
                isStuck
                    ? stop
                    : text(
                          isChoice
                              ? 'write.step.maybeLearned'
                              : isWritable
                                ? 'write.step.writeAgain'
                                : 'write.step.keep'
                      ),
                faultStays && text('write.step.repair'),
                different.fields.includes('model') && text('write.step.model'),
            ],
        }),
        // What is read before a restart can be what was sent, also when nothing of
        // it was stored. So this isn't green.
        stored: () => ({
            details: [...common, rightDetails, text('write.stored.unproven')],
            steps: learning
                ? [...restart, setPortBack]
                : [
                      text(
                          needsProof
                              ? 'write.step.restartToUse'
                              : 'write.step.restartNow'
                      ),
                      connect,
                      needsProof && text('write.step.checkAgain'),
                      mayMoveCanId && text('write.step.canId'),
                  ],
        }),
        unchecked: () => ({
            details: [...common, rightDetails, text('write.noMemoryState')],
            steps: [
                ...restart,
                connect,
                needsProof && text('write.step.checkAgain'),
            ],
        }),
        unproven: () => ({
            details: [...common, rightDetails],
            level: isRestartDue || fault === true ? 'warning' : 'ok',
            steps: [isRestartDue && text('write.step.restartNow')],
        }),
        unknown: () => {
            // Everything was sent to a controller that didn't answer before.
            const isBlind = !names && !isInterrupted;

            return {
                details: [
                    text('write.started', { time, what }),
                    text(
                        isBlind
                            ? 'write.unknown.blind'
                            : 'write.unknown.details'
                    ),
                    parts,
                    fault === true && text('write.fault9'),
                ],
                level: 'problem',
                others: [
                    text(isBlind ? 'write.step.blindHelp' : 'write.step.blind'),
                ],
                steps: isBlind
                    ? [
                          doNotDrive,
                          ...restart,
                          connect,
                          needsProof && text('write.step.compareAfter'),
                      ]
                    : [
                          doNotDrive,
                          stopLearning,
                          text('write.step.keepOn'),
                          connect,
                          text('write.step.compare'),
                          text('write.step.power'),
                      ],
            };
        },
    };
    const { details, level = 'warning', others = [], steps } = texts[verdict]();
    const isTexts = (x: (string | false)[]) => x.filter((y) => y !== false);
    const task = writeTask(record);
    // The settings from before would undo what was learned, and the others would
    // start it again.
    const canOpen = !learning || level === 'problem';
    const isOpenable = {
        base: hasBase && canOpen,
        wanted:
            canOpen &&
            ((verdict === 'old' && !waits) ||
                verdict === 'unknown' ||
                (['otherData', 'partly'].includes(verdict) && isWritable)),
    };
    const order: Record<WriteVerdict, WriteButton[]> = {
        failed: ['compare', 'base'],
        kept: ['close', 'compare', 'base'],
        learned: ['compare'],
        memory: ['restarted', 'compare', 'anyway', 'base'],
        mixed: ['restart', 'restarted'],
        old: isRestarted
            ? ['wanted', 'compare']
            : ['restarted', 'compare', 'wanted'],
        otherData: ['accept', 'compare', 'wanted', 'base'],
        partly:
            isWritable && !isChoice && !isStuck
                ? ['wanted', 'base', 'accept', 'compare']
                : ['accept', 'wanted', 'base', 'compare'],
        stored: ['restarted', 'compare', 'anyway', 'base'],
        unchecked: ['restarted', 'compare', 'anyway', 'base'],
        unproven: ['close', 'compare', 'base'],
        unknown: ['compare', 'restarted', 'wanted', 'base'],
    };
    const isOld = isOutdated || isAsked;
    const isRightNow = verdict === 'stored' || verdict === 'kept';
    const isMatch = isRightNow || verdict === 'unproven';
    // It worked, and nothing since then says otherwise. So nobody needs help, and the
    // report is also on the File tab.
    const isSuccess = isMatch && !isOld && !failure && !learning;
    // Then comparing again finds nothing new. "stored" has a button for after the restart.
    const isFinished = isSuccess && (isRightNow || !(isRestartDue || fault));
    const isPossible: Partial<Record<WriteButton, boolean>> = {
        accept: canAccept(record),
        anyway: canGoOn,
        // First the question has to be answered.
        compare: isConnected && !isAsked && !isFinished,
        restart: canRestart,
        restarted: isConnected && !isAsked,
        ...isOpenable,
    };
    // What the next step needs. Before a restart, that is at the vehicle.
    const next: Partial<Record<WriteVerdict, WriteButton>> = {
        kept: learning ? undefined : 'close',
        mixed: 'restart',
        old: isRestarted ? (isStuck ? 'report' : 'wanted') : undefined,
        partly: isStuck
            ? 'report'
            : isChoice
              ? undefined
              : isWritable
                ? 'wanted'
                : 'accept',
        unproven: 'close',
        unknown: !names && pages === PAGES ? undefined : 'compare',
    };
    const buttons: WriteButton[] = isOther
        ? ['isSame']
        : [
              ...(isConnected || verdict === 'kept' || verdict === 'unproven'
                  ? []
                  : (['connect'] as const)),
              ...(next[verdict] === 'report' ? (['report'] as const) : []),
              ...order[verdict].filter((x) => isPossible[x] ?? true),
          ];

    for (const x of ['report', 'close'] as const) {
        // After "mixed", nothing can be written before a restart, and this says how
        // to do it.
        const isLeftOut =
            x === 'close' ? verdict === 'mixed' && !isOther : isSuccess;

        if (!buttons.includes(x) && !isLeftOut) {
            buttons.push(x);
        }
    }

    const wantedButton =
        !isConnected && (isOld || !['kept', 'unproven'].includes(verdict))
            ? 'connect'
            : isOld && verdict !== 'partly'
              ? 'compare'
              : (next[verdict] ?? null);
    const primary =
        !isAsked && wantedButton && buttons.includes(wantedButton) && !isOther
            ? wantedButton
            : null;

    // Nothing is green next to something that went wrong now.
    const isGreen =
        level === 'ok' &&
        !failure &&
        !isOld &&
        isStored &&
        !learning &&
        !hasAny(left);
    // Also when the memory fails
    const isOldAgain =
        verdict === 'old' ||
        (verdict === 'partly' &&
            faultStays &&
            !!base &&
            isSameSettings(base, now!));
    // What was found out before may not be true any more.
    const isEarlier = level !== 'problem' && (isOld || !!failure);
    const title =
        isEarlier && (isMatch || isOld)
            ? text('write.earlier', { time: readTime })
            : isMatch && hasAny(left)
              ? text('write.verdict.left')
              : isRightNow && hasAny(accepted)
                ? text(`write.verdict.${verdict}Accepted`)
                : isRightNow && isBack
                  ? text(`write.verdict.${verdict}Back`)
                  : isOldAgain
                    ? text(arrived ? 'write.verdict.lost' : 'write.verdict.old')
                    : text(`write.verdict.${verdict}`);

    return {
        buttons,
        details: isTexts([
            !isStored && text('write.notStored'),
            failure?.id === 'interrupted' && failure.text,
            ...details,
            mayBeFactory && !isRestarted && text('write.factory.sent'),
            isEarlier &&
                (isMatch || isOld) &&
                text(
                    isOutdated
                        ? 'write.earlier.different'
                        : 'write.earlier.details',
                    { time: readTime }
                ),
        ]),
        isDone:
            (verdict === 'kept' || verdict === 'unproven') &&
            !failure &&
            !learning &&
            !isRestartDue,
        isFactory: mayBeFactory && level !== 'ok',
        level: level === 'ok' && !isGreen ? 'warning' : level,
        others: isOther || isOld ? [] : isTexts(others),
        primary,
        steps: isTexts(
            isAsked || (isOther && (task || isOpen(record)))
                ? [
                      isOpen(record) && doNotDrive,
                      stopLearning,
                      text(
                          isAsked
                              ? 'write.cannot.which'
                              : 'write.step.connectThat'
                      ),
                  ]
                : isOutdated && level !== 'problem'
                  ? [stopLearning, connect, text('write.step.compare')]
                  : [...steps, canGoOn && text('write.step.anyway')]
        ),
        title,
        values,
    };
};
