import type { LanguageData } from '../i18n/languages';

// Text for the controller page: settings, ports, live data and faults.
export const enUSController: LanguageData = {
    'controller.title': 'Controller',
    'controller.original': 'Original software:',
    'controller.raw': 'Stored as',
    'controller.unknownValue': 'Unknown',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'Offline',
    'state.connecting': 'Connecting…',
    'state.reconnecting': 'Reconnecting…',
    'state.reading': 'Reading…',
    'state.searching': 'Searching…',
    'state.noAnswer': 'No answer?',
    'state.live': 'Live',
    'state.paused': 'Paused',
    'state.writing': 'Writing…',
    'state.comparing': 'Comparing…',
    'state.remote': 'Remote control…',
    'state.updating': 'Updating…',
    'state.restarting': 'Restarting…',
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
    'action.moveChannel': 'Move to Channel A',
    'action.restartAdapter': 'Restart the Adapter',
    'action.showFaults': 'Show',
    'action.showUnlock': 'Unlock',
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
    'edit.unlimited': 'Limits are not known.',
    'edit.was': 'Changed, was {value}',

    // The icons next to settings. Screen readers say these, too.
    'ports.outputRisk':
        '"Output" on a pin with a switch or a sensor may damage the controller.',
    'info.start': 'How do I get started?',
    'info.more': 'What does this mean?',
    'info.plain': 'What it does',
    'info.careful': 'What it does, and its risks',
    // Titles of the warnings in the explanations. The texts are "risk.<id>".
    'careful.any': 'Risk',
    'careful.higher': 'Risk with higher values',
    'careful.lower': 'Risk with lower values',
    'careful.on': 'Risk when turning this on',
    'careful.off': 'Risk when turning this off',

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
    'write.repairLink': 'Why a controller keeps no settings',
    'write.cannot.fromCan':
        'These settings, or what is known about this controller, were read through the CAN bus. Not all numbers can be read there, so they can only be written to a controller that answers.',
    'write.cannot.mixed':
        'The last write was not confirmed. Restart the controller and compare first, as described above.',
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
        'Maybe from another controller. Calibration and CAN bus settings stay as they are, unless you choose otherwise.',
    'write.origin.file':
        'It is not known which controller these are from. Calibration and CAN bus settings stay as they are, unless you choose otherwise.',
    'write.blindOrigin.backup':
        'Maybe from another controller. Everything is sent, also calibration and CAN bus settings, which belong to one controller.',
    'write.blindOrigin.file':
        'It is not known which controller these are from. Everything is sent, also calibration and CAN bus settings, which belong to one controller.',
    'write.edited': 'Your change. Before: {value}',
    'write.unknownStays':
        'Data without a known meaning is also different. It is not written.',
    'write.unknownBlind':
        'One exception: data without a known meaning is sent as this controller had it before, not as in these settings.',
    'can.unknown': 'not known, because this adapter can not read it',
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
        'Close all other tabs and windows of Revvia. They can disturb the write.',
    'write.noLocks':
        'This browser can not stop other tabs of Revvia from sending during the write.',
    'write.prepare':
        'Park the vehicle. Do not touch the throttle. Writing cuts the drive at once. Leave the vehicle and the adapter on until this is done, up to a minute.',
    'write.missingOne': '1 box is not ticked.',
    'write.missingMany': '{count} boxes are not ticked.',
    'write.showMissing': 'Go to the First',
    'write.check.canSetting':
        'This is probably the CAN bus setting. It changes from {from} to {to}. After that, a CAN adapter may not reach the controller.',
    'write.check.fault':
        'The controller reports: {faults}. It may store the settings wrong or not at all, or the motor may turn unexpectedly. ("Writing to memory" is normal after a write. Restart first.) I want to write anyway.',
    'write.check.backup':
        'There is no new backup. What the controller has now can be lost for good.',
    'write.check.canId':
        'A port selects another CAN ID. Other programs and the display may not reach the controller after that.',
    'write.check.learning':
        'Self-learning is on, so the motor may turn by itself at the next start. The motor is mounted firmly and can turn freely.',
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
        'These settings are from exactly this controller, not only the same kind. The calibration is replaced, too. A wrong one makes the controller measure voltage and current wrong.',
    'write.check.unknown':
        'Revvia can not show what changes, because it does not know what the controller has. I checked all settings above. Data without a known meaning is sent too, and is not in the list.',
    'write.check.unknownBackup':
        'Revvia can not show what changes, because it does not know what the controller has. I want all of these settings, with the changes above. Data without a known meaning is sent, too.',
    'write.check.unknownModel':
        'The model and the versions can not be read through the CAN bus. So Revvia can not check if this file is for this controller. I am sure that it is.',
    'write.check.unknownData':
        'Data without a known meaning is different, too. This controller had it like that before, and I want it back.',
    'write.saveNow': 'Save Present Settings',
    'write.start': 'Write to the Controller',
    'write.blind': 'Write Without Reading First',
    'write.blindTitle': 'Write without reading first',
    'write.showForm': 'Show Other Changes to Write',
    'write.blindHelp':
        'Only for a controller that never answers. All settings are sent, not only the changes, and there is no backup. If it answers after all, nothing is written.',
    'write.blindOpen':
        'Open a settings file, or a backup from the end of this page.',
    'write.blindList': 'If you open nothing, the settings below are sent.',
    'write.notBlind': 'Do Not Do That',
    'write.silentTitle': 'The controller does not answer',
    'write.silent':
        'If "Try Again" does not help, you can write without reading first.',
    'write.silentRestart':
        'Normal while the vehicle is off. Turn it on again, and Revvia goes on by itself. If it does not, press "Try Again". Only if that does not help either, write without reading first.',
    'write.unreadable.title': 'Something stored here can not be read',
    'write.unreadable.some':
        'Some stored data about a write or a backup can not be read. It may be damaged, and may be about an unsolved problem. It stays as it is.',
    'write.unreadable.all':
        'The stored data about writes and backups can not be read, so nothing can be written now. It may be damaged or from a newer version, and may be about an unsolved problem. It stays as it is. Reload this page to look for a newer version.',
    'write.unreadable.action': 'Put It Aside',
    'write.unreadable.question':
        'Revvia starts without it and does not warn about what is in it. It is not deleted, only stored under another name.',
    'write.everything': 'All settings are replaced',
    'write.factory.title': 'Write, although it may not be stored?',
    'write.factory.question':
        'Brand number 15 is a factory mode. In firmware 94 and some others, so is an undervoltage of exactly 2.1 V. In most versions, that is the real limit, which hardly protects the battery.\n\nIn factory mode, a write stores none of the settings, only the model and hidden upper limits that nobody can read. After a restart, the old settings are back. If the controller keeps the 15, it seems to be read-only.\n\nTo avoid this, cancel and change that value.',
    'write.factory.action': 'Write Anyway',
    'write.factory.sent':
        'Brand number 15 is a factory mode that stores none of the settings. In some versions, an undervoltage of exactly 2.1 V is the same. In others, it is the real limit, which hardly protects the battery. Only a restart shows which.',
    'write.learningNote':
        '⚠ Self-learning is on. The motor may turn by itself at the next start.',
    'write.phase.reading': 'Reading and checking the controller',
    'write.phase.comparing': 'Reading and comparing',
    'write.phase.restarting': 'Restarting the controller',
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
    'write.failed.restart': 'The restart was not confirmed',
    'write.failed.notRestarted': 'The controller was not restarted',
    'write.after.title': 'The settings were sent. What next?',
    'write.after.note':
        '"Restart" cuts the drive, and then compares. Only that shows if the settings stay. "Check" compares without a restart.',
    'write.restart.title': 'Restart the controller?',
    'write.restart.note':
        'This cuts the drive for a few seconds, and then compares the settings. Do not touch the throttle.',
    'write.after.restart': 'Restart',
    'write.after.check': 'Check',
    'write.after.done': 'Done',
    'write.notCompared':
        'What the controller has is still not known better than before. Check the connection, and compare again.',
    'write.earlier': 'Last compared at {time}',
    'write.earlier.details':
        'This comparison does not say what the controller has now.',
    'write.earlier.different':
        'Since this comparison, Revvia has read other settings from a controller, so it may not be true any more.',
    'write.otherOpenTitle': 'Another problem is not solved',
    'write.otherOpen': 'A controller still has a problem from another write.',
    'write.showOther': 'Show That One',
    'write.which':
        'Revvia wrote to a controller at {time}: {what}. Is this the same one? And was it turned off and on since {since}?',
    'write.whichSilent':
        'Revvia wrote to a controller at {time}: {what}. Is this the same one?',
    'write.whichDifferent':
        'The settings are not the ones that Revvia knew at {since}.',
    'write.whichTitle': 'Which controller is this?',
    'write.whichHelp':
        'Revvia can not tell two of the same kind apart. If you wrongly choose "The Same One", it offers settings of the other one. If you are not sure, find out first.',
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
    'write.verdict.mixed': 'Restart the controller before anything else',
    'write.verdict.failed': 'The controller may not have stored the settings',
    'write.verdict.old': 'The controller still has the old settings',
    'write.verdict.lost': 'The controller has the old settings again',
    'write.verdict.partly': 'Not everything is as it should be',
    'write.verdict.unchecked':
        'The settings were read back, but one check is missing',
    'write.verdict.unproven': 'The settings are in the controller',
    'write.verdict.unknown': 'It is not known what the controller has now',
    'write.stored.details': 'Read back twice. Everything is as it should be.',
    'write.stored.unproven':
        'Before a restart, the controller can show what was sent without having stored it. Only a restart shows if the settings stay.',
    'write.stored.others':
        'Read back twice. Everything else is as it should be.',
    'write.otherData.details':
        'Read back twice. Every setting with a known meaning is as it should be, but something else is different:',
    'write.otherData.meaning':
        'It is not known what this does. Others saw this after a write that worked, so it may be normal.',
    'write.accepted.details':
        'You chose to keep what the controller has, not what was sent: {fields}.',
    'write.left.details': 'Not written. The controller still has: {fields}.',
    'write.memory.details':
        'Read back, and as they should be. The controller also reports fault 9, "Writing to memory", which can be normal until a restart. Only the restart shows if the settings were stored.',
    'write.mixed.details':
        'The controller did not confirm this write. Until a restart, it can show a mix of old and new settings, so nothing can be written before that.',
    'write.waits':
        'Not everything is as it was sent. Before a restart, that says nothing about what was stored.',
    'write.fault9':
        'Fault 9, "Writing to memory", is normal between a write and a restart. It says nothing about whether the settings were stored.',
    'write.failed.details':
        'Fault 9, "Writing to memory", is still there after a restart. That is not expected. Maybe something is wrong with the stored settings.',
    'write.kept.details':
        'Compared at {time}, after a restart of the controller. Everything is as it should be.',
    'write.learned.details': 'Self-learning found these: {values}.',
    'write.old.details':
        'Read back twice. These are the last settings that were right, from before this write or an earlier one that went wrong.',
    'write.old.kept':
        'Read after a restart of the controller. These are the last settings that were right.',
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
    'write.step.doNotDrive': 'Do not use the vehicle until this is solved.',
    'write.step.doNotDriveThat':
        'Do not use that vehicle until this is solved.',
    'write.step.keepOn': 'If you can, leave the vehicle on for now.',
    'write.step.connect': 'Check the plugs, and connect again.',
    'write.step.compare': 'Read and compare. That changes nothing.',
    'write.step.compareAfter':
        'When Revvia asks, choose "The Same One, It Was Off". If it does not ask, use "It Was Off and On, Compare".',
    'write.step.restart':
        'Turn the vehicle off, give it a few seconds, and turn it on.',
    'write.step.anyway': 'Or use "Check Anyway", if a match is enough for you.',
    'write.step.restartButton':
        'Press "Restart the Controller". Revvia does the rest. If that does not work, do these steps:',
    'write.step.restartNow': 'Turn the vehicle off and on again.',
    'write.step.restartToUse':
        'Turn the vehicle off, give it a few seconds, and turn it on. Some settings may only be used after that.',
    'write.step.learning':
        '⚠ Self-learning is on: the motor may turn by itself at the next start. First mount it firmly, or put the vehicle on a stand, driven wheels off the ground.',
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
    'write.step.canId':
        'No answer after the start? The CAN ID or CAN bus settings may be different now. Press "Try Again", then Revvia also looks for other CAN IDs. If that does not help, use the serial connector, or write the old settings without reading first.',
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
        'If it never takes these values, or you changed them with other software, you can keep what the controller has.',
    'write.step.keep':
        'Revvia can not write what is still different. You can keep what the controller has.',
    'write.step.keepOther':
        'If the difference stays and everything works, use "Keep What the Controller Has". Then Revvia stops warning.',
    'write.step.report': 'Save the problem report, and ask for help with it.',
    'write.step.wrongOne':
        'If this is another controller after all, do not write to it. Connect again, and choose "Another One".',
    'write.step.model':
        'Revvia never writes the model number after reading. The original software changes an unknown one to 5, and it stays like that.',
    'write.step.maybeLearned':
        'If the motor did its self-learning since the write, use "Keep What the Controller Has". If not, the controller did not keep what was sent: use "Open What It Should Have", and write that.',
    'write.step.writeAgain': 'Use "Open What It Should Have", and write that.',
    'write.step.stop':
        'Do not write the same again, because it did not work. Save the problem report, and ask for help with it.',
    'write.step.factory':
        'Do not write the same again. In a factory mode, a write stores none of the settings, only hidden upper limits. Brand number 15 can start it, and in some versions an undervoltage of exactly 2.1 V. The link below explains the way out.',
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
    'write.button.restart': 'Restart the Controller',
    'write.button.restarted': 'It Was Off and On, Compare',
    'write.button.accept': 'Keep What the Controller Has',
    'write.button.anyway': 'Check Anyway',
    'write.button.base': 'Open the Settings From Before',
    'write.button.wanted': 'Open What It Should Have',
    'write.button.close': 'Close This Message',
    'write.closeTitle': 'Close this warning?',
    'write.closeQuestion':
        'It is not solved, and Revvia will not remind you again. It only asks which controller it is before the next write.',
    'write.closeAction': 'Close the Warning',
    'write.acceptTitle': 'Keep what the controller has?',
    'write.acceptQuestion':
        'Revvia takes these values as right and stops warning.',
    'write.backups': 'Backups on this device',
    'write.backupsHelp':
        'From before each of the last 20 writes. Clearing the data of this page deletes them.',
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
        'If this does not match the brake switch, the motor may keep pulling while you brake. In other versions, this is motor noise reduction, and the motor may turn too fast at high speed.',
    'risk.calibration':
        'With a wrong number, the voltage and current limits may not protect the battery and the controller. The manuals see no need to change it.',
    'risk.canId':
        'This probably changes the CAN ID of the controller. Other programs and the display may not reach it any more.',
    'risk.directionPort':
        'By its name, this changes the direction of the motor, maybe by an angle. If it does not match, the motor may shake, turn the wrong way or run away, maybe also while driving.',
    'risk.fluxWeakening':
        'Too much can permanently weaken the magnets of the motor and burn out the controller.',
    'risk.interlockPort':
        'By its name, this stops the motor at certain times, such as in park or with an empty seat. Without it, or with a wrong signal, the motor may run unexpectedly.',
    'risk.limpHomePort':
        'While this is on, the vehicle can drive without the throttle, forward or backward. Usually, the throttle or brake needs a fault first, but not in every version. The vehicle may keep driving after this is off again. Then hold the brake and turn the vehicle off. Only try limp home with the driven wheels off the ground.',
    'risk.motorMatch':
        'If this does not match the motor, it can shake, turn the wrong way or run away.',
    'risk.outputPort':
        'The controller then drives this pin instead of reading it. With a switch or a sensor on it, the controller may be damaged.',
    'risk.overvoltage':
        'If it is too high, the battery and the controller can be damaged.',
    'risk.phaseCurrent':
        'The manuals say to only lower the phase current. Too much, or for too long, overheats and burns out the controller.',
    'risk.powerPort':
        'For the main relay or its pre-charge. If wrong, the vehicle may not turn on, lose power while driving, or damage the relay.',
    'risk.regeneration':
        "This charges the battery. If it is too much, the battery's protection can cut it off, and the controller can burn out.",
    'risk.reversePort':
        'The vehicle may drive backward by itself while this is on, without the throttle. The brake holds it back. In some versions, this may not end when it is off again, only when the vehicle is turned off. Only try it with the driven wheels off the ground.',
    'risk.reverseSpeed':
        'A manual says not to use more than 30 % in reverse, because of accidents.',
    'risk.safetyPort':
        'For a brake, the side stand or the emergency stop. If wrong, the motor may keep running when it has to stop, or the brake may come on while driving.',
    'risk.secureBoot':
        'The vehicle may be ready to drive as soon as it is on, without the safety switch. The motor may turn unexpectedly.',
    'risk.selfLearning':
        'The motor may turn by itself at the next start, to learn its angle and pole pairs. Mount it firmly, or put the vehicle on a stand, driven wheels off the ground. Then give the port its old function back. Only some versions do this.',
    'risk.startPhaseCurrent':
        'A manual says that the starting phase current must not be higher than the phase current limit. The controller may overheat and burn out.',
    'risk.temperature':
        'The motor or the controller gets hotter before it is protected, and can be damaged.',
    'risk.temperaturePort':
        'This port has the motor temperature sensor. Without the right function, the controller may not notice a motor that is too hot. The manuals say not to change it.',
    'risk.throttleEnd':
        'Full power starts at this voltage. If it is lower, opening the throttle a little may already give full power.',
    'risk.throttlePort':
        'In some versions, this takes the throttle from the CAN bus. The motor may turn without using the throttle, or not follow it.',
    'risk.throttleProtect':
        'The controller may not notice a broken wire of the throttle. The motor could run without using the throttle.',
    'risk.throttleStart':
        'If this is below the voltage of the closed throttle, the motor can start by itself as soon as the vehicle is on.',
    'risk.undervoltage':
        'The battery can be drained too far. If its protection turns it off under load, the controller can burn out.',

    'risk.weakFlux':
        'With a wrong number, the motor may shake, lose power or get too hot at high speed. One manual says not to change it. Use small steps, and look at the motor axis values.',
    // Only in the explanations of settings
    'risk.brand':
        '15 is no brand. A write then stores none of the settings, only the model and hidden upper limits, and the controller seems to be read-only.',
    'risk.currentTimeOff':
        'In one firmware version, the sport mode current limit then applies all the time, in every gear, instead of falling to "Charging current limit".',
    'risk.hillDescent':
        'A manual says that this is not suitable for hub motors, because the motor shaft can become loose.',
    'risk.hillHold':
        'It stops holding when the controller gets too hot, and the vehicle can roll away.',
    'risk.phaseTime':
        'Too much current for too long overheats and burns out the controller. 0 turns this protection off.',
    'risk.rateOfDecline':
        'The motor may keep pulling longer than you expect after you close the throttle.',
    'risk.speedLimitsOff':
        'The limits for gears, speed limiter, reverse and walk assist only work while this is on. The vehicle may go much faster than expected, also in reverse.',
    'risk.startingTorque':
        'With more than 0, the vehicle might drive away by itself when it is turned on.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        'Danger, high voltage: 48 to 96 V, more with a full battery. A shock or a short circuit can kill, also when the vehicle is off.',
    'safety.wiring': 'High voltage, also when the vehicle is off.',

    // Messages above the tabs
    'notice.bridge.busFailed':
        'There were too many errors on the CAN bus, so the adapter stopped sending. Check the plugs and wires, then disconnect and connect again.',
    'notice.bridge.otherAdapter':
        'Another adapter talks to the controller too. Disconnect it, or unplug it.',
    'notice.bridge.pair':
        'If your device asks to pair, accept that. Is this adapter new for this device, or did it forget this device? Then remove "Revvia CAN Bridge" in the Bluetooth settings of this device if it is there. Hold the large button of the adapter for 3 seconds until it blinks in cyan (blue-green), release it, and connect again within 60 seconds.',
    'notice.bridge.vehicle':
        'The adapter hears nothing on the CAN bus. Turn the vehicle on, and check the plugs.',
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
    'notice.locked':
        'This controller is locked. With brand number 15, it stores none of the settings that you write.',
    'notice.channel':
        'This controller uses CAN channel {channel}, so other devices may not hear it. Leave the vehicle on until it is back on channel A.',
    'notice.noAnswer':
        'No answer from the controller. Turn the vehicle on, and check the adapter.',
    'notice.noAnswerBluetooth':
        'The usual Bluetooth adapter has no CAN bus. It only works on the serial connector of the controller.',
    'notice.write.running':
        'Writing settings to the controller. Leave the vehicle on.',
    'notice.write.problem': 'A write did not end well.',
    'notice.write.compare':
        'The new settings were not compared after a restart yet. Turn the vehicle off and on, connect, and compare.',
    'notice.write.compareOld':
        'The controller has the settings from before the last write. Turn the vehicle off and on, connect, and compare.',
    'notice.write.memory':
        'Only a restart shows what the last write stored. Turn the vehicle off and on, connect, and compare.',
    'notice.write.otherData':
        'After the last write, some data without a known meaning is different. That may be normal.',
    'notice.write.unreadable':
        'Some stored data about a write can not be read. It may be about an unsolved problem.',
    'notice.silent':
        'If the controller never answers, you can also write without reading first.',
    'notice.write.learning':
        'A port is still set to self-learning. The motor may turn by itself at the next start. Set the port back when it is done.',
    'notice.reconnecting': 'The connection dropped. Reconnecting ...',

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
    'file.changes': 'A saved file has {changes}.',
    'file.read': 'Read Again',
    'file.showFile': 'Show the Opened File',
    'file.writing': 'Backups and writing',
    'file.backups': 'Backups and Writing',
    'file.live': 'Live data',
    'file.liveHelp': 'Since the app was opened. Lost when it is closed.',
    'file.saveLive': 'Save Live Data (CSV)',
    'file.clearLive': 'Clear Live Data',
    'file.clearLiveQuestion':
        'Clear graphs, statistics and faults? This can not be undone.',
    'file.liveCleared': 'Live data cleared',
    'file.report': 'Problem report',
    'file.reportHelp':
        'For the author, when something does not work. It has your settings, adapters, browser and phone model, also from earlier connections. Everybody who gets it can read that.',
    'file.saveReport': 'Save Problem Report',
    'file.eraseReport': 'Erase Problem Report',
    'file.eraseReportQuestion':
        'Erase the problem report? A problem may be hard to repeat. This can not be undone.',
    'file.reportErased': 'Problem report erased',
    'file.saved': 'Saved {name} to your downloads',
    'file.savedChanges':
        'Saved {name}, with {changes}. The controller is not changed.',
    'file.without': 'Not in the file, because it can not be used: {fields}.',
    'file.unfinished': 'Not in the file, because it is not finished: {fields}.',
    'source.none': 'There are no settings to save yet.',
    'source.controller': 'Shown now: the controller, read at {time}.',
    'source.expired':
        'Shown now: the controller, read at {time}. It did not always answer since then, and may be different now.',
    'source.file': 'Shown now: the file {name}, not the controller.',
    'source.last':
        'Shown now: the controller, read at {time} before it was disconnected. Not live.',

    // Saved settings and comparing
    'saved.title': 'Saved Settings',
    'saved.link': 'Saved Settings and Comparing',
    'saved.new': 'Save under a name',
    'saved.name': 'Name',
    'saved.note': 'Note',
    'saved.save': 'Save',
    'saved.done': 'Saved: {name}',
    'saved.withChanges': 'With your {changes}.',
    'saved.without': 'Not included, because it can not be used yet: {fields}.',
    'saved.noName': 'Enter a name.',
    'saved.nameTaken': 'This name is already used.',
    'saved.failed':
        'This could not be stored. The browser has no space for it or does not allow it.',
    'saved.unreadable':
        'What is stored here is damaged or from a newer version of Revvia. It is not changed.',
    'saved.gone': 'These settings were deleted in another tab.',
    'saved.list': 'Saved in this browser',
    'saved.none': 'Nothing is saved yet.',
    'saved.help':
        'Clearing the data of this page deletes them. Save important ones as a file, too.',
    'saved.rename': 'Rename',
    'saved.renameLabel': 'Rename: {name}',
    'saved.delete': 'Delete',
    'saved.deleteQuestion':
        'Delete these saved settings? This can not be undone.',
    'saved.sameAsController': 'Same as the controller',
    'saved.different': 'Different from the controller: {count}',
    'saved.same': 'The controller has the same settings as: {name}.',
    'saved.differentFrom':
        'Settings of the controller that differ from "{name}": {count}.',
    'saved.compare': 'Compare',
    'saved.compareLabel': 'Compare: {name}',
    'saved.compareHelp':
        'For this, save settings, open a file or read the controller.',
    'saved.controller': 'Controller, read at {time}',
    'saved.file': 'File: {name}',
    'saved.backup': 'Backup: {name}',
    'saved.count': 'Differences: {count}',
    'saved.noDifference': 'No differences',
    'saved.ignored':
        'Not compared, because the controller changes them by itself: bytes {bytes}.',
    'saved.unknownData': 'Data without a known meaning',
    'saved.byte': 'Byte {number}',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Something went wrong. Details:',
    'problem.alreadyConnected':
        'Another connection is still open. Disconnect it first.',
    'problem.blocked':
        'The browser blocked the adapter. Check the permissions of this page, and reload it.',
    'problem.bluetoothUnavailable':
        'Bluetooth is not available. Turn it on, and allow it for the browser.',
    'problem.bluetoothUnreachable':
        'The adapter did not respond. Check its power, move closer, and disconnect it from other devices.',
    'problem.bluetoothLost':
        'The Bluetooth connection was lost. Move closer, and connect again.',
    'problem.notAnAdapter':
        'That device is not a serial adapter. Connect again and choose another one.',
    'problem.adapterUnsupported':
        'This Bluetooth adapter is not supported yet. Please save the problem report on the File tab and send it to the author.',
    'problem.bridgeBusFailed':
        'There were too many errors on the CAN bus, so nothing was sent. Check the plugs and wires, then disconnect and connect again.',
    'problem.bridgeForSettings':
        'This adapter is connected for the settings. Disconnect it on the Connection page first, then start the recording again.',
    'problem.bridgeInUse':
        'Another phone, computer or program uses this adapter, over Bluetooth or USB. Disconnect it there first, then try again.',
    'problem.bridgeIncomplete':
        'Not all settings reached the controller, so it stored nothing.',
    'problem.bridgeNoUsb':
        'No answer over USB. This needs a Revvia CAN Bridge with software version 2.2 or later. If it has an older one, install the newest, or connect it over Bluetooth.',
    'problem.bridgeNotRestarted':
        'The adapter did not restart the controller. Turn the vehicle off and on.',
    'problem.bridgeNotSent':
        'The adapter did not write anything. Check the settings, and try again.',
    'problem.bridgeReadFirst':
        'This adapter only writes to a controller after reading its settings.',
    'problem.bridgeRecords':
        'This adapter is recording at the moment. Stop the recording on the Capture page first, then connect again.',
    'problem.bridgeRefused':
        'The controller refused the settings and stored nothing.',
    'problem.bridgeSilent':
        'The adapter hears nothing on the CAN bus. Turn the vehicle on, check the plugs, and connect again.',
    'problem.bridgeSmallPackets':
        'Bluetooth only sends small packets here, and the settings need larger ones. Disconnect and connect again. If that does not help, use another phone or computer.',
    'problem.bridgeTooOld':
        'The software on this Revvia CAN Bridge is too old for this. Install the newest one.',
    'problem.bridgeUnreachable':
        'The adapter did not respond. Check its power, move closer, and disconnect it from other devices. Did it forget this device? Then remove "Revvia CAN Bridge" in the Bluetooth settings of this device, hold the large button of the adapter for 3 seconds until it blinks in cyan, and connect again within 60 seconds.',
    'problem.bridgeUnsupported': 'This adapter can not do this.',
    'problem.cableLost':
        'The connection to the adapter was lost. Check the USB plug, and connect again.',
    'problem.cableOpen':
        'The adapter did not open. Close other programs and pages that use it, or plug it in again.',
    'problem.cableUnsupported':
        'This USB device does not work in this way. Try the other USB method, or another adapter.',
    'problem.sendStuck': 'The adapter stopped accepting data. Connect again.',
    'problem.sendFailed': 'Sending to the adapter failed. Connect again.',
    'problem.notPaired':
        'The adapter does not know this device. If "Revvia CAN Bridge" is in the Bluetooth settings of this device, remove it there first. Then hold the large button of the adapter for 3 seconds until it blinks in cyan, start again within 60 seconds, and allow pairing. If the light turned steady green, but this device did not connect, another device was paired: hold the button for 10 seconds to forget all of them, and pair again.',
    'problem.notListening':
        'The adapter does not only listen at the moment, so nothing is recorded. If another tab or program uses it, disconnect it there first, then start again. Otherwise disconnect it from the vehicle.',
    'problem.notRecordingAdapter':
        'That is not a CAN adapter with the Revvia CAN Bridge software. Choose another one.',
    'problem.adapterFormat':
        'The adapter software does not fit this version of Revvia. Update both.',
    'problem.adapterSettings':
        'The adapter did not take the settings. While the vehicle is parked, switch the adapter off and on, and start again.',
    'problem.adapterChanged':
        'Another page or program changed the adapter settings, so the recording ended. Everything until then is stored. Close the other one, and start again.',
    'problem.adapterInUse':
        'Another tab of Revvia uses the adapter. Stop its recording first.',
    'problem.usbAccess':
        'The USB adapter did not open. Close other programs and pages that use it, or plug it in again. For Linux, see "How do I get started?".',
    'problem.usbBusy':
        'Another program or driver uses the USB adapter, such as gs_usb on Linux. See "How do I get started?".',
    'problem.usbUnknown':
        'This is no CAN adapter with candleLight software (gs_usb). If it is a serial port, choose the other kind of USB adapter.',
    'problem.usbNotSilent':
        'This USB adapter can not only listen, so it is not used. Its software may be too old.',
    'problem.usbBitRate':
        'This USB adapter does not have this speed. Choose another one.',
    'problem.serialAccess':
        'The USB adapter did not open. Close other programs and pages that use it, or wait a minute after plugging it in. For Linux, see "How do I get started?".',
    'problem.serialNotSilent':
        'Not used, because this USB adapter may not only listen, and may disturb the CAN bus. See "How do I get started?" for other software.',
    'problem.serialUnknown':
        'This USB device did not answer like a CAN adapter. Plug it in again, or choose the other kind.',
    'problem.usbSetup':
        'The USB adapter did not take the settings. Plug it in again and retry.',
    'problem.usbLost':
        'The USB adapter was lost, so the recording ended. Everything until then is stored. Unplug the adapter from the computer, because it can still be active on the CAN bus. Then start another recording.',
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
    'problem.writeMixed':
        'The last write was not confirmed, so the settings can be a mix of old and new ones. Nothing was sent. Restart the controller first.',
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
    'problem.writeOnlyByHand':
        'Self-learning or the factory mode may be on. So Revvia does not restart this controller by itself.',
    'problem.writeOtherTab':
        'Another tab of Revvia is writing. Go to that one.',
    'problem.writeTabBusy':
        'Another tab of Revvia keeps using the connection. Close all other tabs, and try again.',
    'problem.writeAnswers':
        'The controller answers after all, so nothing was written without a backup. Wait for its settings, and write in the normal way. If they never appear, check the plugs.',
    'problem.writeNoise':
        'Nothing was written. Something arrived, but no complete answer: a bad connection, or an adapter that repeats what is sent. Check the plugs, or use another adapter.',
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
    'dashboard.axes': 'Show motor axis values (without a unit)',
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
        'Line: 5-second average, with the lowest to the highest value around it. Red: beyond a limit in the settings, parts or the battery can be damaged. Yellow: close to it, and power may already be reduced. Without colors, no limit is known or near.',
    'dashboard.historyNote':
        'Kept until the app is closed. To keep more, record a ride on the Ride page, or save it on the File tab.',
    'dashboard.batteryLevelNote':
        'The battery itself sends this level on the CAN bus. It can be wrong on some vehicles.',
    'chart.danger': 'red area',
    'chart.dangerReached': 'It reached the red area.',
    'chart.warning': 'yellow area',
    'chart.warningReached': 'It reached the yellow area.',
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
    'metric.batteryLevel': 'Battery level',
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
    'fault.11': 'Motor too fast',
    'fault.12': 'Motor too hot',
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
    'fault.27': 'Controller too hot',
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
        'The current sensors were not at zero at the start. Turn the vehicle off and on. If it comes back, the controller may need repair.',
    'faultHelp.6':
        'Check that nothing blocks the motor or what it drives, and that the brakes are not stuck.',
    'faultHelp.7':
        'Normal after remote control. Otherwise, the throttle voltage is outside of its limits. Release the throttle, and turn the vehicle off and on. If it comes back, turn it off and look at the plug of the throttle.',
    'faultHelp.8':
        'The motor turned when it should not. Check the throttle and the motor settings.',
    'faultHelp.9':
        'Normal after a write or self-learning, until a restart. If it stays, maybe something is wrong with the stored settings. Turn the vehicle off and on, and compare the settings.',
    'faultHelp.11':
        'The motor turned faster than the controller allows. Release the throttle, brake, and let the vehicle stop. If the fault stays, turn the vehicle off and on. If it comes back, ride slower. In some versions, it may also mean that the current of the motor is wrong. If it also comes at low speed, do not ride.',
    'faultHelp.12':
        'Stop and let the motor cool down. In firmware 94 and 30, this is about the motor. Other versions may mean the controller, so look at both temperatures.',
    'faultHelp.13':
        'Accelerate more gently. If it comes back, turn the vehicle off and look at the motor wires.',
    'faultHelp.14':
        'No good signal from the throttle. Turn the vehicle off, and look at the plug and the wires of the throttle.',
    'faultHelp.15':
        'The controller can not measure the current. Turn the vehicle off and on. If it comes back, the controller may need repair.',
    'faultHelp.16':
        'The controller can not measure the current. Turn the vehicle off and on. If it comes back, the controller may need repair.',
    'faultHelp.17':
        'The brake was on while the controller started. Release it, and turn the vehicle off and on. If it comes back, check that the brake switches work and that the brake is not on all the time.',
    'faultHelp.18':
        'There was voltage behind the main relay before it should close. Turn the vehicle off, and look at the plugs of the relay. It may need to be replaced.',
    'faultHelp.19':
        'The part of the controller that drives the motor failed, or the motor or its wires. Turn the vehicle off, and look at the thick motor wires. If they look good, have motor and controller checked.',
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
        'Stop and let the controller cool down. In firmware 94 and 30, this is about the controller. Other versions may mean the motor, so look at both temperatures. Check that air can reach the controller.',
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
    'option.voltage.5': '108 V',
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
        'The nominal voltage. A full battery has more. Do not go above what the controller is made for. The voltage limits below do not follow this.',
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
        'Also allows a battery one voltage category above or below. A manual says that a port needs the function for this, too. In firmware 94, 30 and 260S, the other voltage then gets wrong values, such as for the speed, so leave this off.',
    'field.doubleVoltageDetectHigh': 'Dual voltage default',
    'fieldHelp.doubleVoltageDetectHigh':
        'Whether the rated voltage is the lower or the higher of the two.',
    'field.busCurrentLimit': 'Charging current limit',
    'fieldHelp.busCurrentLimit':
        'The highest current for charging the battery when the motor brakes. At most what the battery allows. Not every battery can be charged by braking, so ask its maker. In one firmware version, the battery current while driving falls to this after some time, if "Sport mode has a time limit" is on.',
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
        'As reported by the controller. It may not match the label. The blue USB to CAN adapter shows EM-100S (20) for every controller.',
    'field.brand': 'Brand',
    'fieldHelp.brand':
        'The vehicle manufacturer. The effect of most numbers is unknown.',
    'field.softwareVersion': 'Firmware version',
    'fieldHelp.softwareVersion':
        'Different versions can report the same number. The blue USB to CAN adapter shows 2.32 for every controller.',
    'field.hardwareVersion': 'Hardware version',
    'fieldHelp.hardwareVersion':
        'May not be exact. The blue USB to CAN adapter shows 1.13 for every controller.',

    'field.maxRpmGear1': 'Low gear speed',
    'fieldHelp.maxRpmGear1':
        'The highest motor speed in low gear, in percent of "Hill descent speed". Only works while hill descent control is on.',
    'field.maxRpmGear2': 'Mid gear speed',
    'fieldHelp.maxRpmGear2':
        'The highest motor speed in mid gear, in percent of "Hill descent speed". Only works while hill descent control is on.',
    'field.maxRpmGear3': 'High gear speed',
    'fieldHelp.maxRpmGear3':
        'The highest motor speed in high gear, in percent of "Hill descent speed". Only works while hill descent control is on.',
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
        'Spins the motor faster, with less torque. Older versions only use this in sport mode, newer ones in every gear. The manuals name 3000, 4000 and 5000 as the highest value. What is safe depends on the motor.',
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
        'Keeps the speed without the throttle. Braking or anything else you do ends it. Needs a port with a cruise function.',
    'field.hillDescentControlHDC': 'Hill descent control (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Limits the motor to the speed below, and brakes above it. The other speed limits only work while this is on. Newer Votol programs call it "Constant speed".',
    'field.hillDescentControlSpeed': 'Hill descent speed',
    'fieldHelp.hillDescentControlSpeed':
        'The highest motor speed. Hill descent control brakes above it. The limits for gears, speed limiter, reverse and walk assist are percentages of it.',
    'field.hillHoldControlHHC': 'Hill hold control (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Keeps the vehicle from rolling back when starting on a hill, for a while. Heats the controller. A manual says it is for three-wheelers.',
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
        'How strongly the controller corrects the motor current. Lower it for a loud motor. One manual says not to change it. In older versions, this is the flux weakening in high gear.',
    'field.fluxWeakeningKI': 'Current control KI',
    'fieldHelp.fluxWeakeningKI':
        'Corrects errors in the motor current that stay. If the motor shakes at high speed, change it by only 50 at a time: two manuals raise it, one lowers it. The original calls it "Flux-Weakening Value".',
    'field.weakFluxCalibration': 'Flux weakening coefficient',
    'fieldHelp.weakFluxCalibration':
        'Fine-tunes the motor axes when flux weakening makes the motor faster. The manual does that while looking at the motor axis values, and sees no need to change it.',
    'field.fluxCompensation': 'Flux weakening compensation',
    'fieldHelp.fluxCompensation':
        'Divides the motor current for the most torque (MTPA). For hub motors, the manuals say 15, or 10 to 20. Mid-drive motors need more.',
    'field.overModulation': 'Overmodulation (KD)',
    'fieldHelp.overModulation':
        'A little more speed from the same voltage. One manual says 0 to 14 for hub motors and 10 to 20 for mid-drive motors, another one not to change it.',
    'field.damping': 'Damping',
    'fieldHelp.damping':
        'Prevents the motor from turning by itself. Too high, and it stops too quickly and is loud while standing. The manual says 10 to 30. Other versions use this for traction control, with much higher numbers.',
    'field.startPhaseCurrent': 'Starting phase current',
    'fieldHelp.startPhaseCurrent':
        'The phase current limit at the start of accelerating. Higher starts more strongly. In older versions, this is the flux weakening in mid gear.',
    'field.phaseLimitCurrent': 'Reduced phase current',
    'fieldHelp.phaseLimitCurrent':
        'The phase current that is allowed all the time. More is only allowed for the protection time below.',
    'field.phaseLimitTime': 'Protection time',
    'fieldHelp.phaseLimitTime':
        'How long more than the reduced phase current is allowed, to protect the capacitors. No unit.',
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
        'Power falls from this temperature on, and stops at about 20 °C (36 °F) more. One firmware version uses 120 °C instead of values below 51 °C or above 199 °C. Some versions do not use this, or use it for something else.',
    'field.regenerativeBrakingEBS': 'Regenerative braking (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'How strongly the motor brakes and charges the battery. Too much can make the wheels slip on a wet road. The manuals say 8 to 20 % for two wheels, and 20 to 30 % for three or four. 0 is off, for batteries that can not be charged in this way.',
    'field.lowBrake': 'Low brake',
    'fieldHelp.lowBrake':
        'A brake switch that connects to ground. Other versions call this "Motor noise reduction", and say to raise "Flux weakening coefficient" by 25 with it, or the motor turns too fast at high speed.',
    'field.speedometerOutputOneLin': 'Speedometer signal',
    'fieldHelp.speedometerOutputOneLin':
        'What the display needs. The function of a port must match.',
    'field.speedometerAdjustment': 'Speedometer correction',
    'fieldHelp.speedometerAdjustment':
        'Corrects the display, not the speed of the vehicle. In one firmware version, 9428 is no correction. Otherwise: real speed divided by shown speed, times 64, rounded, times 256. Some versions do not use this, or use it for something else. Then leave it.',

    // Ports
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
    'ports.nothing.94': 'Does nothing in firmware 94.',
    'ports.nothing.30': 'Does nothing in firmware 30.',
    'ports.nothing.both': 'Does nothing in firmware 94 and 30.',
    'ports.output': 'Output (IO)',
    'ports.unknown': 'Unknown function',
    'ports.unknownGroup': 'Unknown functions',
    'ports.variant': 'variant {mode}',
    // The app shows the number + 1 in front, as the original software does.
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
    // Their names say little. These are what firmware 94 does.
    'portFunction.18': 'Braking and throttle options',
    'portFunction.43': 'Low speed switch, with high speed switch',
    'portFunction.62': 'Magnetic brake (light or throttle in some versions)',
    'portFunction.70': 'Reverse with a long press',
    'portFunction.118': 'Limited slip for two controllers',
    'portFunction.119': 'Gentle throttle',
    // The CAN ID of the controller
    'portFunction.120': 'CAN ID H',
    'portFunction.121': 'CAN ID G',
    'portFunction.122': 'CAN ID F',
    'portFunction.123': 'CAN ID E',
    'portFunction.124': 'CAN ID D',
    'portFunction.125': 'CAN ID C',
    'portFunction.126': 'CAN ID B',
    'portFunction.127': 'CAN ID A',

    // What the programs of firmware 94 and 30 do with them, and others where the
    // text says so. Also for functions that work the same, see port-functions.ts.
    'portFunctionHelp.6':
        'In firmware 94, 260S, EM100GT and FD, holding this button while the vehicle almost stands also turns on reverse, if another port has a function that can reverse, such as "Reverse". This button may not end it. Turning the vehicle off does.',
    'portFunctionHelp.18':
        'In firmware 94 and 30, the options of this port change how the vehicle drives, and its pin is not used. "Momentary": the motor brakes when the throttle is released, as strongly as "Regenerative braking (EBS)" says. "Other active level": with the throttle partly open, the power falls as the motor turns faster. With both, the motor may also brake while the throttle is open. If several ports have this function or a CAN ID, only one of them counts.',
    'portFunctionHelp.30':
        'In firmware 30 and many other versions, the vehicle drives backward by itself while this is on, without the throttle. In firmware 94, 260S, and some others, the throttle has no effect while this is on, maybe also after that until the vehicle is turned off. The vehicle may also drive by itself there.',
    'portFunctionHelp.43':
        'In firmware 94 and 30: low speed when only this is on, sport mode when only "High speed switch" on another port is on, and mid speed otherwise.',
    'portFunctionHelp.52':
        'In firmware 94 and 30, the controller does not measure the motor temperature with this. It always shows 25 °C, and does not protect the motor from heat. Other versions may use it.',
    'portFunctionHelp.62':
        'In firmware 94, this brake holds while the vehicle stands and the throttle is released. It always uses the same pin of the controller, not this port. After any fault, the brake comes on even while driving, and stays on until the vehicle is turned off.',
    'portFunctionHelp.70':
        'In firmware 94 and 260S, holding the button while the vehicle almost stands turns on reverse, and a short press ends it. Another port needs a function that can reverse, such as "Cruise control and limp home".',
    'portFunctionHelp.118':
        'In firmware 94, this is for two controllers that are connected with each other through CAN. With only one, it can keep the motor very slow.',
    'portFunctionHelp.119':
        'In firmware 94, small movements of the throttle act more gently, except in sport mode.',

    // Dangerous
    'dangerous.intro':
        'These can make a vehicle move, or make a controller stop working.',
    'dangerous.canId': 'CAN ID',
    'dangerous.canIdHelp':
        'Selected by port PD15 on the Ports tab, with "CAN ID A" to "CAN ID H". Most programs only reach a controller on A. Revvia finds the others with "Try Again".',
    'dangerous.canIdNone': 'No port selects one, so the default (A) is likely.',
    'dangerous.canIdPort': 'selected by port {name}',
    'dangerous.restart': 'Restart',
    'dangerous.restartHelp':
        'This cuts the drive for a few seconds. It also clears faults that are over.',
    'dangerous.restartLearning':
        '⚠ Self-learning may be on. Then the motor may turn by itself at the next start.',
    'dangerous.restartSilent':
        'The controller does not answer, so Revvia can not see if the motor is turning. A restart cuts the drive.',
    'dangerous.remote': 'Remote control',
    'dangerous.firmware': 'Firmware',
};
