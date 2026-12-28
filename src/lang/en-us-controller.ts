import type { LanguageData } from '../i18n/languages';

// Text for the controller page: settings, ports, live data and faults.
export const enUSController: LanguageData = {
    'controller.title': 'Controller',
    'controller.editing':
        'Changes stay in the app until you write them or save a file.',
    'controller.original': 'Original software:',
    'controller.raw': 'Stored as',
    'controller.unknownValue': 'Unknown',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'Offline',
    'state.connecting': 'Connecting',
    'state.reconnecting': 'Reconnecting',
    'state.reading': 'Reading',
    'state.noAnswer': 'No answer',
    'state.live': 'Live',
    'state.paused': 'Paused',
    'state.writing': 'Writing',
    'state.comparing': 'Comparing',
    'state.remote': 'Remote control',
    'header.connection': 'Connection:',
    'header.fault': 'Fault. Show it on the dashboard.',

    // Buttons
    'action.cancel': 'Cancel',
    'action.close': 'Close this message',
    'action.closeFile': 'Close File',
    'action.connect': 'Connect',
    'action.disconnect': 'Disconnect',
    'confirm.wait': 'The button to go on can be used after {count} seconds.',
    'confirm.left': 'The button to go on can be used in {count} s.',
    'confirm.ready': 'The button to go on can be used now.',
    'action.keep': 'Cancel',
    'action.reconnect': 'Reconnect',
    'action.showFaults': 'Show',
    'action.showVehicle': "Show the Controller's Settings",
    'action.showWrite': 'Show',
    'action.tryAgain': 'Try Again',

    // Changing settings
    'edit.onlyFits':
        'That is only what can be stored. No source says which values are safe.',
    'edit.range': '{min} to {max}',
    'edit.riskAction': 'Change It',
    'edit.riskNote':
        'This does not change the controller yet. You write all changes together later.',
    'edit.rounded':
        'The controller can not store {typed} exactly. It will be {stored}.',
    'edit.still': 'Not used, still {value}',
    'edit.undo': 'Undo',
    'edit.undoField': 'Undo: {field}',
    'edit.unlimited':
        'Limits are not known. Be careful with values far from the original.',
    'edit.was': 'Changed, was {value}',

    // The icons next to settings. Screen readers say these, too.
    'info.more': 'What does this mean?',
    'info.plain': 'What it does',
    'info.careful': 'What it does, and what to be careful about',
    // Titles of the warnings in the explanations. The texts are "risk.<id>".
    'careful.any': 'Be careful',
    'careful.higher': 'Be careful with higher values',
    'careful.lower': 'Be careful with lower values',
    'careful.on': 'Be careful when turning this on',
    'careful.off': 'Be careful when turning this off',

    // The list of all changes
    'changes.back': 'Back to the Settings',
    'changes.dangerous': 'Dangerous.',
    'changes.discard': 'Discard All',
    'changes.discardQuestion':
        'Discard all changes and go back to the settings that were read or opened?',
    'changes.inController':
        "You also have changes to the controller's settings. They are not in the controller.",
    'changes.inControllerMaybe':
        "You also have changes to the controller's settings. They may be in the controller.",
    'changes.inFile': 'You also have changes to the opened file.',
    'changes.many': '{count} changes',
    'changes.maybeInController': '{changes}, may be in the controller',
    'changes.none': 'There are no changes.',
    'changes.notWritten':
        'Only in the app so far. The next page asks you to confirm before writing.',
    'changes.notInController': '{changes}, not in the controller',
    'changes.one': '1 change',
    'changes.review': 'Review',
    'changes.show': 'Show',
    'changes.some': '{count} of {total} changes',
    'changes.title': 'Review Changes',
    'changes.to': 'changes to',
    'changes.unused': 'Not used yet.',
    'changes.write': 'Write to the Controller ...',

    // Writing to the controller
    'write.title': 'Write to the Controller',
    'write.untested':
        'Writing has not been tried on a real controller yet, only on a simulated one. Do not rely on it.',
    'write.help':
        'Only these settings change. Revvia reads again, stores a backup, writes and compares.',
    'write.paused':
        'Live data is stopped, so settings are not read. Start it to go on.',
    'write.source': 'From a controller with: {source}',
    'write.summary': '{count}. Boxes to tick in this list: {needed}.',
    'write.allKnown':
        'All settings are sent. Compared to what was read from this controller, {time}: {changes}',
    'write.allUnknown': 'All settings are sent. What changes is not known',
    'write.allUnknownEdited':
        'All settings are sent. What changes is not known. Your own changes: {changes}',
    'write.offline': 'Connect to the controller first.',
    'write.repairLink':
        'How others repaired a controller that keeps no settings',
    'write.cannot.noChanges': 'There are no changes to write.',
    'write.onlyLeftOut':
        'Nothing else is different. Tick the box above to write that.',
    'write.cannot.noController':
        'The settings of the controller are not known yet. They are read as soon as it answers.',
    'write.cannot.noSettings': 'There are no settings to write.',
    'write.cannot.otherModel':
        'These settings are from another controller model and can not be written to this one.',
    'write.cannot.unused': 'An entry can not be used. Finish or undo it first.',
    'write.cannot.which': 'First say above which controller this is.',
    'write.calibration':
        'Also write the calibration: {fields}. It belongs to one controller, and these settings may be from another one.',
    'write.calibrationBack':
        'Also write back the calibration: {fields}. It was read from this controller before.',
    'write.can':
        'Also write the CAN bus settings: probably {can}. If wrong, no CAN adapter may reach the controller any more.',
    'write.origin.backup':
        'Read from this controller before. All differences are written back, also the calibration.',
    'write.origin.wanted':
        'What this controller should have. It was sent, but maybe it was never in the controller.',
    'write.origin.otherBackup':
        'Read with this device, but maybe from another controller. Calibration and CAN bus settings stay as they are, unless you choose otherwise.',
    'write.origin.file':
        'It is not known which controller these are from. Calibration and CAN bus settings stay as they are, unless you choose otherwise.',
    'write.blindOrigin.backup':
        'Read with this device, but maybe from another controller. Everything is sent, also calibration and CAN bus settings, which belong to one controller.',
    'write.blindOrigin.file':
        'It is not known which controller these are from. Everything is sent, also calibration and CAN bus settings, which belong to one controller.',
    'write.edited': 'Your change. Before: {value}',
    'write.unknownStays':
        'Data without a known meaning is also different. It is not written.',
    'write.unknownBlind':
        'One exception: data without a known meaning is sent as this controller had it before, not as in these settings.',
    'can.setting': 'channel {id}, {speed} (number {raw})',
    'can.automatic': 'channel {id}, automatic speed (number {raw})',
    'write.unusual':
        'Revvia would not allow this value, or does not know what it does. The file may be damaged.',
    'write.riskAbove': 'Risk: explained further up.',
    'write.tick': 'I want this change',
    'write.tickField': 'I want this change: {field}',
    'write.checks': 'Before writing',
    'write.tickedAgain':
        'The settings were read again and are the same. Only confirm these again.',
    'write.tabs':
        'Close all other tabs and windows of Revvia. An older version there does not know that it has to wait.',
    'write.noLocks':
        'This browser can not stop other tabs of Revvia from sending during the write. They must be closed.',
    'write.missingOne': '1 box is not ticked.',
    'write.missingMany': '{count} boxes are not ticked.',
    'write.showMissing': 'Go to the First',
    'write.check.canSetting':
        'This is probably the CAN bus setting. It changes from {from} to {to}. After that, a CAN adapter may not reach the controller.',
    'write.check.fault':
        'The controller reports: {faults}. It may store the settings wrong or not at all, or the motor may turn when it should not. ("Writing to memory" is normal between a write and a restart, so restart first.) I want to write anyway.',
    'write.check.backup':
        'There is no new backup. What the controller has now can be lost for good.',
    'write.check.canId':
        'A port selects a CAN ID. This adapter may not reach the controller after that.',
    'write.check.learning':
        'Self-learning is on, so the motor may turn by itself at the next start. The motor is mounted firmly, and nobody is near the wheel.',
    'write.check.sameInFile':
        '{values} The file has the same as the controller. I want to keep that.',
    'write.check.oldFunction': '{ports} I want the new functions.',
    'write.check.otherModel':
        'Model number {now} in the controller, {other} in these settings. Some software changes unknown numbers. I am sure that the settings are for this controller.',
    'write.check.otherModelStays':
        'Model number {now} in the controller, {other} in these settings. It is not written. I am sure that the settings are for this controller.',
    'write.oldFunction':
        '{port} was "{old}" before self-learning, and becomes "{new}".',
    'write.check.otherVersion':
        'The settings are from another hardware or software version, and may mean something else here. I checked every one.',
    'write.check.otherVersionStays':
        'The settings are from another hardware or software version ({other}), and may mean something else here ({now}). I checked every one. The version numbers are not written.',
    'write.check.sameController':
        'These settings are from exactly this controller, not only from the same kind. The calibration is replaced, too. With the one of another controller, voltage and current are measured wrong.',
    'write.check.standing':
        'The vehicle is parked and can not fall or roll away. The driven wheel is off the ground or can turn freely. Nobody touches the throttle. A write is used at once and cuts the drive, also while the motor turns.',
    'write.check.unknown':
        'It is not known what the controller has now, so Revvia can not show what changes. I checked all settings above. Data without a known meaning is sent too, and is not in the list.',
    'write.check.unknownBackup':
        'It is not known what the controller has now, so Revvia can not show what changes. I want all of these settings, which were kept on this device, with the changes above. Data without a known meaning is sent, too.',
    'write.check.unknownData':
        'Data without a known meaning is different, too. This controller had it like that before, and I want it back.',
    'write.backupHelp':
        'A backup of the controller is stored on this device before writing. Also save it as a file, in case this device breaks.',
    'write.saveNow': 'Save Present Settings',
    'write.start': 'Write to the Controller',
    'write.blind': 'Write Without Reading First',
    'write.blindTitle': 'Write without reading first',
    'write.formTitle': 'What is written',
    'write.showForm': 'Show Other Changes to Write',
    'write.blindHelp':
        'Only for a controller that does not answer at all. All settings are sent, not only the changes, and there is no backup. If it answers after all, nothing is written.',
    'write.blindOpen':
        'Open a settings file, or a backup from the end of this page.',
    'write.blindList': 'If you open nothing, the settings below are sent.',
    'write.notBlind': 'Do Not Do That',
    'write.silentTitle': 'The controller does not answer',
    'write.silent':
        'Turn the vehicle on and check the plugs. If it never answers, such as after writing a wrong CAN ID, you can write without reading first.',
    'write.silentRestart':
        'Normal while the vehicle is off. Turn it on after 10 seconds, and Revvia goes on by itself. Only if it never answers, you can write without reading first.',
    'write.unreadable.title': 'Something stored here can not be read',
    'write.unreadable.some':
        'This version of Revvia can not read some stored data about a write or a backup. It may be damaged, and may be about an unsolved problem. It stays as it is.',
    'write.unreadable.all':
        'Revvia can not read the stored data about writes and backups, so nothing can be written now. It may be damaged or from a newer version, and may be about an unsolved problem. It stays as it is. Reload this page to look for a newer version.',
    'write.unreadable.action': 'Put It Aside',
    'write.unreadable.question':
        'Revvia starts without it and does not warn about what is in it. It is not deleted, only stored under another name.',
    'write.everything': 'All settings are replaced',
    'write.question':
        'Leave the vehicle and the adapter on until this is done, up to a minute. If it is interrupted, it is not known what the controller has.',
    'write.factory.title': 'Write, although it may not be stored?',
    'write.factory.question':
        'Brand number 15 can be a factory mode, as in firmware 30 and 94. In version 94, an undervoltage of exactly 2.1 V is the same. In version 30, it is the real limit, which hardly protects the battery. Others may differ.\n\nIn factory mode, a write stores none of the settings. It only changes the model and hidden upper limits, such as for overvoltage and current, and nobody can read those. The new values look right until a restart, then the old ones are back. If the controller keeps the 15, it seems to be read-only.\n\nTo avoid this, cancel and change that value.',
    'write.factory.action': 'Write Anyway',
    'write.factory.sent':
        'Brand number 15 can be a factory mode that stores none of the settings. In some versions, an undervoltage of exactly 2.1 V is the same. In others, it is the real limit, which hardly protects the battery. Only a restart shows which.',
    'write.questionTitle': 'Write to the controller now?',
    'write.learningNote':
        '⚠ Self-learning is on. The motor may turn by itself at the next start. Mount it firmly and keep everybody away from the wheel.',
    'write.phase.reading': 'Reading and checking the controller',
    'write.phase.comparing': 'Reading and comparing',
    'write.phase.sending': 'Writing',
    'write.phase.verifying': 'Reading back and comparing',
    'write.attempt':
        'Try {count} of {total}. This can take up to half a minute.',
    'write.keepOpen':
        'Do not turn the vehicle off, unplug anything, or close this page.',
    'write.phaseCompare': 'Nothing is changed in the controller.',
    'write.pages': 'Parts that were sent: {count} of {total}.',
    'write.interrupted':
        'Interrupted after {count} of {total} parts. The changes are there, but only a restart shows if they stay.',
    'write.failed.interrupted': 'The write was interrupted',
    'write.failed.refused': 'Nothing was sent this time',
    'write.failed.compare': 'Comparing did not work',
    'write.notCompared':
        'What the controller has is still not known better than before. Check the connection, and compare again.',
    'write.earlier': 'Last compared at {time}',
    'write.earlier.details':
        'This comparison does not say what the controller has now.',
    'write.earlier.different':
        'Since this comparison, Revvia has read other settings from a controller, so it may not be true any more.',
    'write.otherOpenTitle': 'Another problem is not solved',
    'write.otherOpen':
        'A controller still has a problem from another write. Do not use that vehicle.',
    'write.showOther': 'Show That One',
    'write.which':
        'Revvia wrote to a controller at {time}: {what}. Is this the same one? And was it turned off and on since {since}?',
    'write.whichSilent':
        'Revvia wrote to a controller at {time}: {what}. Is this the same one?',
    'write.whichDifferent':
        'The settings are not the ones that Revvia knew at {since}.',
    'write.whichTitle': 'Which controller is this?',
    'write.whichHelp':
        'Revvia can not tell two of the same kind apart. After a wrong "same", it offers settings that belong to the other one. If you are not sure, leave the vehicle as it is and find out first.',
    'write.whichOff':
        'Not sure if it was off? Say that it was not. You can turn it off and on later.',
    'write.isSame': 'The Same One',
    'write.isSameOff': 'The Same One, It Was Off',
    'write.isSameOn': 'The Same One, It Was Not Off',
    'write.isAnother': 'Another One',
    'write.notConnected':
        'This is not about the controller that is connected now.',
    'write.notStored':
        'This could not be stored on this device, and is lost when this page is closed or loaded again. Free some space, or leave the private window.',
    'write.written': 'Written at {time}: {what}.',
    'write.sent': 'Sent at {time}: {what}.',
    'write.started': 'Started at {time}: {what}.',
    'write.valueNow': '{field}: {value}',
    'write.canSettings': 'probably the CAN bus settings',
    'write.withoutField': 'CAN bus settings or data without a known meaning',
    'write.unknownData': 'data without a known meaning',
    'write.verdict.stored': 'The controller has the new settings for now',
    'write.verdict.kept': 'The controller kept the new settings',
    'write.verdict.storedBack':
        'The controller has the settings from before again, for now',
    'write.verdict.keptBack': 'The controller kept the settings from before',
    'write.verdict.storedAccepted': 'The controller has what you chose to keep',
    'write.verdict.keptAccepted': 'The controller kept what you chose to keep',
    'write.verdict.left': 'Not everything of these settings was written',
    'write.verdict.otherData':
        'The settings are right, but other data is different',
    'write.verdict.learned': 'Self-learning changed the settings',
    'write.verdict.memory': 'Only a restart shows if the settings were stored',
    'write.verdict.failed': 'The controller may not have stored the settings',
    'write.verdict.old': 'The controller still has the old settings',
    'write.verdict.lost': 'The controller has the old settings again',
    'write.verdict.partly': 'Not everything is as it should be',
    'write.verdict.unchecked':
        'The settings were read back, but one check is missing',
    'write.verdict.unknown': 'It is not known what the controller has now',
    'write.stored.details': 'Read back twice. Everything is as it should be.',
    'write.stored.unproven':
        'Before a restart, the controller can show what was sent without having stored it. Only a restart shows if the settings stay.',
    'write.stored.others':
        'Read back twice. Everything else is as it should be.',
    'write.otherData.details':
        'Read back twice. Every setting with a known meaning is as it should be, but something else is different:',
    'write.otherData.meaning':
        'It is not known what this does. Others saw this after a write that worked, so it may be normal. Nobody can promise that.',
    'write.accepted.details':
        'You chose to keep what the controller has, not what was sent: {fields}.',
    'write.left.details': 'Not written. The controller still has: {fields}.',
    'write.memory.details':
        'Read back, and as they should be. The controller also reports fault 9, "Writing to memory". In two firmware versions, every write sets that until a restart. So only the restart shows if the settings were stored.',
    'write.waits':
        'Not everything is as it was sent. Before a restart, that says nothing about what was stored.',
    'write.fault9':
        'Fault 9, "Writing to memory", is normal between a write and a restart. It says nothing about whether the settings were stored.',
    'write.failed.details':
        'Fault 9, "Writing to memory", is still there after a restart. That is not expected, and the reason is not known. Maybe something is wrong with the stored settings.',
    'write.kept.details':
        'Compared at {time}, after the controller was off and on. Everything is as it should be.',
    'write.learned.details': 'Self-learning found these: {values}.',
    'write.old.details':
        'Read back twice. These are the last settings that were right, from before this write or an earlier one that went wrong.',
    'write.old.kept':
        'Read after the controller was off and on. These are the last settings that were right.',
    'write.old.waits':
        'The changes are not there. Only a restart shows what was stored.',
    'write.old.refused':
        'Everything was sent, but the changes are not there. Some controllers do not allow changes.',
    'write.old.interrupted':
        'The write was interrupted, and nothing of it is there.',
    'write.old.lost':
        'The new settings were there after the write, but the controller did not keep them.',
    'write.count': 'As it was sent: {count} of {total}.',
    'write.stillOld': '{field}: still {now}. It should be {wanted}.',
    'write.isOther': '{field}: now {now}. It should be {wanted}.',
    'write.alsoOther': 'Also different: {fields}.',
    'write.canOther':
        'Probably the CAN bus settings: now {now}. It should be {wanted}.',
    'write.noMemoryState': 'The controller did not say if it has a fault.',
    'write.notConfirmed':
        'The controller did not confirm that it received them. That may be normal for this version. Check again after a restart.',
    'write.otherBytes':
        'Data without a known meaning has changed, at: {bytes}.',
    'write.unknown.details':
        'The settings were sent, but could not be read back. The controller may have all, some or none of them.',
    'write.unknown.blind':
        'Everything was sent, but the controller did not answer. That is normal until a restart.',
    'write.others': 'If that does not work or is not what you want:',
    'write.step.doNotDrive':
        'Do not use the vehicle, and keep the driven wheel off the ground.',
    'write.step.doNotDriveThat':
        'Do not use that vehicle, and keep its driven wheel off the ground.',
    'write.step.keepOn': 'If you can, leave the vehicle on for now.',
    'write.step.connect': 'Check the plugs, and connect again.',
    'write.step.compare': 'Read and compare. That changes nothing.',
    'write.step.compareAfter':
        'When Revvia asks, choose "The Same One, It Was Off". If it does not ask, use "It Was Off and On, Compare".',
    'write.step.restart':
        'Turn the vehicle off, wait 10 seconds, and turn it on.',
    'write.step.restartToUse':
        'Turn the vehicle off, wait 10 seconds, and turn it on. Some settings may only be used after that.',
    'write.step.learning':
        '⚠ Self-learning is on: the motor may turn by itself at the next start. First mount it firmly, lift the driven wheel, and keep everybody away.',
    'write.step.learningRestart':
        'Turn the vehicle off, wait 10 seconds, and turn it on. Let the motor finish.',
    'write.step.learningPort':
        'When the motor is done, set this port back to its old function, and write that: {ports}. Do not write the whole backup. It would undo what was learned.',
    'write.step.checkAgain':
        'When Revvia asks, choose "The Same One, It Was Off". If it does not ask, use "It Was Off and On, Compare". Only this shows that the settings were kept.',
    'write.step.checkMemory':
        'When Revvia asks, choose "The Same One, It Was Off". If it does not ask, use "It Was Off and On, Compare".',
    'write.step.checkOld':
        'When Revvia asks, choose "The Same One, It Was Off". If it does not ask, use "It Was Off and On, Compare". Only this shows that the old settings stay.',
    'write.step.test':
        'Test the brakes and the throttle with the driven wheel off the ground.',
    'write.step.testAndUse':
        'Before you ride, test the brakes and the throttle with the driven wheel off the ground. Then this is done.',
    'write.step.canId':
        'No answer after the start? The CAN ID or CAN bus settings may be different now. Use the serial connector, or write the old settings without reading first.',
    'write.step.power':
        'If it does not answer, turn the vehicle off, wait 10 seconds, turn it on, and connect again.',
    'write.step.oldAgain':
        'The controller has the settings from before, and nothing that was sent since. You can try once more.',
    'write.step.tryAgain':
        'To try once more, use "Open What It Should Have", and write that.',
    'write.step.memoryStays':
        'Until then, nobody knows if the settings stay. If the fault is still there after the restart, maybe something is wrong with the stored settings.',
    'write.step.repair':
        'The controller may need repair. You can restart it and compare once more.',
    'write.step.accept':
        'If it never takes these values, or you changed them with other software, you can keep what the controller has. Only do this if you know that it is safe.',
    'write.step.keep':
        'Revvia can not write what is still different. If you know that it is safe for this vehicle, keep what the controller has.',
    'write.step.keepOther':
        'If the difference stays and everything works, use "Keep What the Controller Has". Then Revvia stops warning.',
    'write.step.report': 'Save the problem report, and ask for help with it.',
    'write.step.wrongOne':
        'If this is another controller after all, do not write to it. Connect again, and choose "Another One".',
    'write.step.model':
        'Revvia never writes the model number after reading. The original software changes an unknown one to 5, and it stays like that.',
    'write.step.maybeLearned':
        'Either self-learning found these values, or the controller did not keep what was sent. If the motor did its self-learning since the write, use "Keep What the Controller Has". If not, use "Open What It Should Have", and write that.',
    'write.step.writeAgain': 'Use "Open What It Should Have", and write that.',
    'write.step.stop':
        'Do not write the same again, because it did not work. Save the problem report, and ask for help with it.',
    'write.step.factory':
        'Do not write the same again. Brand number 15 can be a factory mode, as in two firmware versions. In one of them, an undervoltage of exactly 2.1 V is the same. A write then stores none of the settings, only hidden upper limits. If the controller keeps the 15, it seems to be read-only. The link below shows how others repaired that.',
    'write.step.limited':
        'Do not write the same again. The controller may have lowered the value to a hidden limit, which Revvia can not read or change. Save the problem report, or go on with the lower value.',
    'write.step.restore':
        'To go back, use "Open the Settings From Before", and write those.',
    'write.step.noBackup':
        'This write has no backup. To go back, open a settings file and write it.',
    'write.step.connectThat':
        'Connect the controller that was written, and say that it is the same. Then it is compared.',
    'write.step.blind':
        'If the controller never answers, open settings with the buttons below, and write them without reading first. This is offered while it is connected and silent.',
    'write.step.blindHelp':
        'Use the serial connector of the controller, or save the problem report below and ask for help.',
    'write.button.compare': 'Read and Compare',
    'write.button.connect': 'Connect',
    'write.button.isSame': 'It Is the Same After All',
    'write.button.report': 'Save Problem Report',
    'write.button.restarted': 'It Was Off and On, Compare',
    'write.button.accept': 'Keep What the Controller Has',
    'write.showSteps': 'Show What to Do Next',
    'write.button.base': 'Open the Settings From Before',
    'write.button.wanted': 'Open What It Should Have',
    'write.button.close': 'Close This Message',
    'write.closeTitle': 'Close this warning?',
    'write.closeQuestion':
        'It is not solved, and Revvia will not remind you again. It only asks which controller it is before the next write.',
    'write.closeAction': 'Close the Warning',
    'write.acceptTitle': 'Keep what the controller has?',
    'write.acceptQuestion':
        'Revvia takes these values as right and stops warning. Only do this if you know that they are safe for this vehicle.',
    'write.backups': 'Backups on this device',
    'write.backupsHelp':
        'What a controller had before each write. Open one to write it back. Only the last 20 are kept, until the data of this page is cleared.',
    'write.backupLabel': '{time}, before changing: {what}',
    'write.sentName': 'Wanted at {time}',
    'write.beforeName': 'Before {time}',
    'write.open': 'Open',
    'write.openLabel': 'Open: {name}',
    'write.showAll': 'Show All',
    'write.showRows': 'Show All Settings',
    'write.save': 'Save as File',
    'write.saveLabel': 'Save as file: {name}',

    // What a dangerous change can do. See controller/risks.ts for the sources.
    'risk.batteryCurrent':
        "Too much battery current, also when charging by braking, can burn out the controller. The battery's protection can also cut the power while driving.",
    'risk.brakeSwitch':
        'A manual says that this is the type of the brake switch. If it does not match, the motor may keep pulling while you brake. Test the brake with the driven wheel off the ground. In other versions, this is motor noise reduction, and the motor may turn too fast at high speed.',
    'risk.calibration':
        'The manuals say that there is no need to change this. With a wrong number, the voltage and current limits may not protect the battery and the controller.',
    'risk.canId':
        'This probably changes the CAN ID of the controller. Revvia, other programs and the display may not reach it any more.',
    'risk.directionPort':
        'By its name, this changes the direction of the motor, maybe by an angle. If it does not match, the motor may shake, turn the wrong way or run away, maybe also while driving. Test it with the driven wheel off the ground.',
    'risk.fluxWeakening':
        'Too much can permanently weaken the magnets of the motor and burn out the controller.',
    'risk.interlockPort':
        'By its name, this keeps the motor from running at certain times, such as in park or with an empty seat. Without it, or with a wrong signal, the motor may run unexpectedly.',
    'risk.motorMatch':
        'If this does not match the motor, it can shake, turn the wrong way or run away. Test it with the driven wheel off the ground.',
    'risk.outputPort':
        'The controller then drives this pin instead of reading it. With a switch or a sensor on it, the controller may be damaged.',
    'risk.overvoltage':
        'If it is too high, the battery and the controller can be damaged.',
    'risk.phaseCurrent':
        'The manuals say to only lower the phase current. Too much, or for too long, overheats and burns out the controller.',
    'risk.powerPort':
        'This has to do with the main relay or its pre-charge. If wrong, the vehicle may not turn on, lose power while driving, or damage the relay.',
    'risk.regeneration':
        'This charges the battery. More than the battery can take can make its protection turn it off and burn out the controller.',
    'risk.reverseSpeed':
        'A manual says not to use more than 30 % in reverse, because of accidents.',
    'risk.safetyPort':
        'This has to do with a brake, the side stand or the emergency stop. If wrong, the motor may keep running when it has to stop, or the brake may come on while driving.',
    'risk.secureBoot':
        'The vehicle may be ready to drive as soon as it is on, without the safety switch. The motor may turn unexpectedly.',
    'risk.selfLearning':
        'The motor may turn by itself at the next start, to learn its angle and pole pairs. Mount it firmly, never hold it by hand, keep the driven wheel off the ground, and keep hands and clothes away. Then give the port its old function back. Only some versions do this.',
    'risk.startPhaseCurrent':
        'A manual says that this must not be higher than the phase current limit. The controller may overheat and burn out.',
    'risk.temperature':
        'The motor or the controller gets hotter before it is protected, and can be damaged.',
    'risk.temperaturePort':
        'This port has the motor temperature sensor. Without the right function, the controller may not notice a motor that is too hot. The manuals say that this port can not be changed.',
    'risk.throttleEnd':
        'Full power starts at this voltage. If it is lower, turning the throttle a little may already give full power.',
    'risk.throttlePort':
        'By its name, this takes the throttle from the CAN bus. The motor may turn without using the throttle, or not follow it.',
    'risk.throttleProtect':
        'The controller may not notice a broken wire of the throttle. The motor could run without using the throttle.',
    'risk.throttleStart':
        'If this is below the voltage of the closed throttle, the motor can start by itself as soon as the vehicle is on.',
    'risk.undervoltage':
        'The battery can be drained too far. If its protection turns it off under load, the controller can burn out.',

    'risk.weakFlux':
        'With a wrong number, the motor may shake, lose power or get too hot at high speed. One manual says not to change it. Change it in small steps, look at the motor axis values, and test with the driven wheel off the ground.',
    // Only in the explanations of settings
    'risk.brand':
        '15 is no brand. In all firmware that we could read, a write then stores none of the settings, only the model and hidden upper limits, and the controller seems to be read-only. This was found in the code and not tried. Revvia warns before it writes 15.',
    'risk.currentTimeOff':
        'In one firmware version, the battery current only falls to the lower "Charging current limit" while this is on. Without it, the sport mode limit applies all the time, in every gear.',
    'risk.hillDescent':
        'A manual says that this is not suitable for hub motors, because the motor shaft can become loose.',
    'risk.hillHold':
        "Votol's help says that it stops holding when the controller gets too hot. The vehicle can then roll away. Always use the brake to stand on a hill.",
    'risk.phaseTime':
        'Too much current for too long overheats and burns out the controller. In the firmware that we read, 0 turns this protection off.',
    'risk.rateOfDecline':
        'The motor may keep pulling longer than you expect after you close the throttle.',
    'risk.speedLimitsOff':
        'In the firmware that we read, the limits for gears, speed limiter, reverse and walk assist only work while this is on. Without it, the vehicle may go much faster than expected, also in reverse. This was found in the code and not tried.',
    'risk.startingTorque':
        'With more than 0, the vehicle might drive away by itself when it is turned on.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        'Danger, high voltage: 48 to 96 V, more with a full battery. A shock or a short circuit can kill, also when the vehicle is off. Turn it off and only look. Do not touch, unplug or open anything. Leave the rest to a workshop for electric vehicles.',
    'safety.wiring':
        'High voltage, also when the vehicle is off. Only look, do not touch.',

    // Messages above the tabs
    'notice.cancelled':
        'No adapter was chosen. If it was not in the list, check its plug and power.',
    'notice.closing': 'Closing the last connection first.',
    'notice.connecting':
        'Connecting. If the browser shows a list, choose your adapter.',
    'notice.file': 'Viewing the file {name}, not the controller.',
    'notice.fileUnknown':
        'Viewing the file {name}. The controller may have other settings.',
    'notice.fileSame':
        'Viewing the file {name}. The controller has the same settings.',
    'notice.last':
        'Read at {time}, not live. The controller may be different now.',
    'notice.noAnswer':
        'No answer from the controller. Turn the vehicle on and check the adapter. Revvia keeps trying.',
    'notice.noAnswerBluetooth':
        'The usual Bluetooth adapter only works on the serial connector of the controller, not on CAN bus, such as the USB port of a Sondors Metacycle.',
    'notice.write.running':
        'Writing settings to the controller. Leave the vehicle on.',
    'notice.write.problem':
        'A write did not end well. Do not use that vehicle until it is solved.',
    'notice.write.compare':
        'The new settings were not compared after a restart yet. Turn the vehicle off and on, connect, and compare.',
    'notice.write.compareOld':
        'The controller has the settings from before the last write. Turn the vehicle off and on, connect, and compare.',
    'notice.write.memory':
        'Only a restart shows what the last write stored. Do not use the vehicle before you turned it off and on and compared.',
    'notice.write.otherData':
        'After the last write, some data without a known meaning is different. That may be normal. See what to do.',
    'notice.write.unreadable':
        'Some stored data about a write can not be read. It may be about an unsolved problem.',
    'notice.silent':
        'If the controller never answers, you can also write without reading first.',
    'notice.write.learning':
        'A port is still set to self-learning. The motor may turn by itself at the next start. Set the port back when it is done.',
    'notice.reconnecting': 'The Bluetooth connection dropped. Reconnecting ...',

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Your changes were discarded, because the controller has other settings now. It may be another controller. Discarded: {fields}.',
    'edits.fileDiscarded':
        'The file was closed or replaced. Discarded changes: {fields}.',
    'edits.kept':
        'New connection, same settings, so your changes are still here: {fields}. Undo them if this is another controller.',

    // Tabs without settings
    'empty.noAnswer': 'Nothing to show until the controller answers.',
    'empty.notConnected': 'Connect to a controller, or open a settings file.',
    'empty.unsupported':
        'This browser can not connect to a controller, but you can open a settings file.',
    'empty.waiting': 'Waiting for the controller.',

    // Times
    'time.minutes': '{count} min',
    'time.seconds': '{count} s',

    // File tab
    'file.settings': 'Settings',
    'file.open': 'Open Settings File',
    'file.saveSettings': 'Save Settings File',
    'file.changes':
        'A saved file has {changes}. Saving does not change the controller.',
    'file.read': 'Read Again',
    'file.showFile': 'Show the Opened File',
    'file.writing': 'Backups and writing',
    'file.writingHelp':
        'Each write first stores a backup on this device, except when a silent controller is written without reading it.',
    'file.backups': 'Backups and Writing',
    'file.live': 'Live data',
    'file.liveHelp':
        'Everything since the app was opened, as a spreadsheet. Lost when the app is closed.',
    'file.saveLive': 'Save Live Data (CSV)',
    'file.clearLive': 'Clear Live Data',
    'file.clearLiveQuestion':
        'Clear graphs, statistics and faults? This can not be undone.',
    'file.liveCleared': 'Live data cleared',
    'file.report': 'Problem report',
    'file.reportHelp':
        'Send this to the author when something does not work. It has all settings of the controllers, names of adapters, your browser, phone model and system version, also from earlier connections until you erase it. Everybody who gets it can read that.',
    'file.saveReport': 'Save Problem Report',
    'file.eraseReport': 'Erase Problem Report',
    'file.eraseReportQuestion':
        'Erase the problem report? A problem may be hard to repeat. This can not be undone.',
    'file.reportErased': 'Problem report erased',
    'file.saved': 'Saved {name} to your downloads',
    'file.savedChanges':
        'Saved {name}, with {changes}. Saving does not change the controller.',
    'file.without': 'Not in the file, because it can not be used: {fields}.',
    'file.unfinished': 'Not in the file, because it is not finished: {fields}.',
    'source.none': 'There are no settings to save yet.',
    'source.controller': 'Shown now: the controller, read at {time}.',
    'source.expired':
        'Shown now: the controller, read at {time}. It did not always answer since then, and may be different now.',
    'source.file': 'Shown now: the file {name}, not the controller.',
    'source.last':
        'Shown now: the controller, read at {time} before it was disconnected. Not live.',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Something went wrong. Details:',
    'problem.alreadyConnected':
        'Another connection is still open. Disconnect it first.',
    'problem.blocked':
        'The browser blocked the adapter. Check the permissions of this page and reload it.',
    'problem.bluetoothUnavailable':
        'Bluetooth is not available. Turn it on, and allow it for the browser in the system settings.',
    'problem.bluetoothUnreachable':
        'The adapter did not respond. Check its power, and move closer. It can only be connected to one device at a time.',
    'problem.bluetoothLost':
        'The Bluetooth connection was lost. Move closer and connect again.',
    'problem.notAnAdapter':
        'That device is not a serial adapter. Connect again and choose another one.',
    'problem.adapterUnsupported':
        'This Bluetooth adapter is not supported yet. Please save the problem report on the File tab and send it to the author.',
    'problem.cableLost':
        'The connection to the adapter was lost. Check the USB plug and connect again.',
    'problem.cableOpen':
        'The adapter could not be opened. Close other programs and pages that use it, or plug it in again.',
    'problem.cableIsCanAdapter':
        'That is the CAN adapter for the Capture page. Choose the blue adapter for the controller.',
    'problem.cableUnsupported':
        'This USB device does not work in this way. Try the other USB method, or another adapter.',
    'problem.sendStuck': 'The adapter stopped accepting data. Connect again.',
    'problem.sendFailed': 'Sending to the adapter failed. Connect again.',
    'problem.notPaired':
        'The adapter does not know this device yet. Hold its large button for 3 seconds until it blinks in cyan, start again within 60 seconds, and allow pairing.',
    'problem.notListening':
        'The adapter does not confirm that it only listens, so nothing is recorded. Disconnect it from the vehicle.',
    'problem.notRecordingAdapter':
        'That is not a CAN adapter with the Revvia Adapter software. Choose another one.',
    'problem.adapterFormat':
        'The adapter software does not fit this version of Revvia. Update both.',
    'problem.adapterSettings':
        'The adapter did not take the settings. While the vehicle is parked, switch the adapter off and on, and start again.',
    'problem.adapterChanged':
        'Another page or program changed the adapter settings, so the recording ended. Everything until then is stored. Close the other one, and start again.',
    'problem.adapterInUse':
        'Another tab of Revvia uses the adapter. Stop its recording first.',
    'problem.usbAccess':
        'The USB adapter could not be opened. Close other programs and pages that use it, or plug it in again. On Linux, see "USB CAN adapter on Linux" on this page.',
    'problem.usbBusy':
        'Another program or driver uses the USB adapter. On Linux, it is usually the driver gs_usb, see "USB CAN adapter on Linux" on this page.',
    'problem.usbUnknown':
        'This is no CAN adapter with candleLight software (gs_usb). If it is a serial port, choose the other kind of USB adapter.',
    'problem.usbNotSilent':
        'This USB adapter can not only listen, so it is not used. Its software may be too old.',
    'problem.usbBitRate':
        'This USB adapter does not have this speed. Choose another one.',
    'problem.serialAccess':
        'The USB adapter could not be opened. Close other programs and pages that use it. If you just plugged it in, wait a minute. On Linux, see "USB CAN adapter on Linux" on this page.',
    'problem.serialNotSilent':
        'It is not certain that this USB adapter only listens. It may disturb the CAN bus of the vehicle, so Revvia does not use it. See "Software for a CANable 2" on this page.',
    'problem.serialUnknown':
        'This USB device did not answer like a CAN adapter. Plug it in again, or choose the other kind of USB adapter. See also "Software for a CANable 2" on this page.',
    'problem.usbSetup':
        'The USB adapter did not take the settings. Plug it in again and retry.',
    'problem.usbLost':
        'The USB adapter was lost, so the recording ended. Everything until then is stored. Unplug the adapter from the computer, because it can still be active on the CAN bus. Then plug it in again and start another recording.',
    'problem.usbUnplugged':
        'The USB adapter was lost before the recording started. Plug it in again and retry.',
    'problem.storageFull':
        'This device is full. What was stored before is still there. Save your recordings and rides as files, then delete them here.',
    'problem.storageFailed':
        'The browser could not store or read this, maybe because of a private window or a full device. What was stored before is still there.',
    'problem.recordingDeleted':
        'This is not on this device any more. Maybe another tab deleted it.',
    'problem.rideFile':
        'This is no ride file from Revvia, or it was changed or damaged. Nothing was stored.',
    'problem.rideFileSize': 'This file is too big for a ride.',
    'problem.rideOpening':
        'Another tab removed this ride while it was being opened. Nothing was stored. Open the file again.',
    'problem.rideVersion':
        'This ride file is from another version of Revvia. Update the app.',
    'problem.disconnected': 'The connection to the controller ended.',
    'problem.writeOffline': 'There is no connection to the controller.',
    'problem.writeNoRead':
        'The controller did not send its settings. Check the connection and try again.',
    'problem.writeReadsDiffer':
        'Two reads of the settings were not the same. Check the plugs and try again.',
    'problem.writeChanged':
        'The controller has other settings than the ones on the screen, or it is another controller. Look at the list again.',
    'problem.writeNoLive':
        'The controller did not say if the motor stands still. Try again.',
    'problem.writeMotor':
        'The motor is turning. Wait until it stands still, and do not touch the throttle.',
    'problem.writeFault':
        'The controller reports a new fault: with itself, its memory, or a motor that ran away. Turn the vehicle off and on. If the fault stays, this page asks if you want to write anyway.',
    'problem.writeFactory':
        'Nothing was sent. These settings can start a factory mode that stores none of them, and you did not confirm that for exactly these values. Start the write again, and read the warning.',
    'problem.writeNoBackup':
        'The backup could not be stored, maybe because of a private window or a full device.',
    'problem.writeSlept':
        'This device was asleep or too slow, so it stopped. Keep the screen on.',
    'problem.writeNotRead':
        'The controller did not send its settings, or not twice the same.',
    'problem.writeOtherTab':
        'Another tab of Revvia is writing. Go to that one.',
    'problem.writeTabBusy':
        'Another tab of Revvia keeps using the connection. Close all other tabs, and try again.',
    'problem.writeAnswers':
        'The controller answers after all, so nothing was written without a backup. Wait for its settings, and write in the normal way. If they never appear, check the plugs.',
    'problem.writeNoise':
        'Something arrived, but no complete answer: a bad connection, or an adapter that repeats what is sent. So it is not known if the controller is silent, and nothing was written. Check the plugs, or use another adapter.',
    'problem.writeOther':
        'You said that this is another controller. To compare, connect the one that was written.',
    'problem.writeWhich':
        'First say if this is the controller that was written before.',
    'problem.writeCompared':
        'The controller was compared first, and does not have what was written before. Look at that on this page before you write.',
    'problem.writeUnreadable':
        'Some stored data about writes can not be read, and Revvia does not overwrite it. Put it aside first, with the button on this page.',
    'problem.fileSize':
        'Too big for a settings file. Choose an .ini file from this or the original software.',
    'problem.fileRead': 'The file could not be read. Choose it again.',
    'problem.fileLine':
        'This is not a settings file. Line {line} is not a number from -128 to 255.',
    'problem.fileCount':
        'This settings file is not complete. It has {count} numbers instead of {expected}.',
    'problem.fileUnchanged': 'Nothing was changed.',
    'problem.readOnly': 'This can not be changed.',
    'problem.notANumber': 'Enter a number, with a point for decimals.',
    'problem.notAnOption': 'Choose one of the options.',
    'problem.notWhole': 'Enter a whole number.',
    'problem.tooManyDecimals': 'Digits after the point: {decimals} at most.',
    'problem.tooLow': 'The lowest value is {limit}.',
    'problem.tooHigh': 'The highest value is {limit}.',

    // Tabs
    'tab.dashboard': 'Dashboard',
    'tab.basic': 'Basic',
    'tab.gears': 'Gears',
    'tab.motor': 'Motor',
    'tab.ports': 'Ports',
    'tab.file': 'File',
    'tab.dangerous': 'Dangerous',

    // Dashboard
    'dashboard.start': 'Start',
    'dashboard.pause': 'Pause',
    'dashboard.axes': 'Show motor axis values',
    'dashboard.range': 'Period of the graphs',
    'dashboard.all': 'All',
    'dashboard.period': 'Period',
    'dashboard.lastMinutes': 'Last {minutes} min',
    'dashboard.since': 'Since {time}',
    'dashboard.highest': 'Max',
    'dashboard.lowest': 'Min',
    'dashboard.average': 'Average',
    'dashboard.floating': '5 s average',
    'dashboard.ago': '{time} ago',
    'dashboard.now': 'now',
    'dashboard.lastData': 'Last data at {time}, not live.',
    'dashboard.gear': 'Gear',
    'dashboard.status': 'Status',
    'dashboard.legend':
        'Line: 5-second average. Shaded: lowest to highest value.',
    'dashboard.historyNote':
        'Kept until the app is closed. To keep it longer, record a ride on the Ride page, or save it on the File tab.',
    'chart.description':
        'Graph of {label}: now {last}, lowest {lowest}, highest {highest}. Use the arrow keys to read values.',

    // Faults that happened
    'faults.title': 'Faults seen',
    'faults.active': 'Active now, first seen at {first}',
    'faults.past': 'First seen at {first}, last at {last}',
    'faults.none': 'No faults',
    'faults.noneThen': 'No faults at that time',
    'faults.clear': 'Clear Faults Seen',
    'faults.clearQuestion':
        'Clear this list? Active faults come back. Nothing changes in the controller.',

    'metric.rpm': 'Motor speed',
    'metric.power': 'Battery power',
    'metric.current': 'Battery current',
    'metric.voltage': 'Battery voltage',
    'metric.controllerTemp': 'Controller temperature',
    'metric.motorTemp': 'Motor temperature',
    'metric.qCurrent': 'Q axis current',
    'metric.dCurrent': 'D axis current',
    'metric.qVoltage': 'Q axis voltage',
    'metric.dVoltage': 'D axis voltage',
    'gear.0': 'Low',
    'gear.1': 'Mid',
    'gear.2': 'High',
    'gear.3': 'Sport',
    'status.0': 'Idle',
    'status.1': 'Init',
    'status.2': 'Start',
    'status.3': 'Run',
    'status.4': 'Stop',
    'status.5': 'Brake',
    'status.6': 'Wait',
    'status.7': 'Fault',
    'flag.reverse': 'Reverse',
    'flag.park': 'Park',
    'flag.brake': 'Brake',
    'flag.lock': 'Anti-theft lock',
    'flag.sideStand': 'Side stand',
    'flag.regen': 'Regen',

    // Faults, by bit
    'fault.0': 'Brake is on',
    'fault.1': 'Overcurrent (hardware)',
    'fault.2': 'Undervoltage',
    'fault.3': 'Motor Hall sensor error',
    'fault.4': 'Overvoltage',
    'fault.5': 'Controller error',
    'fault.6': 'Motor blocked',
    'fault.7': 'Throttle error',
    'fault.8': 'Runaway',
    'fault.9': 'Writing to memory: normal after a write until a restart',
    'fault.11': 'Startup check failed',
    'fault.12': 'Controller or motor too hot (fault 12)',
    'fault.13': 'Overcurrent (software)',
    'fault.14': 'Throttle failure',
    'fault.15': 'Current sensor error 1',
    'fault.16': 'Current sensor error 2',
    'fault.17': 'Brake failure',
    'fault.18': 'Main relay closed too early or stuck',
    'fault.19': 'Driver failure',
    'fault.20': 'MOSFET high side short circuit',
    'fault.21': 'Phase wire not connected',
    'fault.22': 'Phase wire short circuit',
    'fault.23': 'Controller chip failure',
    'fault.24': 'Pre-charge failure',
    'fault.27': 'Controller or motor too hot (fault 27)',
    'fault.31': 'State of charge is 0',
    'fault.unknown': 'Unknown fault {bit}',

    // What to check
    'faultHelp.1':
        'The current was much too high. Stop, turn the vehicle off, and look for damaged or touching motor wires.',
    'faultHelp.2':
        'Charge the battery. If it is full, turn the vehicle off and look at its plugs.',
    'faultHelp.3':
        "Turn the vehicle off. Look for water and damage at the plug and the thin wires of the motor's Hall sensors.",
    'faultHelp.4':
        'This can happen when braking with a full battery. Otherwise check the charger and the overvoltage limit.',
    'faultHelp.5':
        'In most firmware that we read: the current sensors do not show zero at the start. Turn the vehicle off and on. If it comes back, the controller may need repair.',
    'faultHelp.6':
        'Check that nothing blocks the motor or what it drives, and that the brakes are not stuck.',
    'faultHelp.7':
        'The throttle voltage is outside of its limits. Release the throttle, and turn the vehicle off and on. If it comes back, turn it off and look at the plug of the throttle.',
    'faultHelp.8':
        'The motor turned when it should not. Do not use the vehicle. Check the throttle and the motor settings.',
    'faultHelp.9':
        'Normal after a write or self-learning, until a restart. If it stays after that, maybe something is wrong with the stored settings. The reason is not known. Do not use the vehicle before you turned it off and on, and compared the settings.',
    'faultHelp.11':
        'The list of faults does not explain this. It may help to turn the vehicle off, and on without touching throttle and brakes. If it comes back, turn it off and look at their plugs.',
    'faultHelp.12':
        'Stop and let the motor and the controller cool down. Firmware versions differ in what this means, so look at both temperatures. Check that air can reach the controller.',
    'faultHelp.13':
        'Accelerate more gently. If it comes back, turn the vehicle off and look at the motor wires.',
    'faultHelp.14':
        'No good signal from the throttle. Do not use the vehicle. Turn it off, and look at the plug and the wires of the throttle.',
    'faultHelp.15':
        'The controller can not measure the current. Turn the vehicle off and on. If it comes back, the controller may need repair.',
    'faultHelp.16':
        'The controller can not measure the current. Turn the vehicle off and on. If it comes back, the controller may need repair.',
    'faultHelp.17':
        'Check that the brake switches work and that the brake is not on all the time. Test the brakes before using the vehicle.',
    'faultHelp.18':
        'In the firmware that we read: voltage behind the main relay before it should close. Turn the vehicle off, and look at the plugs of the relay. It may need to be replaced.',
    'faultHelp.19':
        'The part of the controller that drives the motor reports a failure. The cause can also be the motor or its wires. Turn the vehicle off, and look at the thick motor wires. If they look good, have motor and controller checked.',
    'faultHelp.20':
        'A power transistor in the controller failed, or motor wires touch. Turn the vehicle off and do not move it far. The controller may need repair.',
    'faultHelp.21':
        'One of the three thick motor wires has no contact. Turn the vehicle off and look at them.',
    'faultHelp.22':
        'The thick motor wires touch each other or other metal, or the controller failed. Turn the vehicle off and look at the wires.',
    'faultHelp.23':
        'A defect inside the controller. Turn the vehicle off and on. If it comes back, the controller needs repair.',
    'faultHelp.24':
        'The controller could not charge its capacitors when turning on. Turn the vehicle off, and look at the plugs of the battery and the main relay.',
    'faultHelp.27':
        'Stop and let the motor and the controller cool down. Firmware versions differ in what this means, so look at both temperatures. Check that air can reach the controller.',
    'faultHelp.31':
        'The battery reports that it is empty. Charge it. If it is full, turn the vehicle off and look at its plugs.',
    'faultHelp.unknown':
        'Revvia does not know this one. Save the problem report on the File tab and send it to the author.',

    // Groups
    'group.battery': 'Battery voltage',
    'group.current': 'Current',
    'group.throttle': 'Throttle voltage',
    'group.start': 'Acceleration and starting',
    'group.device': 'Controller',
    'group.gearSpeed': 'Speed for each gear',
    'group.gearCurrent': 'Current for each gear',
    'group.gearSelection': 'Changing gears',
    'group.sportMode': 'Sport mode',
    'group.speedLimits': 'Speed limits and cruise control',
    'group.hills': 'Hills',
    'group.walkAssist': 'Walk assist',
    'group.motorProfile': 'Motor profile',
    'group.motorTuning': 'Motor tuning',
    'group.phaseProtection': 'Phase current protection',
    'group.temperature': 'Temperature protection',
    'group.braking': 'Regenerative braking',
    'group.speedometer': 'Speedometer',

    // Values
    'option.on': 'On',
    'option.off': 'Off',
    'option.voltage.0': '48 V',
    'option.voltage.1': '60 V',
    'option.voltage.2': '72 V',
    'option.voltage.3': '84 V',
    'option.voltage.4': '96 V',
    'option.voltageLow': 'Lower voltage',
    'option.voltageHigh': 'Higher voltage',
    'option.model.5': 'EM-30S',
    'option.model.10': 'EM-50S',
    'option.model.20': 'EM-100S',
    'option.model.30': 'EM-150S',
    'option.model.40': 'EM-200S',
    'option.brand.0': 'Common',
    'option.brand.1': 'Lvyuan',
    'option.brand.2': 'Lima',
    'option.brand.3': 'Lvjia',
    'option.brand.4': 'Lvjia-1',
    'option.brand.5': 'Guangyang',
    'option.gearButton': 'Push button',
    'option.gearSwitch': 'Three-position switch',
    'option.gear.high': 'High',
    'option.gear.mid': 'Mid',
    'option.gear.low': 'Low',
    'option.motorSurface': 'Surface-mount',
    'option.motorV': 'V-type',
    'option.forward': 'Forward',
    'option.reverse': 'Reverse',
    'option.portMode.F': 'F',
    'option.portMode.U': 'U',
    'option.portMode.D': 'D',
    'option.input': 'Input',
    'option.output': 'Output',
    'option.speedometerHall': 'Hall signal',
    'option.speedometerOneLin': 'One-wire (One-Lin)',

    // Settings and what they do
    'field.voltage': 'Rated battery voltage',
    'fieldHelp.voltage':
        'A full battery has more than its rated voltage. A manual says not to go above what the controller is made for. The voltage limits below do not follow this.',
    'field.overvoltage': 'Overvoltage limit',
    'fieldHelp.overvoltage':
        'Above this, the motor gets no power. Too low, and the vehicle may not drive with a full battery. Set it for your battery.',
    'field.softUndervoltage': 'Soft undervoltage limit',
    'fieldHelp.softUndervoltage':
        'Below this, power falls gradually, down to none at the undervoltage limit. The manuals say 3 V above that limit.',
    'field.underVoltage': 'Undervoltage limit',
    'fieldHelp.underVoltage':
        'Below this, the motor gets no power. Higher leaves more in the battery. Set it for your battery.',
    'field.undervoltageVariation': 'Undervoltage recovery',
    'fieldHelp.undervoltageVariation':
        'How much the voltage must rise after an undervoltage stop before the vehicle runs again. The manuals say 1 V.',
    'field.voltageCalibration': 'Voltage calibration',
    'fieldHelp.voltageCalibration':
        'Corrects the measured battery voltage. A wrong value can cause false undervoltage or overvoltage faults. No unit.',
    'field.doubleVoltageDetection': 'Dual voltage detection',
    'fieldHelp.doubleVoltageDetection':
        'Also allows a battery one voltage category above or below. A manual says that a port needs the function for this, too.',
    'field.doubleVoltageDetectHigh': 'Dual voltage default',
    'fieldHelp.doubleVoltageDetectHigh':
        'Whether the rated voltage is the lower or the higher of the two.',
    'field.busCurrentLimit': 'Charging current limit',
    'fieldHelp.busCurrentLimit':
        'The highest current for charging the battery when the motor brakes. Votol says: at most what the battery allows. In one firmware version, it limits driving instead: after some time with a high current, the battery current falls to this, if "Sport mode has a time limit" is on. If your battery can not be charged by braking, ask its maker.',
    'field.phaseCurrentMax': 'Phase current limit',
    'fieldHelp.phaseCurrentMax':
        'The current to the motor, which makes the torque. Higher accelerates more and makes more heat. The highest value depends on the model. No unit.',
    'field.currentCalibration': 'Current calibration',
    'fieldHelp.currentCalibration':
        'Corrects the measured battery current. No unit.',
    'field.throttleLowProtect': 'Low fault voltage',
    'fieldHelp.throttleLowProtect':
        'Lower is a throttle fault, such as a broken wire. Must be below the voltage of the closed throttle.',
    'field.throttleStart': 'Start voltage',
    'fieldHelp.throttleStart':
        'The motor starts above this. Must be above the voltage of the closed throttle. Much higher, and the first part of the throttle does nothing.',
    'field.throttleEnd': 'Full throttle voltage',
    'fieldHelp.throttleEnd':
        'Full power from this voltage on. If your throttle never reaches it, you never get full power.',
    'field.throttleHighProtect': 'High fault voltage',
    'fieldHelp.throttleHighProtect':
        'Higher is a throttle fault, such as a short circuit. Must be above the voltage of the fully open throttle, and below its 5 V supply.',
    'field.startingTorque': 'Starting torque',
    'fieldHelp.startingTorque':
        'Only for motors with a gearbox: closes the gap between the teeth at the start. Usually 0.',
    'field.torqueSmoothingFactor': 'Engagement torque',
    'fieldHelp.torqueSmoothingFactor':
        'Only for motors with a gearbox: engages the gears without a jerk. Higher delays the full torque. 0 is off.',
    'field.rateOfRise': 'Acceleration rate',
    'fieldHelp.rateOfRise':
        'How quickly power follows when you open the throttle. Higher is faster.',
    'field.rateOfDecline': 'Deceleration rate',
    'fieldHelp.rateOfDecline':
        'How quickly power drops when you close the throttle. Higher is faster.',
    'field.softStart': 'Soft start',
    'fieldHelp.softStart': 'Accelerates gently from a standstill.',
    'field.softStartGrade': 'Soft start level',
    'fieldHelp.softStartGrade':
        'The manual says that higher gives more power when starting.',
    'field.secureBoot': 'Safe start',
    'fieldHelp.secureBoot':
        'The safety switch must be used before the vehicle runs. Without such a switch, it may not run at all. The original calls this "Secure boot".',
    'field.model': 'Model',
    'fieldHelp.model':
        'As reported by the controller. An EM-200/2SP reports EM-100S.',
    'field.brand': 'Brand',
    'fieldHelp.brand':
        'The vehicle manufacturer. The effect of most numbers is unknown.',
    'field.softwareVersion': 'Firmware version',
    'fieldHelp.softwareVersion':
        'Different versions can report the same number. On CAN, it probably comes from the adapter.',
    'field.hardwareVersion': 'Hardware version',
    'fieldHelp.hardwareVersion':
        'May not be exact. On CAN, it probably comes from the adapter.',

    'field.maxRpmGear1': 'Low gear speed',
    'fieldHelp.maxRpmGear1':
        'The highest motor speed in low gear, in percent of "Hill descent speed". Probably only works while hill descent control is on.',
    'field.maxRpmGear2': 'Mid gear speed',
    'fieldHelp.maxRpmGear2':
        'The highest motor speed in mid gear, in percent of "Hill descent speed". Probably only works while hill descent control is on.',
    'field.maxRpmGear3': 'High gear speed',
    'fieldHelp.maxRpmGear3':
        'The highest motor speed in high gear, in percent of "Hill descent speed". Probably only works while hill descent control is on.',
    'field.gear1AmpMax': 'Low gear current',
    'fieldHelp.gear1AmpMax':
        'In percent of the highest battery current. Lower is less power.',
    'field.gear2AmpMax': 'Mid gear current',
    'fieldHelp.gear2AmpMax':
        'In percent of the highest battery current. Lower is less power.',
    'field.gearChangingSwitch': 'Gear control',
    'fieldHelp.gearChangingSwitch':
        'A button for the next gear, or a switch with a position for each. The function of a port must match.',
    'field.defaultGear': 'Gear when turned on',
    'fieldHelp.defaultGear': 'Only used when gears change with a push button.',
    'field.sportCurrentLimit': 'Sport mode current limit',
    'fieldHelp.sportCurrentLimit':
        'The highest battery current in all gears. Low and mid gear get a percentage of it. Higher gives more power and heat.',
    'field.fluxWeakening': 'Sport mode flux weakening',
    'fieldHelp.fluxWeakening':
        'Spins the motor faster, at the cost of torque. The manuals name 3000, 4000 and 5000 as the highest value. What is safe depends on the motor.',
    'field.sportModeTimeLimit': 'Sport mode has a time limit',
    'fieldHelp.sportModeTimeLimit':
        'Allows the high current of sport mode only for the time below, against overheating. The original calls this "Automatic logout".',
    'field.sportModeDuration': 'Sport mode duration',
    'fieldHelp.sportModeDuration':
        'The longest time in sport mode. In one firmware version, with a high current in any gear.',
    'field.sportModeRecoveryTime': 'Sport mode recovery time',
    'fieldHelp.sportModeRecoveryTime':
        'The wait after that until sport mode works again. In one firmware version, the high current in any gear.',
    'field.speedLimiter': 'Speed limiter',
    'fieldHelp.speedLimiter':
        'Limits the speed to the percentage below. Can also be a function of a port. Votol says that gears can not be changed while it is on.',
    'field.speedLimit': 'Limited speed',
    'fieldHelp.speedLimit': 'In percent of the highest speed.',
    'field.reverseSpeedMax': 'Reverse speed',
    'fieldHelp.reverseSpeedMax': 'In percent of the highest speed.',
    'field.cruiseControl': 'Cruise control',
    'fieldHelp.cruiseControl':
        'Keeps the speed without the throttle. Braking or anything else you do ends it. Test that first. Needs a port with a cruise function.',
    'field.hillDescentControlHDC': 'Hill descent control (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Limits the motor to the speed below, and brakes above it. In the firmware that we read, the limits for gears, speed limiter, reverse and walk assist only work while this is on. Newer Votol programs call this "Constant speed".',
    'field.hillDescentControlSpeed': 'Hill descent speed',
    'fieldHelp.hillDescentControlSpeed':
        'The highest motor speed. Hill descent control brakes above it. The limits for gears, speed limiter, reverse and walk assist are percentages of it.',
    'field.hillHoldControlHHC': 'Hill hold control (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Keeps the vehicle from rolling back when starting on a hill, for a while. Does not replace the brake, and heats the controller. A manual says it is for three-wheelers.',
    'field.movingVehicleBooster': 'Walk assist',
    'fieldHelp.movingVehicleBooster':
        'The motor helps when you push the vehicle. The original calls this "Moving vehicle booster".',
    'field.movingVehicleBoosterSpeed': 'Walk assist speed',
    'fieldHelp.movingVehicleBoosterSpeed':
        'In percent of the highest motor speed. The manuals say walking speed, at most 3 km/h.',
    'field.movingVehicleBoosterTorque': 'Walk assist torque',
    'fieldHelp.movingVehicleBoosterTorque':
        'How strongly the motor helps. No unit.',

    'field.motorVType': 'Motor type',
    'fieldHelp.motorVType':
        'Where the magnets are in the rotor: on its surface (usual for hub motors), or inside in a V (usual for mid-drive motors).',
    'field.polePairs': 'Pole pairs',
    'fieldHelp.polePairs':
        'Pairs of magnetic poles in the motor. Ask its maker. A wrong number gives a wrong speed.',
    'field.hallShiftAngle': 'Hall sensor angle',
    'fieldHelp.hallShiftAngle':
        'How the position sensors (Hall sensors) are placed in the motor. The manuals say that it is usually -60 for hub motors.',
    'field.exchangeHallYellowBlue': 'Swap yellow and blue Hall wires',
    'fieldHelp.exchangeHallYellowBlue':
        'Like swapping these two thin sensor wires, to match the motor.',
    'field.exchangePhaseBlueGreen': 'Swap blue and green phase wires',
    'fieldHelp.exchangePhaseBlueGreen':
        'Like swapping these two thick motor wires, to match the motor.',
    'field.motorRotationReversed': 'Motor direction',
    'fieldHelp.motorRotationReversed':
        'Which way the motor turns when driving forward. Depends on how it is mounted.',
    'field.motorKP': 'Current control KP',
    'fieldHelp.motorKP':
        'How strongly the controller corrects the motor current. Lower it for a loud motor. One manual says not to change it. The original wrongly calls this "High Flux-Weakening Value".',
    'field.fluxWeakeningKI': 'Current control KI',
    'fieldHelp.fluxWeakeningKI':
        'Corrects errors in the motor current that stay. If the motor shakes at high speed, two manuals raise this and one lowers it, so change it by only 50 at a time. The original calls this "Flux-Weakening Value".',
    'field.weakFluxCalibration': 'Flux weakening coefficient',
    'fieldHelp.weakFluxCalibration':
        'Fine-tunes the D and Q axis when flux weakening makes the motor faster. The manual does that while looking at the motor axis values, and also says that there is no need to change it.',
    'field.fluxCompensation': 'Flux weakening compensation',
    'fieldHelp.fluxCompensation':
        'Divides the motor current for the most torque (MTPA in other versions). For hub motors, the manuals say 15, or 10 to 20. Mid-drive motors need more.',
    'field.overModulation': 'Overmodulation (KD)',
    'fieldHelp.overModulation':
        'A little more speed from the same voltage. One manual says 0 to 14 for hub motors and 10 to 20 for mid-drive motors, another one not to change it.',
    'field.damping': 'Damping',
    'fieldHelp.damping':
        'Prevents the motor from turning by itself. Too high, and it stops too quickly and is loud while standing. The manual says 10 to 30. Other versions use this for traction control, with much higher numbers.',
    'field.startPhaseCurrent': 'Starting phase current',
    'fieldHelp.startPhaseCurrent':
        'The phase current limit at the start of accelerating. Higher starts more strongly. The original wrongly calls this "Mid Flux-Weakening Value".',
    'field.phaseLimitCurrent': 'Reduced phase current',
    'fieldHelp.phaseLimitCurrent':
        'The phase current that is allowed all the time. More is only allowed for the protection time below. The original wrongly calls this "High Flux-Weakening Value".',
    'field.phaseLimitTime': 'Protection time',
    'fieldHelp.phaseLimitTime':
        'How long more than the reduced phase current is allowed, to protect the capacitors. No unit. The original wrongly calls this "Mid Flux-Weakening Value".',
    'field.motorHighTemp': 'Motor: start reducing power',
    'fieldHelp.motorHighTemp':
        'Power falls from this temperature on. Needs a port with the right motor temperature sensor.',
    'field.motorOverTemp': 'Motor: stop',
    'fieldHelp.motorOverTemp':
        'The motor gets no power from this temperature on. Set it between the other two. Needs a port with the right motor temperature sensor.',
    'field.motorMaxTemp': 'Motor: end of reducing power',
    'fieldHelp.motorMaxTemp':
        'Where power would reach zero, but the motor already stops at the temperature above. Lower makes power fall faster. Votol says 10 °C (18 °F) more than the one above. Needs a port with the right motor temperature sensor.',
    'field.controllerTempLimit': 'Controller: start reducing power',
    'fieldHelp.controllerTempLimit':
        'Power falls from this temperature on, and stops at about 20 °C (36 °F) more. One firmware version ignores values below 51 °C or above 199 °C and uses 120 °C. In some versions, this has to do with the load, or is not used.',
    'field.regenerativeBrakingEBS': 'Regenerative braking (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'How strongly the motor brakes and charges the battery. Start low, because the wheel can slip on a wet road. The manuals say 8 to 20 % for two wheels, and 20 to 30 % for three or four. 0 is off, for batteries that can not be charged in this way.',
    'field.lowBrake': 'Low brake',
    'fieldHelp.lowBrake':
        'A brake switch that connects to ground. Other versions call this "Motor noise reduction", and say that the motor turns too fast at high speed unless "Flux weakening coefficient" is raised by 25.',
    'field.speedometerOutputOneLin': 'Speedometer signal',
    'fieldHelp.speedometerOutputOneLin':
        'What the display needs. The function of a port must match. The Sondors Metacycle uses the one-wire signal.',
    'field.speedometerAdjustment': 'Speedometer correction',
    'fieldHelp.speedometerAdjustment':
        'Corrects the display, not the speed of the vehicle. In one firmware version, 9428 is no correction. Otherwise: real speed divided by shown speed, times 64, rounded, times 256. Some versions use this for the load or not at all. Then leave it.',

    // Ports
    'ports.intro':
        'What each pin of the controller does, used ones first. "Output" for a pin with a switch or a sensor may damage the controller.',
    'portPart.Fud': 'Variant',
    'portPartHelp.Fud':
        'The original software only calls these F, U and D. With the Hall speedometer output, F is for a number and U for the speed.',
    'portPart.Io': 'Direction',
    'portPartHelp.Io':
        'Whether the controller reads this pin (a switch) or drives it (a light). Must match the function.',
    'portPart.La': 'Other active level',
    'portPartHelp.La':
        'Reverses which voltage turns the function on. LA in the original software.',
    'portPart.Program': 'Function',
    'portPartHelp.Program':
        'Must match what is connected, and other settings of the function. A CAN ID here can make the controller unreachable for programs.',
    'portPart.Sw': 'Momentary',
    'portPartHelp.Sw':
        'For a button that springs back, not a switch. SW in the original software.',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'other active level (LA)',
    'ports.input': 'Input',
    'ports.momentary': 'momentary (SW)',
    'ports.output': 'Output (IO)',
    'ports.unknown': 'Unknown function ({number})',
    'ports.unknownGroup': 'Unknown functions',
    'ports.variant': 'variant {mode}',
    'portFunction.0': 'Not used',
    'portFunction.1': 'Low speed switch',
    'portFunction.2': 'Low gear light',
    'portFunction.3': 'Mid gear light',
    'portFunction.4': 'High gear light',
    'portFunction.5': 'High speed switch',
    'portFunction.6': 'Gear button',
    'portFunction.7': 'Anti-theft',
    'portFunction.8': 'Limp home',
    'portFunction.9': 'Reverse',
    'portFunction.10': 'One-wire display',
    'portFunction.11': 'Side stand',
    'portFunction.12': 'Hall speedometer output',
    'portFunction.13': 'Soft start',
    'portFunction.14': 'Cruise control button',
    'portFunction.15': 'Brake, active high',
    'portFunction.16': 'Park',
    'portFunction.17': 'Sport mode',
    'portFunction.19': 'Emergency stop (safe start in some versions)',
    'portFunction.23': 'Speed limiter',
    'portFunction.24': 'Electronic braking on or off',
    'portFunction.25': 'Cruise control and limp home',
    'portFunction.26': 'Gears and limp home',
    'portFunction.27': 'Brake, active low',
    'portFunction.29': 'Park and limp home',
    'portFunction.30': 'Reverse while pressed',
    'portFunction.31': 'Hill descent off',
    'portFunction.32': 'Voltage selection',
    'portFunction.33': 'Automatic cruise control',
    'portFunction.34': 'Drive button',
    'portFunction.35': 'Reverse button',
    'portFunction.36': 'Electronic brake control',
    'portFunction.37': 'KTY83-122 motor temperature sensor',
    'portFunction.38': 'Pre-charge',
    'portFunction.39': 'Main relay',
    'portFunction.46': 'Two gears',
    'portFunction.47': 'Four gears',
    'portFunction.49': 'Throttle enable',
    'portFunction.50': 'Coasting enable',
    'portFunction.51': 'KTY84-150 motor temperature sensor',
    'portFunction.52': 'MF52-103 (B3380) motor temperature sensor',
    'portFunction.53': 'Gear up',
    'portFunction.54': 'Gear down',
    'portFunction.55': 'Park, may enter or leave by itself',
    'portFunction.56': 'Lead-acid or lithium battery',
    'portFunction.58': 'Cruise control and reverse',
    'portFunction.60': 'Seat switch',
    'portFunction.61': 'Fan',
    'portFunction.65': 'Traction control off',
    // Only names in the original software say what these do, except for
    // self-learning, which has a manual. Some versions have them in Chinese,
    // and those don't always agree with the others.
    'portFunction.21': 'Self-learning, the motor may turn',
    'portFunction.40': 'Brake, active high (plus)',
    'portFunction.41': 'Brake, active low (plus)',
    'portFunction.42': 'Motor direction (+180° in some versions)',
    'portFunction.44': 'Motor direction (120, or 120N in some versions)',
    'portFunction.45': 'Motor direction (60, or 120P in some versions)',
    'portFunction.57': 'Park hold detection',
    'portFunction.63': 'Throttle through CAN',
    'portFunction.64': 'Park, reverse, cruise control and limp home',
    'portFunction.66': 'Park, reverse, gears and limp home',
    'portFunction.67': 'Key interlock',
    // It isn't known what these do. The number is the one in the original
    // software, which counts from 1. Its name is shown below this.
    'portFunction.18': 'Unknown function (19)',
    'portFunction.20': 'Unknown function (21)',
    'portFunction.22': 'Unknown function (23)',
    'portFunction.28': 'Unknown function (29)',
    'portFunction.43': 'Unknown function (44)',
    'portFunction.48': 'Unknown function (49)',
    'portFunction.59': 'Unknown function (60)',
    'portFunction.62': 'Unknown function (63)',
    'portFunction.70': 'Unknown function (71)',
    'portFunction.71': 'Unknown function (72)',
    'portFunction.72': 'Unknown function (73)',
    'portFunction.73': 'Unknown function (74)',
    'portFunction.74': 'Unknown function (75)',
    'portFunction.118': 'Unknown function (119)',
    'portFunction.119': 'Unknown function (120)',
    // The CAN ID of the controller
    'portFunction.120': 'CAN ID H',
    'portFunction.121': 'CAN ID G',
    'portFunction.122': 'CAN ID F',
    'portFunction.123': 'CAN ID E',
    'portFunction.124': 'CAN ID D',
    'portFunction.125': 'CAN ID C',
    'portFunction.126': 'CAN ID B',
    'portFunction.127': 'CAN ID A',

    // Dangerous
    'dangerous.intro':
        'These can make a vehicle move, or make a controller stop working. You confirm them, and again before writing.',
    'dangerous.canId': 'CAN ID',
    'dangerous.canIdHelp':
        'Probably selected by a port with a function from "CAN ID A" to "CAN ID H". Change it on the Ports tab. After that, programs with the old ID may not reach the controller any more, as if it was broken.',
    'dangerous.canIdNone': 'No port selects one, so the default (A) is likely.',
    'dangerous.canIdPort': 'selected by port {name}',
    'dangerous.remote': 'Remote control',
    'dangerous.remoteHelp':
        'Turns the motor from the app, while you hold a button. The throttle and the brake lever do nothing meanwhile.',
    'dangerous.firmware': 'Firmware download',
    'dangerous.firmwareHelp':
        'Not before it is known how to recover from a failed download.',
    'dangerous.unavailable': 'Not available yet',
};
