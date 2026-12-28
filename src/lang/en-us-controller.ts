import type { LanguageData } from '../i18n/languages';

// Text for the controller page: settings, ports, live data and faults.
export const enUSController: LanguageData = {
    'controller.title': 'Controller',
    'controller.editing':
        'Tap the name of a setting to see what it does. Your changes stay in the app until you write them to the controller or save them as a file.',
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

    // The icons next to settings. Screen readers say these, too.
    'info.plain': 'What it does',
    'info.careful': 'What it does, and what to be careful about',
    // Titles of the warnings in the explanations. The texts are "risk.<id>".
    'careful.any': 'Be careful',
    'careful.higher': 'Be careful with higher values',
    'careful.lower': 'Be careful with lower values',
    'careful.on': 'Be careful when turning this on',
    'careful.off': 'Be careful when turning this off',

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
        'The limits are not known. Be careful with values that are far from the original.',
    'edit.was': 'Changed, was {value}',

    // The list of all changes
    'changes.back': 'Back to the Settings',
    'changes.dangerous': 'Dangerous.',
    'changes.discard': 'Discard All',
    'changes.discardQuestion':
        'Go back to the settings that were read or opened? Your changes are gone after that.',
    'changes.inController':
        'You also have changes to the settings of the controller. They are not in the controller.',
    'changes.inControllerMaybe':
        'You also have changes to the settings of the controller. They may be in the controller.',
    'changes.inFile': 'You also have changes to the opened file.',
    'changes.many': '{count} changes',
    'changes.maybeInController': '{changes}, may be in the controller',
    'changes.none': 'There are no changes.',
    'changes.notWritten':
        'These changes are only in the app. The next page writes them to the controller, after you confirmed them. You can also save them as a file.',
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
        'Writing has not been tried on a real controller yet, only on a simulated one. It is made from what is known about the original software. Do not rely on it.',
    'write.help':
        'These settings change in the controller. All others stay as they are. Revvia first reads the settings again and stores a backup, then writes, and reads them back to compare.',
    'write.paused':
        'The live data is stopped, so the settings are not read now. Start it to go on.',
    'write.source': 'These settings are from a controller with: {source}',
    'write.summary': '{count}. Boxes to tick in this list: {needed}.',
    'write.allKnown':
        'All settings are sent. Compared to what was read from this controller, {time}: {changes}',
    'write.allUnknown': 'All settings are sent. What changes is not known',
    'write.allUnknownEdited':
        'All settings are sent. What changes is not known. Your own changes: {changes}',
    'write.offline': 'Connect to the controller to write to it.',
    'write.repairLink':
        'How others repaired a controller that keeps no settings',
    'write.cannot.noChanges': 'There are no changes to write.',
    'write.onlyLeftOut':
        'Nothing else is different. Tick the box above if you want to write that.',
    'write.cannot.noController':
        'The settings of the controller are not known right now. They have to be read before writing. This happens by itself while the controller answers.',
    'write.cannot.noSettings': 'There are no settings to write.',
    'write.cannot.otherModel':
        'These settings are from another model of controller, so they can not be written to this one.',
    'write.cannot.unused':
        'Something that you entered can not be used. Finish or undo it first.',
    'write.cannot.which':
        'First say which controller this is. The question is above.',
    'write.calibration':
        'Write the calibration, too: {fields}. It belongs to one controller, and these settings may be from another one.',
    'write.calibrationBack':
        'Write the calibration back, too: {fields}. It was read from this controller before.',
    'write.can':
        'Write the CAN bus settings, too: probably {can}. With a wrong one, no CAN adapter may reach the controller any more.',
    'write.origin.backup':
        'These settings were read from this controller before. Everything that is different is written back, also the calibration.',
    'write.origin.wanted':
        'This is what this controller should have. It was sent, but maybe it was never in the controller.',
    'write.origin.otherBackup':
        'These settings were read from a controller with this device, but Revvia does not know that it was this one. So the calibration and the CAN bus settings stay as they are, unless you choose something else.',
    'write.origin.file':
        'Revvia does not know where these settings are from. So the calibration and the CAN bus settings stay as they are, unless you choose something else.',
    'write.blindOrigin.backup':
        'These settings were read from a controller with this device, but Revvia does not know that it was this one. Everything in them is sent, also the calibration and the CAN bus settings, which belong to one controller.',
    'write.blindOrigin.file':
        'Revvia does not know where these settings are from. Everything in them is sent, also the calibration and the CAN bus settings, which belong to one controller.',
    'write.edited': 'This is your own change. Before, it was: {value}',
    'write.unknownStays':
        'Data without a known meaning is also different. That is not written, because nobody knows what it does.',
    'write.unknownBlind':
        'There is one exception: data without a known meaning is also different, and it is sent as this controller had it before, not as it is in these settings.',
    'can.setting': 'channel {id}, {speed} (number {raw})',
    'can.automatic': 'channel {id}, automatic speed (number {raw})',
    'write.unusual':
        'Revvia would not allow this value, or does not know what it does. It may be from a damaged file.',
    'write.riskAbove': 'What can happen is explained further up.',
    'write.tick': 'I want this change',
    'write.tickField': 'I want this change: {field}',
    'write.checks': 'Before writing',
    'write.tickedAgain':
        'The settings were read again and are the same. Please confirm only these again.',
    'write.tabs':
        'Close all other tabs and windows of Revvia. One with an older version does not know that it has to wait while this one writes.',
    'write.noLocks':
        'This browser can not stop other tabs of Revvia from sending while this one writes. So it is important that they are closed.',
    'write.missingOne': '1 box is not ticked.',
    'write.missingMany': '{count} boxes are not ticked.',
    'write.showMissing': 'Go to the First',
    'write.check.canSetting':
        'This is probably the CAN bus setting, and it changes from {from} to {to}. The controller may not be reachable with a CAN adapter after that.',
    'write.check.fault':
        'The controller reports: {faults}. With this fault, it may store the settings wrong or not at all, or the motor may turn when it should not. After an earlier write, "Writing to memory" is normal until a restart, so turn the vehicle off and on first. I want to write anyway.',
    'write.check.backup':
        'There is no new backup, so what the controller has now can be lost for good.',
    'write.check.canId':
        'A port selects a CAN ID. The controller may not be reachable with this adapter after that.',
    'write.check.learning':
        'A port is set to self-learning. The motor may turn by itself the next time that the controller starts. The motor is mounted firmly, and nobody is near the wheel.',
    'write.check.sameInFile':
        '{values} The file has the same as the controller. I want to keep that.',
    'write.check.oldFunction': '{ports} I want the new functions.',
    'write.check.otherModel':
        'The model number is different: {now} in the controller, {other} in these settings. I am sure that the settings are for this controller. Some software changes an unknown number to another one.',
    'write.check.otherModelStays':
        'The model number is different: {now} in the controller, {other} in these settings. I am sure that the settings are for this controller. The model number itself is not written and stays as it is.',
    'write.oldFunction':
        '{port} was "{old}" before self-learning, and becomes "{new}".',
    'write.check.otherVersion':
        'The settings are from another hardware or software version, and may mean something else in this controller. I checked every one.',
    'write.check.otherVersionStays':
        'The settings are from another hardware or software version ({other}), and may mean something else in this controller. I checked every one. The version numbers themselves are not written and stay as they are ({now}).',
    'write.check.sameController':
        'These settings are from this controller, not only from the same kind. The calibration is replaced, too, and with the one of another controller, voltage and current are measured wrong.',
    'write.check.standing':
        'The vehicle is parked and can not fall or roll away. The driven wheel is off the ground or can turn freely. Nobody touches the throttle. A write is used at once and cuts the drive, also while the motor turns.',
    'write.check.unknown':
        'What the controller has now is not known, so Revvia can not show what changes. I checked all settings in the list above. Data without a known meaning is not in the list, and is sent, too.',
    'write.check.unknownBackup':
        'What the controller has now is not known, so Revvia can not show what changes. These settings were kept on this device before, with the changes in the list above, and I want all of them. Data without a known meaning is sent, too.',
    'write.check.unknownData':
        'Data without a known meaning is different, too. This controller had it like that before, and I want it back.',
    'write.backupHelp':
        'The settings that are in the controller now are stored on this device before writing. Also save them as a file, in case this device breaks.',
    'write.saveNow': 'Save Present Settings',
    'write.start': 'Write to the Controller',
    'write.blind': 'Write Without Reading First',
    'write.blindTitle': 'Write without reading first',
    'write.formTitle': 'What is written',
    'write.showForm': 'Show Other Changes to Write',
    'write.blindHelp':
        'Only for a controller that does not answer at all. All settings are sent, not only the changes, and there is no backup. If it answers after all, nothing is written.',
    'write.blindOpen':
        'Choose what to send: a settings file, or a backup from the end of this page.',
    'write.blindList':
        'If you choose nothing else, the settings in the list below are sent.',
    'write.notBlind': 'Do Not Do That',
    'write.silentTitle': 'The controller does not answer',
    'write.silent':
        'Turn the vehicle on and check the plugs. If it never answers, such as after a wrong CAN ID was written, you can send settings to it without reading it first.',
    'write.silentRestart':
        'That is normal while the vehicle is off. Turn it on again, and Revvia goes on by itself. Only if it never answers, you can send settings to it without reading it first.',
    'write.unreadable.title': 'Something stored here can not be read',
    'write.unreadable.some':
        'This device has stored something about a write or a backup that this version of Revvia can not read. It may be damaged, and it may be about a problem that is not solved. Revvia keeps it as it is.',
    'write.unreadable.all':
        'What this device has stored about writes and backups can not be read. It may be damaged, or from a newer version of Revvia, and it may be about a problem that is not solved. Revvia does not change it, so nothing can be written now. If there is a newer version, load this page again.',
    'write.unreadable.action': 'Put It Aside',
    'write.unreadable.question':
        'Revvia then starts without it, and does not warn about what is in it. It is not deleted: it stays in the storage of this page under another name.',
    'write.everything': 'All settings are replaced',
    'write.question':
        'Leave the vehicle and the adapter on until this is done. It takes a few seconds, or up to a minute with a bad connection. What an interrupted write leaves in the controller is not known.',
    'write.restartNote':
        'Then Revvia restarts the controller and checks if it kept the settings, about 10 seconds more. This cuts the drive. Keep the vehicle still and secured, and do not touch the throttle until it is done.',
    'write.helpRestart':
        'Then it restarts the controller, and compares again to see if the settings were kept.',
    'write.keepStill': 'Keep the vehicle still, and do not touch the throttle.',
    'write.factory.title': 'Write, although it may not be stored?',
    'write.factory.question':
        'The number 15 as the brand can be a factory mode. That is so in the firmware of two versions, 30 and 94. An undervoltage of exactly 2.1 V is the same in version 94. Version 30 stores it as the real limit, so the battery is hardly protected from being drained too far. Other controllers may be different.\n\nIn the factory mode, a write stores none of the settings. It only changes the model and hidden upper limits, such as for the overvoltage and the current, and nobody can read those. The new values look right until a restart. After it, the old ones are back. The controller can keep the number 15, and then it seems to be read-only.\n\nTo avoid this, cancel, and change that value.',
    'write.factory.action': 'Write Anyway',
    'write.factory.sent':
        'The number 15 as the brand can be a factory mode that stores none of the settings. In some versions, an undervoltage of exactly 2.1 V is the same, and in others it is the real limit, which hardly protects the battery. Until a restart, nobody can see which.',
    'write.questionTitle': 'Write to the controller now?',
    'write.learningNote':
        '⚠ Self-learning is on. The motor may turn by itself at the next start. Mount it firmly and keep everybody away from the wheel.',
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
        'That write was interrupted after {count} of {total} parts. What was to change is there, but only a restart shows if it stays.',
    'write.failed.interrupted': 'The write was interrupted',
    'write.failed.refused': 'Nothing was sent this time',
    'write.failed.compare': 'Comparing did not work',
    'write.failed.restart': 'The restart was not confirmed',
    'write.failed.notRestarted': 'The controller was not restarted',
    'write.notRestarted':
        'Revvia does not send anything again by itself. What you can do is below.',
    'write.anyway.title': 'Check without proof of a restart?',
    'write.anyway.question':
        'Revvia reads the settings and compares them. If they match, it does not ask for a restart any more. But before a restart, a controller can show settings that it did not store, and some controllers never show that they have restarted.\n\n"Always Do That" also turns off "Require proof of a restart" in the App Settings.',
    'write.anyway.always': 'Always Do That',
    'write.after.title': 'The settings were sent. What next?',
    'write.after.note':
        '"Restart" restarts the controller, which cuts the drive, and then compares. Only that shows if the settings stay. Keep the vehicle still and secured, and do not touch the throttle. "Check" reads and compares, without a restart.',
    'write.after.restart': 'Restart',
    'write.after.check': 'Check',
    'write.after.done': 'Done',
    'write.notCompared':
        'So this says nothing new about what the controller has. Check the connection, and compare again.',
    'write.earlier': 'Last compared at {time}',
    'write.earlier.details':
        'The last comparison was at {time}. It does not say what the controller has now.',
    'write.earlier.different':
        'The last comparison was at {time}. The settings that Revvia has read from a controller are not the same, so this may not be true any more.',
    'write.otherOpenTitle': 'Another problem is not solved',
    'write.otherOpen':
        'A controller still has a problem from another write. Do not use that vehicle.',
    'write.showOther': 'Show That One',
    'write.which':
        'Revvia wrote to a controller at {time}: {what}. Is the one that is connected now the same? And was it turned off and on since {since}?',
    'write.whichSilent':
        'Revvia wrote to a controller at {time}: {what}. Is the one that is connected now the same?',
    'write.whichDifferent':
        'The settings are not the ones that Revvia knew at {since}.',
    'write.whichTitle': 'Which controller is this?',
    'write.whichHelp':
        'Two of the same kind look the same to Revvia. If you say that it is the same one and that is wrong, Revvia offers settings for it that belong to the other one. If you are not sure, leave the vehicle as it is and find out first.',
    'write.whichOff':
        'If you do not know if it was off, say that it was not. You can turn it off and on later.',
    'write.isSame': 'The Same One',
    'write.isSameOff': 'The Same One, It Was Off',
    'write.isSameOn': 'The Same One, It Was Not Off',
    'write.isAnother': 'Another One',
    'write.notConnected':
        'This is not about the controller that is connected now.',
    'write.notStored':
        'This could not be stored on this device. Revvia only knows it until this page is closed or loaded again. Free some space, or leave the private window.',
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
    'write.verdict.unproven':
        'The settings match, but the restart was not confirmed',
    'write.verdict.unknown': 'It is not known what the controller has now',
    'write.stored.details':
        'They were read back twice, and everything is as it should be.',
    'write.stored.unproven':
        'Until a restart, the controller can show what was sent, also when it did not store it. Only a restart shows if the settings stay.',
    'write.restart.noFault':
        'This controller did not report fault 9 after the write. That is normal for many, but then Revvia can not be sure that it restarted.',
    'write.restart.answered':
        'It answered the restart. That is a good sign, but no proof.',
    'write.restart.silent':
        'It did not answer the restart. Some controllers never do.',
    'write.unproven.details':
        'Before a restart, a controller can show what was sent, also when it did not store it.',
    'write.stored.others':
        'The settings were read back twice, and everything else is as it should be.',
    'write.otherData.details':
        'They were read back twice, and every setting with a known meaning is as it should be. Something else is different:',
    'write.otherData.meaning':
        'Revvia does not know what this does. Others have seen such differences after a write that worked, so it may be normal. But nobody can promise that.',
    'write.accepted.details':
        'You chose to keep what the controller has: {fields}. It is not what was sent.',
    'write.left.details':
        'This part of the opened settings was not written. The controller still has: {fields}.',
    'write.memory.details':
        'They were read back and are as they should be. The controller also reports fault 9, "Writing to memory". In the firmware of two versions, every write sets that until a restart. So it says nothing about whether the settings were stored, and only the restart shows that.',
    'write.waits':
        'Not everything is as it was sent. Until a restart, that says nothing about what was stored.',
    'write.fault9':
        'The controller also reports fault 9, "Writing to memory". That is normal after a write until a restart, and says nothing about whether the settings were stored.',
    'write.failed.details':
        'The controller still reports fault 9, "Writing to memory", after a restart. That is not expected, and the reason is not known. Maybe something is wrong with the stored settings.',
    'write.kept.details':
        'They were compared at {time}, after a restart of the controller, and are as they should be.',
    'write.learned.details': 'Self-learning found these: {values}.',
    'write.old.details':
        'They were read back twice. They are the last ones that were right, from before this write or an earlier one that went wrong.',
    'write.old.kept':
        'They were read after a restart of the controller. They are the last ones that were right, from before.',
    'write.old.waits':
        'What was to change is not there now. Only a restart shows what was stored.',
    'write.old.refused':
        'What was to change is not there, although everything was sent. Some controllers do not allow their settings to be changed.',
    'write.old.interrupted':
        'The write was interrupted, and nothing of it is there.',
    'write.old.lost':
        'The new settings were in the controller after the write, but it did not keep them.',
    'write.count': 'As it was sent: {count} of {total}.',
    'write.stillOld': '{field}: still {now}. It should be {wanted}.',
    'write.isOther': '{field}: now {now}. It should be {wanted}.',
    'write.alsoOther': 'Also different: {fields}.',
    'write.canOther':
        'Probably the CAN bus settings: now {now}. It should be {wanted}.',
    'write.noMemoryState': 'The controller did not say if it has a fault.',
    'write.notConfirmed':
        'The controller did not confirm that it received them. That may be normal for this version, but check them again after a restart.',
    'write.otherBytes':
        'Data without a known meaning has changed, at: {bytes}.',
    'write.unknown.details':
        'Settings were sent, but could not be read back. The controller may have all, some or none of them.',
    'write.unknown.blind':
        'Everything was sent, but the controller did not answer. That is normal until it was restarted.',
    'write.others':
        'If that does not work or is not what you want, one of these instead:',
    'write.step.doNotDrive':
        'Do not use the vehicle, and keep the driven wheel off the ground.',
    'write.step.doNotDriveThat':
        'Do not use that vehicle, and keep its driven wheel off the ground.',
    'write.step.keepOn': 'If you can, leave the vehicle on for now.',
    'write.step.connect': 'Check the plugs, and connect again.',
    'write.step.compare':
        'Read the controller and compare. That changes nothing.',
    'write.step.compareAfter':
        'When it answers, say that it is the same controller and that it was off. Then it is compared. If Revvia does not ask, use "It Was Off and On, Compare".',
    'write.step.restart':
        'Turn the vehicle off, give it a few seconds, and turn it on.',
    'write.step.anyway':
        'Or use "Check Anyway", if it is enough for you that the settings match now.',
    'write.step.restartNow': 'Turn the vehicle off and on again.',
    'write.step.restartToUse':
        'Turn the vehicle off, give it a few seconds, and turn it on. Some settings may only be used after that.',
    'write.step.learning':
        '⚠ Before the next start: self-learning is on, so the motor may turn by itself. Mount it firmly, lift the driven wheel, and keep everybody away.',
    'write.step.learningRestart':
        'Turn the vehicle off, wait 10 seconds, and turn it on. Let the motor finish.',
    'write.step.learningPort':
        'When the motor is done, set this port back to its old function, and write that: {ports}. Do not write the whole backup, because it would undo what was learned.',
    'write.step.checkAgain':
        'When Revvia asks, say that it is the same controller and that it was off. It is then compared again, and only that shows that the settings were kept. If Revvia does not ask, use "It Was Off and On, Compare".',
    'write.step.checkMemory':
        'When Revvia asks, say that it is the same controller and that it was off. It is then compared again. If Revvia does not ask, use "It Was Off and On, Compare".',
    'write.step.checkOld':
        'When Revvia asks, say that it is the same controller and that it was off. It is then compared again, and only that shows that the old settings stay. If Revvia does not ask, use "It Was Off and On, Compare".',
    'write.step.test':
        'Test the brakes and the throttle with the driven wheel off the ground.',
    'write.step.testAndUse':
        'Test the brakes and the throttle with the driven wheel off the ground before you ride. Then this is done.',
    'write.step.canId':
        'If the controller does not answer after the start, its CAN ID or CAN bus settings may be different now. Connect with the serial connector instead, or write the old settings without reading first.',
    'write.step.power':
        'If it does not answer, turn the vehicle off, wait 10 seconds, turn it on, and connect again.',
    'write.step.oldAgain':
        'The controller has the settings from before, and nothing of what was sent since. You can try to write once more.',
    'write.step.tryAgain':
        'To try the new settings once more, use "Open What It Should Have", and write that.',
    'write.step.memoryStays':
        'Until then, nobody knows if the settings stay. If the fault is still there after the restart, maybe something is wrong with the stored settings.',
    'write.step.repair':
        'The controller may need to be repaired. You can restart it and compare once more.',
    'write.step.accept':
        'Keep what the controller has, if it never takes these values, or if you changed them with other software. Only do this if you know that they are safe.',
    'write.step.keep':
        'What is still different can not be written by Revvia. If you know that it is safe for this vehicle, keep what the controller has.',
    'write.step.keepOther':
        'If the difference stays and everything works, use "Keep What the Controller Has". Then Revvia does not warn about it any more.',
    'write.step.report': 'Save the problem report, and ask for help with it.',
    'write.step.wrongOne':
        'If this is another controller after all, do not write to it. Connect again, and choose "Another One" when Revvia asks.',
    'write.step.model':
        'Revvia never writes the model number after reading. The original software changes one that it does not know to 5, and then it stays like that.',
    'write.step.maybeLearned':
        'Self-learning may have found the values that are different, or the controller did not keep what was sent. Revvia can not know which. If the motor did its self-learning since the write, use "Keep What the Controller Has". If it did not, use "Open What It Should Have", and write that.',
    'write.step.writeAgain': 'Use "Open What It Should Have", and write that.',
    'write.step.stop':
        'Do not write the same again, because it did not work. Save the problem report, and ask for help with it.',
    'write.step.factory':
        'Do not write the same again. The number 15 as the brand can be a factory mode, as in the firmware of two versions. An undervoltage of exactly 2.1 V is the same in one of them. A write then stores none of the settings, and only changes hidden upper limits. A controller can keep the number 15, and then it seems to be read-only. The link below shows how others repaired that.',
    'write.step.limited':
        'Do not write the same again. The controller may have a hidden upper limit for this, and may have lowered the value to it. Revvia can not read or change such a limit. Save the problem report, or go on with the lower value.',
    'write.step.restore':
        'Go back: use "Open the Settings From Before", and write those.',
    'write.step.noBackup':
        'There is no backup from this write. To go back, open a settings file and write it.',
    'write.step.connectThat':
        'Connect the controller that was written. Then say that it is the same, and it is compared.',
    'write.step.blind':
        'If the controller never answers, open one of the settings with the buttons below, and write it without reading first. That is offered here while the controller is connected and silent.',
    'write.step.blindHelp':
        'Use the serial connector of the controller, or ask for help. The problem report helps with that, and there is a button for it below.',
    'write.button.compare': 'Read and Compare',
    'write.button.connect': 'Connect',
    'write.button.isSame': 'It Is the Same After All',
    'write.button.report': 'Save Problem Report',
    'write.button.restarted': 'It Was Off and On, Compare',
    'write.button.accept': 'Keep What the Controller Has',
    'write.showSteps': 'Show What to Do Next',
    'write.button.anyway': 'Check Anyway',
    'write.button.base': 'Open the Settings From Before',
    'write.button.wanted': 'Open What It Should Have',
    'write.button.close': 'Close This Message',
    'write.closeTitle': 'Close this warning?',
    'write.closeQuestion':
        'It is not solved. Revvia will not remind you again. It only asks which controller it is before the next write.',
    'write.closeAction': 'Close the Warning',
    'write.acceptTitle': 'Keep what the controller has?',
    'write.acceptQuestion':
        'Revvia then takes these values as right, and does not warn about them any more. Only do this if you know that they are safe for this vehicle.',
    'write.backups': 'Backups on this device',
    'write.backupsHelp':
        'What a controller had before each write. Open one to write it back. The oldest are deleted after 20 writes, and all when the data of this page is cleared.',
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
        'Too much battery current, also when the motor charges the battery, can burn out the controller. It can also make the protection of the battery turn the power off while driving.',
    'risk.brakeSwitch':
        'A manual says that this is the type of the brake switch. When it does not match, the controller may not notice the brake, and the motor may keep pulling. Test the brake with the driven wheel off the ground. In other versions, this is motor noise reduction, and the motor may turn too fast at high speed.',
    'risk.calibration':
        'The manuals say that there is no need to change this. The limits for voltage and current probably use the corrected values, so with a wrong number they may not protect the battery and the controller.',
    'risk.canId':
        'This probably changes the CAN ID that the controller listens to. Then Revvia, other programs and the display may not reach the controller any more, and it looks broken.',
    'risk.directionPort':
        'By its name, this function changes the direction of the motor, maybe by an angle. When that does not match the motor, it may shake, turn the wrong way or run away, maybe also while driving. Test it with the driven wheel off the ground.',
    'risk.fluxWeakening':
        'Too much flux weakening can permanently weaken the magnets of the motor and burn out the controller.',
    'risk.interlockPort':
        'By its name, this function keeps the motor from running at certain times, such as in park or with an empty seat. Without it, or with a wrong signal, the motor may run when you do not expect it.',
    'risk.motorMatch':
        'When this does not match the motor, it can shake, turn the wrong way or run away. Test it with the driven wheel off the ground.',
    'risk.outputPort':
        'The controller then drives this pin instead of reading it. If a switch or a sensor is connected to it, the controller may be damaged.',
    'risk.overvoltage':
        'Above the voltage that the battery and the controller are made for, both can be damaged.',
    'risk.phaseCurrent':
        'The manuals say to only lower the phase current. Too much, or for too long, overheats and burns out the controller.',
    'risk.phaseTime':
        'Too much current for too long overheats and burns out the controller. In the firmware that we read, 0 turns this protection off.',
    'risk.powerPort':
        'This port has to do with the main relay or its pre-charge. With a wrong setting, the vehicle may not turn on, lose power while driving, or damage the relay.',
    'risk.regeneration':
        'This charges the battery. When it is more than the battery can take, the protection of the battery can turn it off, and the controller can burn out.',
    'risk.reverseSpeed':
        'A manual says not to use more than 30 % in reverse, because of accidents.',
    'risk.safetyPort':
        'This port has to do with a brake, the side stand or the emergency stop. With a wrong setting, the motor may keep running when it has to stop, or the brake may come on while driving.',
    'risk.secureBoot':
        'Without this, the vehicle may be ready to drive as soon as it is on, without using the safety switch first. The motor may then turn when you do not expect it.',
    'risk.selfLearning':
        'The motor may turn by itself the next time that the controller starts, to learn its angle and pole pairs. The manual says to fasten the motor first, to prevent shaking. It must be mounted firmly, so never hold it by hand. Keep the driven wheel off the ground, and keep hands and clothes away from it. Give the port its old function back afterwards. Only some versions do this with this function.',
    'risk.speedLimitsOff':
        'In the firmware that we read, the gear speeds, the speed limiter, and the speed for reverse and walk assist only work while this is on. Without it, the vehicle may go much faster than expected, also in reverse. This was found in the code and not tried.',
    'risk.startPhaseCurrent':
        'A manual says that the starting phase current must not be higher than the phase current limit. The controller may overheat and burn out.',
    'risk.temperature':
        'The motor or the controller gets hotter before it is protected, and can be damaged.',
    'risk.temperaturePort':
        'This port has the motor temperature sensor. Without the right function, the controller may not notice that the motor is too hot. The manuals say that this port can not be changed.',
    'risk.throttleEnd':
        'The controller gives full power from this voltage on. When it is lower, turning the throttle a little may already give full power.',
    'risk.throttlePort':
        'By its name in newer programs, this function takes the throttle from messages on the CAN bus. The motor may turn without using the throttle, or not follow it.',
    'risk.throttleProtect':
        'The controller may no longer notice a broken wire of the throttle. The motor could run without using the throttle.',
    'risk.throttleStart':
        'If this is below the voltage of the closed throttle, the motor can start by itself as soon as the vehicle is on.',
    'risk.undervoltage':
        'The battery can be drained too far. When its protection turns it off under load, the controller can burn out.',
    'risk.weakFlux':
        'This changes how the motor is controlled when flux weakening makes it faster. The manuals only adjust it while looking at the motor axis values, and one says not to change it. With a wrong number, the motor may shake, lose power or get too hot at high speed. Change it in small steps, and test with the driven wheel off the ground.',
    // Only in the explanations
    'risk.brand':
        'The number 15 is no brand: in all firmware that we could read, it means that a write stores none of the settings, only the model and hidden upper limits. The controller then seems to be read-only. This was found in the code and not tried. Revvia warns before it writes 15.',
    'risk.currentTimeOff':
        'In one firmware version, the current from the battery only falls to the lower limit, "Charging current limit", while this is on. Without it, the sport mode limit applies all the time, in every gear.',
    'risk.hillDescent':
        'A manual says that this is not suitable for hub motors, because the motor shaft can become loose.',
    'risk.hillHold':
        'The help from Votol says that the controller stops holding when it gets too hot. Then the vehicle can roll away. Always use the brake to stand on a hill.',
    'risk.rateOfDecline':
        'The motor may keep pulling for longer than you expect after you close the throttle.',
    'risk.startingTorque':
        'With more than 0, the vehicle might drive away by itself when it is turned on.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        'Danger, high voltage: 48 to 96 V, and more with a full battery. A shock or a short circuit can kill, also when the vehicle is off. Turn it off and only look. Do not touch, unplug or open anything. Leave the rest to a workshop for electric vehicles.',
    'safety.wiring':
        'High voltage, also when the vehicle is off. Only look, do not touch.',

    // Messages above the tabs
    'notice.cancelled':
        'No adapter was chosen. If it was not in the list, check that it is plugged in and has power.',
    'notice.closing':
        'Closing the last connection. Connecting starts after that.',
    'notice.connecting':
        'Connecting. If the browser shows a list, choose your adapter in it.',
    'notice.file':
        'Viewing the file {name}. This is not what is in the controller.',
    'notice.fileUnknown':
        'Viewing the file {name}. It is not known if the controller has the same.',
    'notice.fileSame':
        'Viewing the file {name}. The controller has the same settings.',
    'notice.last':
        'These settings were read at {time}. They are not live, and may be different now.',
    'notice.noAnswer':
        'The controller does not answer. Turn the vehicle on and check that the adapter is plugged in. This keeps trying.',
    'notice.noAnswerBluetooth':
        'The usual Bluetooth adapter needs the serial connector of the controller. It gets no answer from CAN bus, such as on the USB port of a Sondors Metacycle.',
    'notice.write.running':
        'Settings are being written to the controller. Leave the vehicle on.',
    'notice.write.problem':
        'Writing to a controller did not end well. Do not use that vehicle until it is solved.',
    'notice.write.compare':
        'The new settings were not compared after a restart yet. Turn the vehicle off and on, connect, and compare.',
    'notice.write.compareOld':
        'The controller has the settings from before the last write. Turn the vehicle off and on, connect, and compare.',
    'notice.write.memory':
        'Only a restart shows what the last write stored. Do not use the vehicle before you turned it off and on and compared.',
    'notice.write.otherData':
        'After the last write, some data without a known meaning is different in the controller. That may be normal. See what to do.',
    'notice.write.unreadable':
        'This device has stored something about a write that can not be read. It may be about a problem that is not solved.',
    'notice.silent':
        'If the controller never answers, you can also write settings to it without reading them first.',
    'notice.write.learning':
        'A port is still set to self-learning. The motor may turn by itself at the next start. Set the port back when it is done.',
    'notice.reconnecting': 'The Bluetooth connection dropped. Reconnecting ...',

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Your changes were discarded, because the settings in the controller are not the same as when you made them. It may be another controller. Discarded: {fields}.',
    'edits.fileDiscarded':
        'The file was closed or replaced, so your changes to it were discarded: {fields}.',
    'edits.kept':
        'This is a new connection. The controller has the same settings as before, so your changes are still here: {fields}. Undo them if this is another controller.',

    // Tabs without settings
    'empty.noAnswer':
        'There is nothing to show until the controller answers. You can also open a settings file.',
    'empty.notConnected':
        'Connect to a controller to see its settings and live data, or open a settings file.',
    'empty.unsupported':
        'This browser can not connect to a controller, but you can open a settings file.',
    'empty.waiting':
        'Waiting for the data of the controller. This takes a few seconds.',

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
        'Here you can write settings, and find the backups. Every write first stores a backup on this device, except when a silent controller is written without reading it.',
    'file.backups': 'Backups and Writing',
    'file.live': 'Live data',
    'file.liveHelp':
        'Everything since the app was opened, for a spreadsheet. It is gone when the app is closed.',
    'file.saveLive': 'Save Live Data (CSV)',
    'file.clearLive': 'Clear Live Data',
    'file.clearLiveQuestion':
        'Clear the graphs, statistics and faults? This can not be undone.',
    'file.liveCleared': 'Live data cleared',
    'file.report': 'Problem report',
    'file.reportHelp':
        'What the app and the controller said to each other, also during earlier connections, until you erase it. It includes all settings of these controllers, names of adapters, your browser, phone model and system version. Send it to the author when something does not work. Everybody who gets it can read all of this.',
    'file.saveReport': 'Save Problem Report',
    'file.eraseReport': 'Erase Problem Report',
    'file.eraseReportQuestion':
        'Erase the problem report? A problem may be hard to repeat. This can not be undone.',
    'file.reportErased': 'Problem report erased',
    'file.saved': 'Saved {name} to your downloads',
    'file.savedChanges':
        'Saved {name}, with {changes}. Saving does not change the controller.',
    'file.without': 'Not in the file, because it can not be used: {fields}.',
    'file.unfinished':
        'Not in the file, because you did not finish entering it: {fields}.',
    'source.none': 'There are no settings to save yet.',
    'source.controller': 'Shown now: read from the controller at {time}.',
    'source.expired':
        'Shown now: read from the controller at {time}. It did not answer all the time since then, so this may be different now.',
    'source.file': 'Shown now: the file {name}, not the controller.',
    'source.last':
        'Shown now: read from the controller at {time}, before it was disconnected. Not live.',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Something went wrong. Details:',
    'problem.alreadyConnected':
        'Another connection is still open. Disconnect it first.',
    'problem.blocked':
        'The browser blocked access to the adapter. Check the permissions of this page, reload it and try again.',
    'problem.bluetoothUnavailable':
        'Bluetooth can not be used. Turn it on, and allow the browser to use it in the settings of the phone or computer.',
    'problem.bluetoothUnreachable':
        'The adapter did not respond. Make sure that it has power, move closer and try again. An adapter can only be connected to one device at a time.',
    'problem.bluetoothLost':
        'The Bluetooth connection was lost and did not come back. Move closer and connect again.',
    'problem.notAnAdapter':
        'That device is not a serial adapter. Connect again and choose another one from the list.',
    'problem.adapterUnsupported':
        'This Bluetooth adapter works in a way that is not supported yet. Please save the problem report on the File tab and send it to the author.',
    'problem.cableLost':
        'The connection to the cable was lost. Check the USB plug and connect again.',
    'problem.cableOpen':
        'The cable could not be opened. Close other programs and pages that use it, unplug it, plug it in again and retry.',
    'problem.cableIsCanAdapter':
        'That is the CAN adapter for the Capture page. Choose the blue cable for the controller.',
    'problem.cableUnsupported':
        'This USB device does not work in this way. Try the other way to connect, or another cable.',
    'problem.sendStuck':
        'The adapter stopped accepting data, so it was disconnected. Connect again.',
    'problem.sendFailed':
        'Sending to the adapter failed, so it was disconnected. Connect again.',
    'problem.notPaired':
        'The adapter does not know this device yet. Hold its large button for 3 seconds until it blinks in cyan, start again within 60 seconds, and allow pairing.',
    'problem.notListening':
        'The adapter does not confirm that it only listens, so nothing is recorded. Disconnect it from the vehicle.',
    'problem.notRecordingAdapter':
        'That device is not a CAN adapter with the Revvia Adapter software. Start again and choose another one.',
    'problem.adapterFormat':
        'The software of the adapter does not fit this version of Revvia. Update both.',
    'problem.adapterSettings':
        'The adapter did not take the settings. Switch it off and on while the vehicle is parked, and start again.',
    'problem.adapterChanged':
        'Another page or program changed the settings of the adapter, so the recording ended. Everything until then is stored. Close that page or program, and start another recording.',
    'problem.adapterInUse':
        'Another tab of Revvia uses the adapter. Stop the recording there first.',
    'problem.usbAccess':
        'The browser could not open the USB adapter. Close other programs and pages that use it, or plug it in again. On Linux, the browser needs permission, see "USB CAN adapter on Linux" on this page.',
    'problem.usbBusy':
        'Another program or driver uses the USB adapter. Close it. On Linux, this is usually the driver gs_usb, see "USB CAN adapter on Linux" on this page.',
    'problem.usbUnknown':
        'This USB device does not work as a CAN adapter here. It needs candleLight software (gs_usb). If yours looks like a serial port, choose the other kind of USB adapter.',
    'problem.usbNotSilent':
        'This USB adapter can not only listen, so it is not used. Its software may be too old.',
    'problem.usbBitRate':
        'This USB adapter can not use this speed. Choose another one.',
    'problem.serialAccess':
        'The browser could not open the USB adapter. Close other programs and pages that use it. If you just plugged it in, wait a minute. On Linux, you need permission, see "USB CAN adapter on Linux" on this page.',
    'problem.serialNotSilent':
        'It is not certain that the software of this USB adapter only listens. It may disturb the CAN bus of the vehicle, so Revvia does not use it. See "Software for a CANable 2" on this page.',
    'problem.serialUnknown':
        'This USB device did not answer like a CAN adapter that Revvia knows. Plug it in again and retry, or choose the other kind of USB adapter. See also "Software for a CANable 2" on this page.',
    'problem.usbSetup':
        'The USB adapter did not take the settings. Plug it in again and retry.',
    'problem.usbLost':
        'The connection to the USB adapter was lost, so the recording ended. Everything until then is stored. Unplug the adapter from the computer, because it can still be active on the CAN bus. Then plug it in again and start another recording.',
    'problem.usbUnplugged':
        'The USB adapter was unplugged before the recording started, or its connection was lost. Plug it in again and retry.',
    'problem.storageFull':
        'There is no space left on this device, so nothing more can be stored. What was stored before is still there. Save your recordings and rides as files, then delete them here.',
    'problem.storageFailed':
        'The browser could not store or read this. Private windows and full devices can be the reason. What was stored before is still there.',
    'problem.recordingDeleted':
        'This is not on this device any more. Maybe it was deleted in another tab.',
    'problem.rideFile':
        'This is not a ride file from Revvia, or it was changed or damaged. Nothing was stored.',
    'problem.rideFileSize': 'This file is too big for a ride.',
    'problem.rideOpening':
        'Another tab removed this ride while the file was being opened. Nothing of it was stored. Open the file again.',
    'problem.rideVersion':
        'This ride file is from another version of Revvia. Update the app and try again.',
    'problem.disconnected': 'The connection to the controller ended.',
    'problem.writeOffline': 'There is no connection to the controller.',
    'problem.writeNoRead':
        'The controller did not send its settings. Check the connection and try again.',
    'problem.writeReadsDiffer':
        'The settings were read twice, and were not the same. The connection may be bad. Check the plugs and try again.',
    'problem.writeChanged':
        'The controller has other settings than the ones on the screen. It may be another controller. Look at the list again.',
    'problem.writeNoLive':
        'The controller did not say if the motor stands still. Try again.',
    'problem.writeMotor':
        'The motor is turning. Wait until it stands still, and do not touch the throttle.',
    'problem.writeFault':
        'The controller reports a fault with itself, its memory, or a motor that ran away, that was not there when you confirmed. Turn the vehicle off and on. If the fault stays, the page asks if you want to write anyway.',
    'problem.writeFactory':
        'Nothing was sent. These settings can start a factory mode that stores none of them, and that was not confirmed for exactly these values. Start the write again, and read the warning.',
    'problem.writeNoBackup':
        'The backup could not be stored on this device. Private windows and full devices can be the reason.',
    'problem.writeSlept':
        'This device was asleep or too slow, so it stopped. Keep the screen on.',
    'problem.writeNotRead':
        'The controller did not send its settings, or not two times the same.',
    'problem.writeNotRestarted':
        'The controller gave no sign that it has restarted.',
    'problem.writeOnlyByHand':
        'Self-learning or the factory mode may be on. So Revvia does not restart this controller by itself.',
    'problem.writeOtherTab':
        'Another tab of Revvia is writing. Go to that one.',
    'problem.writeTabBusy':
        'Another tab of Revvia uses the connection and does not stop. Close all other tabs, and try again.',
    'problem.writeAnswers':
        'The controller answers after all, so nothing was written without a backup. Wait until its settings are shown, and write in the normal way. If they never appear, check the plugs.',
    'problem.writeNoise':
        'Something arrived, but no complete answer. Either the connection is bad, or the adapter repeats everything that is sent. So nobody knows if the controller is silent, and nothing was written. Check the plugs, or use another adapter.',
    'problem.writeOther':
        'You said that this is another controller. Connect the one that was written to compare it.',
    'problem.writeWhich':
        'First say if this is the controller that was written before.',
    'problem.writeCompared':
        'The controller was compared first, and does not have what was written before. Look at that on this page, and then decide what to write.',
    'problem.writeUnreadable':
        'This device has stored something about writes that can not be read, and Revvia does not overwrite it. Put it aside first. The button for that is on this page.',
    'problem.fileSize':
        'This file is too big for a settings file. Choose an .ini file from this or the original software.',
    'problem.fileRead': 'The file could not be read. Choose it again.',
    'problem.fileLine':
        'This is not a settings file. Line {line} is not a number from -128 to 255.',
    'problem.fileCount':
        'This is not a complete settings file. It has {count} numbers instead of {expected}.',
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
        'The line is the 5-second average. The shaded area goes from the lowest to the highest value.',
    'dashboard.historyNote':
        'This is kept until the app is closed. To keep it longer, record a ride on the Ride page, or save it on the File tab.',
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
        'Clear this list? Faults that are still active come back. This does not change anything in the controller.',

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
        'The battery voltage is too low. Charge the battery. If it is full, turn the vehicle off and look at the plugs of the battery.',
    'faultHelp.3':
        "Turn the vehicle off, and look at the plug and the thin wires of the motor's Hall sensors for water and damage.",
    'faultHelp.4':
        'The battery voltage is too high. It can happen when braking with a full battery. Otherwise check the charger and the overvoltage limit.',
    'faultHelp.5':
        'In most of the firmware that we read, this means that the current sensors in the controller do not show zero when it starts. Turn the vehicle off and on. If it comes back, the controller may need repair.',
    'faultHelp.6':
        'The motor could not turn. Check that nothing blocks the motor or what it drives, and that the brakes are not stuck.',
    'faultHelp.7':
        'The throttle voltage is outside of its limits. Release the throttle, and turn the vehicle off and on. If it comes back, turn it off and look at the plug of the throttle.',
    'faultHelp.8':
        'The motor turned when it should not. Do not use the vehicle. Check the throttle and the motor settings.',
    'faultHelp.9':
        'After settings were written, or after self-learning, this is normal until a restart. When it is still there after that, the reason is not known, and maybe something is wrong with the stored settings. Do not use the vehicle before you turned it off and on, and compared the settings.',
    'faultHelp.11':
        'The list of faults does not explain this one. This may help: turn the vehicle off, and on again without touching the throttle and brakes. If it comes back, turn it off and look at their plugs.',
    'faultHelp.12':
        'Stop and let the motor and the controller cool down. Look at both temperatures to see which one is hot, because versions of the firmware differ in what this fault means. Check that air can reach the controller.',
    'faultHelp.13':
        'The current was above the limit. Accelerate more gently. If it comes back, turn the vehicle off and look at the motor wires.',
    'faultHelp.14':
        'The controller gets no good signal from the throttle. Do not use the vehicle. Turn it off, and look at the plug and the wires of the throttle.',
    'faultHelp.15':
        'The controller can not measure the current. Turn the vehicle off and on. If it comes back, the controller may need repair.',
    'faultHelp.16':
        'The controller can not measure the current. Turn the vehicle off and on. If it comes back, the controller may need repair.',
    'faultHelp.17':
        'Check that the brake switches work and that the brake is not on all the time. Test the brakes before using the vehicle.',
    'faultHelp.18':
        'In the firmware that we read, this means that there is voltage behind the main relay before it should close. The relay may be stuck, or it closed too early. Turn the vehicle off, and look at the plugs of the main relay. The relay may need to be replaced.',
    'faultHelp.19':
        'The part of the controller that drives the motor reports a failure. The cause can also be the motor or its wires. Turn the vehicle off, and look at the thick motor wires first. If they look good, have the motor and the controller checked.',
    'faultHelp.20':
        'A power transistor in the controller failed, or motor wires touch. Turn the vehicle off and do not move it far. The controller may need repair.',
    'faultHelp.21':
        'One of the three thick motor wires has no contact. Turn the vehicle off and look at them.',
    'faultHelp.22':
        'The thick motor wires touch each other or other metal, or the controller failed. Turn the vehicle off and look at the wires. In the firmware that we read, nothing reports this fault.',
    'faultHelp.23':
        'The controller has a defect inside. Turn the vehicle off and on. If it comes back, the controller needs repair.',
    'faultHelp.24':
        'The controller could not charge its capacitors when turning on. Turn the vehicle off, and look at the plugs of the battery and the main relay.',
    'faultHelp.27':
        'Stop and let the motor and the controller cool down. Look at both temperatures to see which one is hot, because versions of the firmware differ in what this fault means. Check that air can reach the controller.',
    'faultHelp.31':
        'The battery reports that it is empty. Charge it. If it is full, turn the vehicle off and look at its plugs.',
    'faultHelp.unknown':
        'This program does not know this one. Save the problem report on the File tab and send it to the author.',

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
        'What kind of battery the vehicle has, by its rated voltage. A full battery has a higher voltage than this. A manual says that it must not be higher than what the controller is made for. Revvia does not change the voltage limits below when you change this.',
    'field.overvoltage': 'Overvoltage limit',
    'fieldHelp.overvoltage':
        'When the battery voltage is above this, the controller does not power the motor. Too low causes problems with a full battery: the vehicle may not drive. A manual says to set it for the battery that you have.',
    'field.softUndervoltage': 'Soft undervoltage limit',
    'fieldHelp.softUndervoltage':
        'When the battery voltage falls below this, the controller reduces power more and more, until it gives none at the undervoltage limit. The vehicle gets slower before it stops. The manuals say to set it 3 V above the undervoltage limit.',
    'field.underVoltage': 'Undervoltage limit',
    'fieldHelp.underVoltage':
        'When the battery voltage falls below this, the controller stops powering the motor. With a higher value, the vehicle stops earlier and leaves more in the battery. A manual says to set it for the battery that you have.',
    'field.undervoltageVariation': 'Undervoltage recovery',
    'fieldHelp.undervoltageVariation':
        'After stopping for undervoltage, the voltage must rise by this much before the vehicle runs again. This keeps the motor from turning off and on again and again with an empty battery. The manuals say that 1 V is normal.',
    'field.voltageCalibration': 'Voltage calibration',
    'fieldHelp.voltageCalibration':
        'Corrects the battery voltage that the controller measures, so that it is the same as the real one. This is a number without a unit. A wrong value can cause false undervoltage or overvoltage faults.',
    'field.doubleVoltageDetection': 'Dual voltage detection',
    'fieldHelp.doubleVoltageDetection':
        'For vehicles that are used with two kinds of battery. Allows a battery that is one voltage category above or below the rated voltage. A manual says that a port needs the function for this, too.',
    'field.doubleVoltageDetectHigh': 'Dual voltage default',
    'fieldHelp.doubleVoltageDetectHigh':
        'Only for vehicles that are used with two kinds of battery. This says if the rated voltage is the lower or the higher of the two.',
    'field.busCurrentLimit': 'Charging current limit',
    'fieldHelp.busCurrentLimit':
        'The highest current for charging the battery, when the motor brakes. The help from Votol says to use at most what the battery allows for charging. In one firmware version, it is the lower limit for driving instead: after some time with a high current, in any gear, the battery current falls to this value. That only happens while "Sport mode has a time limit" is on. For a battery that can not be charged in this way, the sources do not agree on a value, so ask its maker.',
    'field.phaseCurrentMax': 'Phase current limit',
    'fieldHelp.phaseCurrentMax':
        'Phase current flows between controller and motor, and makes the torque. This is its limit. Higher accelerates more strongly, but makes the controller and the motor hotter. This is a number without a unit, because no manual says how it relates to amps. The highest value depends on the model of the controller.',
    'field.currentCalibration': 'Current calibration',
    'fieldHelp.currentCalibration':
        'Corrects the battery current that the controller measures, so that it is the same as the real one. This is a number without a unit.',
    'field.throttleLowProtect': 'Low fault voltage',
    'fieldHelp.throttleLowProtect':
        'The throttle gives a voltage that rises when you turn it. A voltage below this is a throttle fault, such as a broken wire. It must be lower than the voltage of a closed throttle.',
    'field.throttleStart': 'Start voltage',
    'fieldHelp.throttleStart':
        'The motor starts above this voltage and stops below it. It must be higher than the voltage of a closed throttle. When it is much higher, you have to turn the throttle further before the vehicle moves.',
    'field.throttleEnd': 'Full throttle voltage',
    'fieldHelp.throttleEnd':
        'This voltage and higher is 100% throttle. A manual says to use the highest voltage that your throttle gives. When this is higher than that, you never get full power.',
    'field.throttleHighProtect': 'High fault voltage',
    'fieldHelp.throttleHighProtect':
        'A voltage above this is a throttle fault, such as a short circuit, and the motor stops. It must be higher than the voltage of a fully opened throttle. The throttle runs on 5 V, so a limit above that can not find a short circuit.',
    'field.startingTorque': 'Starting torque',
    'fieldHelp.startingTorque':
        'How strongly the motor pulls right when it starts, to close the small gap between the teeth of its gears. This is for motors with a gearbox. The manuals say that it is usually 0.',
    'field.torqueSmoothingFactor': 'Engagement torque',
    'fieldHelp.torqueSmoothingFactor':
        'Lets the gears of a motor with a gearbox engage gently, without a jerk. With a higher value, the full torque comes later. 0 is no smoothing.',
    'field.rateOfRise': 'Acceleration rate',
    'fieldHelp.rateOfRise':
        'How quickly power follows when opening the throttle. Higher is faster, and lower is gentler.',
    'field.rateOfDecline': 'Deceleration rate',
    'fieldHelp.rateOfDecline':
        'How quickly power drops when closing the throttle. Higher is faster. With a lower value, the motor keeps pulling for a moment after you close the throttle.',
    'field.softStart': 'Soft start',
    'fieldHelp.softStart':
        'Accelerates gently from a standstill. Without it, the power is there at once.',
    'field.softStartGrade': 'Soft start level',
    'fieldHelp.softStartGrade':
        'How strong the start is while soft start is on. The manual says that a higher level gives more power when starting, so a lower one is gentler.',
    'field.secureBoot': 'Safe start',
    'fieldHelp.secureBoot':
        'The safety switch must be used before the vehicle runs. This is to keep it from driving off right after turning it on. A vehicle without such a switch may not run while this is on. The original calls this "Secure boot", but it has nothing to do with software security.',
    'field.model': 'Model',
    'fieldHelp.model':
        'The model that the controller reports. You can not change it here. An EM-200/2SP reports EM-100S.',
    'field.brand': 'Brand',
    'fieldHelp.brand':
        'The vehicle manufacturer. The effect of most numbers is unknown.',
    'field.softwareVersion': 'Firmware version',
    'fieldHelp.softwareVersion':
        'The number that the controller gives for its software. Different versions can give the same number. A few settings mean something else in other versions. Their explanations say so when it is known. With a controller on CAN, it probably comes from the cable.',
    'field.hardwareVersion': 'Hardware version',
    'fieldHelp.hardwareVersion':
        'The number that the controller gives for its hardware. It may not be exact. With a controller on CAN, it probably comes from the cable.',

    'field.maxRpmGear1': 'Low gear speed',
    'fieldHelp.maxRpmGear1':
        'How fast the motor may turn in low gear, as a percentage of the setting "Hill descent speed". This probably only works while hill descent control is on.',
    'field.maxRpmGear2': 'Mid gear speed',
    'fieldHelp.maxRpmGear2':
        'How fast the motor may turn in mid gear, as a percentage of the setting "Hill descent speed". This probably only works while hill descent control is on.',
    'field.maxRpmGear3': 'High gear speed',
    'fieldHelp.maxRpmGear3':
        'How fast the motor may turn in high gear, as a percentage of the setting "Hill descent speed". This probably only works while hill descent control is on.',
    'field.gear1AmpMax': 'Low gear current',
    'fieldHelp.gear1AmpMax':
        'How much current low gear may take from the battery, as a percentage of the highest battery current. Lower means less power.',
    'field.gear2AmpMax': 'Mid gear current',
    'fieldHelp.gear2AmpMax':
        'How much current mid gear may take from the battery, as a percentage of the highest battery current. Lower means less power.',
    'field.gearChangingSwitch': 'Gear control',
    'fieldHelp.gearChangingSwitch':
        'How gears are changed: with a button that you press again for the next gear, or with a switch that has a position for each gear. The function of a port must match this.',
    'field.defaultGear': 'Gear when turned on',
    'fieldHelp.defaultGear':
        'The gear that the vehicle has after turning it on. Only used when gears change with a push button.',
    'field.sportCurrentLimit': 'Sport mode current limit',
    'fieldHelp.sportCurrentLimit':
        'The highest current from the battery, in all gears. Low and mid gear get a percentage of it, and high gear all of it. Higher gives more power and more heat. This is in the "Sport mode" group in the original.',
    'field.fluxWeakening': 'Sport mode flux weakening',
    'fieldHelp.fluxWeakening':
        'The magnets of a motor limit how fast it can turn. Flux weakening uses some of the current to work against their field. This spins the motor faster at the cost of torque. Higher is faster. The manuals name 3000, 4000 and 5000 as the highest value, but what is safe depends on the motor.',
    'field.sportModeTimeLimit': 'Sport mode has a time limit',
    'fieldHelp.sportModeTimeLimit':
        'Allows the high current of sport mode only for the time below. This protects the battery, the controller and the motor from getting too hot. The original calls this "Automatic logout".',
    'field.sportModeDuration': 'Sport mode duration',
    'fieldHelp.sportModeDuration':
        'The longest time in sport mode, if it has a time limit. In one firmware version, this is the time with a high current in any gear, not only in sport mode.',
    'field.sportModeRecoveryTime': 'Sport mode recovery time',
    'fieldHelp.sportModeRecoveryTime':
        'After the time limit, how long you have to wait until sport mode works again. In one firmware version, this is about the high current in any gear, not only in sport mode.',
    'field.speedLimiter': 'Speed limiter',
    'fieldHelp.speedLimiter':
        'Limits the speed of the vehicle to the percentage below. The limiter can also be a function of a port, such as for a switch. The help from Votol says that changing gears does not work while the limiter is on.',
    'field.speedLimit': 'Limited speed',
    'fieldHelp.speedLimit':
        'How fast the vehicle can go while the speed limiter is on, as a percentage of the highest speed.',
    'field.reverseSpeedMax': 'Reverse speed',
    'fieldHelp.reverseSpeedMax':
        'How fast the vehicle can go in reverse, as a percentage of the highest speed.',
    'field.cruiseControl': 'Cruise control',
    'fieldHelp.cruiseControl':
        'Keeps the speed without holding the throttle. Anything you do, such as braking, ends it. Test that first. Needs a port with a cruise function, such as for a button.',
    'field.hillDescentControlHDC': 'Hill descent control (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Limits the motor to the highest speed below. In the firmware that we read, the speeds of the gears, the speed limiter, reverse and walk assist are percentages of it, and only work while this is on. When the motor turns faster, for example on a steep descent, it brakes. Newer programs from Votol call this "Constant speed", and Sondors used it to limit the top speed.',
    'field.hillDescentControlSpeed': 'Hill descent speed',
    'fieldHelp.hillDescentControlSpeed':
        'The highest speed of the motor, in turns per minute. The speeds of the gears, the speed limiter, reverse and walk assist are percentages of it, so they change with it. Above it, hill descent control brakes. This is how fast the motor turns, not the speed of the vehicle.',
    'field.hillHoldControlHHC': 'Hill hold control (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Holds the vehicle still when starting on a hill, so that it does not roll back between the brake and the throttle. How long it holds depends on the hill, so it does not replace the brake. This heats the controller. A manual says it is for three-wheelers.',
    'field.movingVehicleBooster': 'Walk assist',
    'fieldHelp.movingVehicleBooster':
        'The motor turns slowly to help when you push the vehicle. The original calls this "Moving vehicle booster".',
    'field.movingVehicleBoosterSpeed': 'Walk assist speed',
    'fieldHelp.movingVehicleBoosterSpeed':
        'How fast the motor turns when it helps you to push, as a percentage of the highest motor speed. The manuals want walking speed, not more than 3 km/h.',
    'field.movingVehicleBoosterTorque': 'Walk assist torque',
    'fieldHelp.movingVehicleBoosterTorque':
        'How strongly the motor pulls at most when it helps you to push. Higher helps more on a slope. This is a number without a unit.',

    'field.motorVType': 'Motor type',
    'fieldHelp.motorVType':
        'How the magnets are attached in the motor: on the surface of its rotor, or inside of it in the shape of a V. Hub motors, which are in the wheel, are usually surface-mount. Mid-drive motors, which are in the frame, are usually V-type.',
    'field.polePairs': 'Pole pairs',
    'fieldHelp.polePairs':
        'How many pairs of magnetic poles the motor has, north and south. This belongs to the motor, so its maker knows the number. A wrong value gives a wrong speed.',
    'field.hallShiftAngle': 'Hall sensor angle',
    'fieldHelp.hallShiftAngle':
        'Hall sensors are in the motor and tell the controller which position it has. This angle says how they are placed, so it must match the motor. The manuals say that it is usually -60 for hub motors.',
    'field.exchangeHallYellowBlue': 'Swap yellow and blue Hall wires',
    'fieldHelp.exchangeHallYellowBlue':
        'Hall sensors tell the controller which position the motor has. This has the same effect as swapping two of their thin wires. It matches the controller to the motor without changing the wires.',
    'field.exchangePhaseBlueGreen': 'Swap blue and green phase wires',
    'fieldHelp.exchangePhaseBlueGreen':
        'The three thick phase wires bring the power to the motor. This has the same effect as swapping two of them. It matches the controller to the motor without changing the wires.',
    'field.motorRotationReversed': 'Motor direction',
    'fieldHelp.motorRotationReversed':
        'Which way the motor turns when the vehicle drives forward. The right one depends on how the motor is mounted.',
    'field.motorKP': 'Current control KP',
    'fieldHelp.motorKP':
        'The controller measures the motor current all the time and corrects it. KP is how strongly it reacts to a difference. This adjusts sound and resonance of the motor when starting. Lower it for a loud motor. The original wrongly calls this "High Flux-Weakening Value", and one manual says not to change it.',
    'field.fluxWeakeningKI': 'Current control KI',
    'fieldHelp.fluxWeakeningKI':
        'The controller measures the motor current all the time and corrects it. KI is how strongly it corrects a difference that stays. If the motor shakes at high speed, two manuals raise this and one lowers it, so change it by only 50 at a time. The original calls this "Flux-Weakening Value".',
    'field.weakFluxCalibration': 'Flux weakening coefficient',
    'fieldHelp.weakFluxCalibration':
        'Fine-tunes the motor when flux weakening makes it faster. The controller splits the motor current into two parts: the Q axis makes the torque, and the D axis changes the magnetic field. This adjusts the voltage and current of both. The manual tunes this while looking at the motor axis values, and also says that there is no need to change it.',
    'field.fluxCompensation': 'Flux weakening compensation',
    'fieldHelp.fluxCompensation':
        'How the motor current is divided, to get the most torque for the least phase current. Phase current flows between controller and motor. Other versions call this MTPA, maximum torque per ampere. For hub motors, one manual says 15 and another one 10 to 20. Mid-drive motors need more.',
    'field.overModulation': 'Overmodulation (KD)',
    'fieldHelp.overModulation':
        'Gets a little more speed out of the motor by using more of the battery voltage. The manual says that this raises the rated speed and lowers the current without load. It says 0 to 14 for hub motors and 10 to 20 for mid-drive motors. Another manual suggests not to change it.',
    'field.damping': 'Damping',
    'fieldHelp.damping':
        'Prevents the motor from turning by itself. When it is too high, the motor stops too quickly and makes a sound while standing. The manual says 10 to 30, but other versions use this for traction control, with much higher numbers.',
    'field.startPhaseCurrent': 'Starting phase current',
    'fieldHelp.startPhaseCurrent':
        'Phase current flows between controller and motor, and makes the torque. This is its limit for the first part of accelerating. Higher starts more strongly. The original wrongly calls this "Mid Flux-Weakening Value".',
    'field.phaseLimitCurrent': 'Reduced phase current',
    'fieldHelp.phaseLimitCurrent':
        'The current that the motor may get all the time. More, up to the phase current limit, is only allowed for the protection time below. The original wrongly calls this "High Flux-Weakening Value".',
    'field.phaseLimitTime': 'Protection time',
    'fieldHelp.phaseLimitTime':
        'How long the motor may get more than the reduced phase current. This protects the capacitors in the controller from getting too hot. It is a number without a unit. In the firmware that we read, 0 turns this protection off. The original wrongly calls this "Mid Flux-Weakening Value".',
    'field.motorHighTemp': 'Motor: start reducing power',
    'fieldHelp.motorHighTemp':
        'When the motor is this hot, the controller starts to reduce power. This is the first of three stages of protection. Needs a port with the right motor temperature sensor.',
    'field.motorOverTemp': 'Motor: stop',
    'fieldHelp.motorOverTemp':
        'From this temperature on, the motor gets no power. The help from Votol says so, and the firmware that we read does this. It belongs between the other two temperatures. Needs a port with the right motor temperature sensor.',
    'field.motorMaxTemp': 'Motor: end of reducing power',
    'fieldHelp.motorMaxTemp':
        'Power falls evenly from the first temperature and would be nothing at this one, but the motor already stops before that, at the second one. A lower number makes power fall faster. The help from Votol says to use 10 °C (18 °F) more than the second one. Needs a port with the right motor temperature sensor.',
    'field.controllerTempLimit': 'Controller: start reducing power',
    'fieldHelp.controllerTempLimit':
        'When the controller itself is this hot, it starts to reduce power. It stops completely at about 20 °C (36 °F) above this. In one firmware version, a value below 51 °C or above 199 °C is ignored, and 120 °C is used instead. In some versions, this number is not a temperature but has to do with the load, or it is not used.',
    'field.regenerativeBrakingEBS': 'Regenerative braking (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'How strongly the motor brakes. It then works as a generator and charges the battery. Start low: strong braking can make the wheel slip, for example on a wet road. For two wheels, one manual says 8 to 20 % and another one 15 to 20 %. For three or four wheels, both say 20 to 30 %. 0 is off, for batteries that can not be charged in this way.',
    'field.lowBrake': 'Low brake',
    'fieldHelp.lowBrake':
        'How the brake switch is connected. The Chinese label is "low brake enable", which is a brake switch that connects to ground. Other versions call this "Motor noise reduction", and say that the motor turns too fast at high speed unless the setting "Flux weakening coefficient" is raised by 25.',
    'field.speedometerOutputOneLin': 'Speedometer signal',
    'fieldHelp.speedometerOutputOneLin':
        'How the controller tells the display the speed: with pulses, like from a Hall sensor, or with messages on one wire. It must be what the display needs, and the function of a port must match this. The Sondors Metacycle uses the one-wire signal.',
    'field.speedometerAdjustment': 'Speedometer correction',
    'fieldHelp.speedometerAdjustment':
        'Corrects the speed on the display when it is wrong. The vehicle does not get faster or slower. 9428 means no correction in one firmware version. Otherwise, divide the real speed by the shown speed, multiply by 64, round, and multiply by 256. In some versions, this number limits the load or is not used. Then leave it as it is.',

    // Ports
    'ports.intro':
        'What each pin of the controller does. Used ones are first. Tap the name of a pin or a setting to see what it does. Do not choose "Output" for a pin with a switch or a sensor, because that may damage the controller. Your changes stay in the app until you write them to the controller or save them as a file.',
    'portPart.Fud': 'Variant',
    'portPartHelp.Fud':
        'Some functions have variants. The original software only calls them F, U and D. With the Hall speedometer output, F is for a number and U for the speed.',
    'portPart.Io': 'Direction',
    'portPartHelp.Io':
        'Whether the controller reads this pin, such as from a switch, or drives it, such as for a light. It must match the function.',
    'portPart.La': 'Other active level',
    'portPartHelp.La':
        'Reverses which voltage turns the function on. The original software calls this LA.',
    'portPart.Program': 'Function',
    'portPartHelp.Program':
        'What this pin is for. It must match what is connected to it, and other settings that belong to the function. Do not choose a CAN ID by accident: then programs may not reach the controller any more.',
    'portPart.Sw': 'Momentary',
    'portPartHelp.Sw':
        'For a button that springs back, instead of a switch. The original software calls this SW.',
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
        'These can make a vehicle move, or make a controller stop working. They need a confirmation, and another one before they are written to the controller.',
    'dangerous.canId': 'CAN ID',
    'dangerous.canIdHelp':
        'To change this, choose the function of a port on the Ports tab. The controller probably listens to one of eight CAN IDs. A port with a function from "CAN ID A" to "CAN ID H" probably selects it. When this changes, a program that uses the old ID may not reach the controller any more, which looks like it is broken.',
    'dangerous.canIdNone': 'No port selects one, so the default (A) is likely.',
    'dangerous.canIdPort': 'selected by port {name}',
    'dangerous.remote': 'Remote control',
    'dangerous.remoteHelp':
        'The software controls throttle and gears instead of the driver. The motor can turn.',
    'dangerous.firmware': 'Firmware download',
    'dangerous.firmwareHelp':
        'Replaces the software in the controller. This stays unavailable until it is known how to recover from a failed download.',
    'dangerous.unavailable': 'Not available yet',
};
