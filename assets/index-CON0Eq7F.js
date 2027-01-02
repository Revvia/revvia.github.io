const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ar-B3kM-Tot.js","assets/fudgel-BN14KVcQ.js","assets/de-C4Zm8R-g.js","assets/es-cUTqUqb7.js","assets/fr-Bz-0K9vT.js","assets/id-DYbj864Q.js","assets/ja-C10JmJJ-.js","assets/pt-Cj1DFAgw.js","assets/ru-NvhIjjND.js","assets/tr-Z8jIplIq.js","assets/vi-CBQFTsTO.js","assets/zh-BaSuI_qx.js","assets/esptool-BIPpvFzD.js","assets/preload-helper-CGV13AHX.js","assets/esp8266-CuYct99l.js","assets/rom-DYXQQsqn.js","assets/esp32-WXSdf6i8.js","assets/esp32c2-CtaW6X4b.js","assets/esp32c3-CnKFdlAP.js","assets/esp32c5-qWf1FDua.js","assets/esp32c6-l_G7TShQ.js","assets/esp32c61-DChry8dH.js","assets/esp32h2-CA_DCsai.js","assets/esp32p4-CzyzxZDZ.js","assets/esp32s2-By_e-q91.js","assets/esp32s3-DcmSRGDh.js"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-CWIbYaaI.js";import{a as qt,i as u,n as _,o as R,r as Ip,s as Y,t as O}from"./fudgel-BN14KVcQ.js";import{t as Ct}from"./preload-helper-CGV13AHX.js";function Np(t,e){const i=e.map(r=>r.toLowerCase());for(const r of t){if(!r)continue;const s=r.toLowerCase().replace(/^in(?=-|$)/,"id"),n=i.indexOf(s);if(n>=0)return e[n];const a=s.split("-")[0],o=i.findIndex(l=>l===a||l.split("-")[0]===a);if(o>=0)return e[o]}return""}var Ee=class{constructor(){this.G=Promise.resolve()}async ask(t,e=()=>!0){return await this.choose(t,e)===!0}choose(t,e=()=>!0){const i=this.G.then(()=>new Promise(r=>setTimeout(r))).then(()=>e()&&this.d(t));return this.G=i.catch(()=>{}),i}async closed(){await this.G}d(t){return new Promise(e=>{const i=Object.assign(document.createElement("confirm-dialog"),{question:t});i.addEventListener("answer",r=>{i.remove(),e(r.detail)}),document.body.append(i)})}},_p={"install.title":"Install Adapter Firmware","install.about":"About the Bluetooth CAN Adapter","install.board":"Only for an M5Stack AtomS3-Lite. Revvia refuses most other boards, but it can not recognize all of them.","install.warning":"Only connect USB-C, and nothing else. Never connect the adapter to the vehicle at the same time.","install.replaces":"This replaces the program on the adapter. If it has working firmware that Revvia installed, phones and computers stay paired. Otherwise, the adapter forgets them, and the steps after installing say how to pair again.","install.unsupported":"This browser can not install firmware. Use Chrome or Edge on a computer.","install.before":"Before Installing","install.picture":"The adapter on its CAN base. The circle marks the small button on the side.","install.step.unplug":"Disconnect the adapter from everything, also from the vehicle. Disconnect other boards like it from this computer, because the wrong one could be overwritten.","install.step.plug":"Connect the adapter to this computer with an unchanged USB-C cable. Never use the one that you made for the vehicle. Some cables can only charge, and do not work.","install.step.hold":"Hold the small button on the side for about 2 seconds, until a green light comes on. Then release it. The light goes out again.","install.step.choose":'Press "Install", and choose the adapter in the list. It is usually called "USB JTAG/serial debug unit".',"install.start":"Install","install.again":"Install Again","install.cancelled":"Nothing was chosen. If the list was empty, use another USB-C cable that can carry data, or another USB port. Then hold the button on the side again until the green light comes on.","install.keepConnected":"Do not unplug the adapter, and leave this page open.","install.state.loading":"Loading and checking the firmware file","install.state.connecting":"Connecting to the adapter","install.state.checking":"Checking that it is the right board","install.state.writing":"Installing","install.state.verifying":"Comparing what was installed","install.state.restarting":"Restarting the adapter","install.state.done":"The firmware is on the adapter, and was read back to check it.","install.done":"Installed","install.after.press":"Press the small button on the side once, briefly. This starts the new firmware. The light can stay dark until then.","install.after.base":"Unplug USB-C. If the adapter is not on its CAN base, put it on. Then connect USB-C again.","install.after.light":"It works when the light slowly pulses in blue. If it stays dark, install again. A long red light with short gaps means that the CAN hardware did not start. Do not connect it to the vehicle then.","install.after.pair":'For Bluetooth, pair each phone or computer, one after the other. If it was paired before, first remove "Revvia CAN Bridge" in its Bluetooth settings. On it, open the "Capture" page and choose "Bluetooth CAN Adapter". Then hold the large button on top of the adapter for 3 seconds until it blinks in cyan, and release it. Within 60 seconds, press "Start Recording" and allow pairing.',"install.after.paired":"Phones and computers that were paired before are still paired. They can also read and write the settings of a Votol controller now. To pair a new one, hold the large button on top for 3 seconds until it blinks in cyan, release it, and connect within 60 seconds. To forget all of them, hold the large button on top for 10 seconds, until it turns white.","install.after.use":'Use it on the "Capture" page to record. For the settings of a Votol controller, press "Bluetooth Adapter" or "USB Adapter" on the "Connection" page. It cannot record and handle settings at the same time.',"problem.firmwareDamaged":"The firmware file does not fit this version of Revvia, so nothing was installed. If Revvia offers an update, install it. Then try again.","problem.firmwareMissing":"The firmware could not be loaded, so nothing was installed. Check the internet connection. If Revvia offers an update, install it. Then try again.","problem.installConnect":"The adapter does not answer. This attempt changed nothing on it. Unplug it, connect it again, hold the button on the side until the green light comes on, and try again.","problem.installIncomplete":"The installation did not finish, so the adapter does not work now. This can be repaired: unplug it, connect it again, hold the button on the side until the green light comes on, and install again.","problem.installForSettings":"The adapter is connected for the settings. Disconnect it on the Connection page before you install.","problem.installInUse":'The adapter could not be opened, so nothing was changed on it. Close other programs and tabs that use it. Then unplug it, connect it again, and wait a minute. For Linux, see "How do I get started?".',"problem.installOtherBoard":"This does not seem to be an M5Stack AtomS3-Lite, or it is locked. Nothing was changed on it. If it is one, unplug it and try again. If not, unplug it and connect it again to start its own program.","problem.installOtherDevice":"This is another device, so nothing was changed on it. Choose the adapter in the list.","problem.installRecording":"A recording is running. Stop it before you install."},Mp={"capture.title":"Capture","capture.contentsHtml":R`
        <p>
            The capture file has everything from the CAN adapter, your marks,
            everything from the controller's own adapter if it is connected, and
            GPS positions if you turn them on here or for a ride. It is
            <b>not</b> automatically uploaded anywhere.
        </p>
    `,"capture.adapter":"Adapter","capture.source.bluetooth":"Bluetooth CAN Adapter","capture.source.usb":"USB CAN Adapter with candleLight","capture.source.usbSerial":"USB CAN Adapter as serial port","capture.unsupported.bluetooth":"This browser has no Bluetooth.","capture.unsupported.usb":"This browser can not use USB devices.","capture.unsupported.usbSerial":"This browser can not use serial ports.","capture.bitRate":"Speed of the CAN bus","capture.kbit":"{count} kbit/s","capture.start":"Start Recording","capture.stop":"Stop Recording","capture.connecting":"Connecting to the adapter","capture.connectingHelp":"Choose your adapter in the list. If the phone asks whether to pair, allow it.","capture.question":"This adapter takes part in the CAN bus. If the speed of the CAN bus is not really {count} kbit/s, parts of the vehicle can stop working until the vehicle is switched off and on.","capture.continue":"Continue","capture.stopping":"Storing the last frames. This can take some seconds.","capture.bar.recording":"Recording CAN","capture.bar.stopping":"Getting the last frames","capture.bar.disconnected":"Adapter disconnected","capture.bar.errors":"Only errors, wrong speed?","capture.bar.quiet":"Nothing received","capture.bar.wrongSpeed":"Nothing received. Stop recording if the vehicle is on","capture.bar.space":"Little space left","capture.bar.lost":"Frames missing","capture.bar.maybe":"Frames may be missing","capture.bar.ended":"The recording ended because of a problem.","capture.bar.notStarted":"The recording did not start.","capture.bar.cutOff":"A recording was cut off.","capture.bar.cutOffUsb":"A recording was cut off. Unplug the USB CAN adapter","capture.bar.show":"Show","capture.announce.stored":"Recording stored","capture.announce.short":"The recording ended because of a problem.","capture.time":"Time","capture.frames":"Frames","capture.rate":"Per second","capture.missing":"Missing","capture.live":"Live data","capture.positions":"Positions","capture.missingNotCounted":"Unknown","capture.missingUnknown":"{count}, maybe more","capture.neverReceived":"Nothing is received. Is the vehicle on? Are CAN H and CAN L connected, and not swapped? If all that is right, try another speed.","capture.neverReceivedSpeed":"Nothing is received. If the vehicle is on, stop recording and unplug the adapter from the computer: the speed is probably wrong, and that disturbs the CAN bus.","capture.nothingNow":"Nothing is received now. If the vehicle is on, stop recording, plug the adapter in again, and start another one.","capture.busErrors":"Only errors are received. The speed is probably wrong. Stop, and try another one.","capture.interrupted":"The adapter is disconnected. Trying to connect again. Move closer, and check its power.","capture.lowSpace":"This device is nearly full. The recording ends when it is full.","capture.warning.lost":"Frames are missing, because the adapter or the connection was too slow.","capture.warning.lostUnknown":"Frames are missing, and nobody knows how many.","capture.warning.damaged":"Some messages of the adapter could not be read, so frames can be missing.","capture.warning.interrupted":"The connection to the adapter was interrupted, so frames can be missing.","capture.warning.background":"This page was in the background, so frames can be missing.","capture.mark":"Mark","capture.markKey":"Alt+M","capture.marks":"Marks","capture.marksHelp":"Press Mark when something happens, such as when you press the brake.","capture.markSet":"Mark {mark} at {time}","capture.markTitle":"Mark {mark}","capture.markTime":"{time} ({passed} after the start)","capture.markNote":"Note for mark {mark}","capture.notePlaceholder":"What happened?","capture.undo":"Undo","capture.undoMark":"Undo mark {mark}","capture.undone":"Undone","capture.restore":"Restore","capture.restoreMark":"Restore mark {mark}","capture.gps":"Record GPS positions","capture.connect":"Connect the controller to record its live data too","capture.script":"Script","capture.script.none":"None, only number the marks","capture.script.brakes":"Brakes","capture.script.switches":"Lights and switches","capture.script.gears":"Gears","capture.script.own":"My own","capture.ownScript":"Your script, one line for each mark","capture.scriptHelp":"Do what the line says, press Mark, and wait 2 seconds.","capture.scriptAgain":"Start Over","capture.scriptDone":"The script is done.","capture.back":"Back","capture.skip":"Skip","capture.line.frontOn":"Press the front brake","capture.line.frontOff":"Release the front brake","capture.line.rearOn":"Press the rear brake","capture.line.rearOff":"Release the rear brake","capture.line.lightOn":"Switch the light on","capture.line.lightOff":"Switch the light off","capture.line.leftOn":"Switch the left turn signal on","capture.line.leftOff":"Switch the left turn signal off","capture.line.rightOn":"Switch the right turn signal on","capture.line.rightOff":"Switch the right turn signal off","capture.line.hornOn":"Press the horn","capture.line.hornOff":"Release the horn","capture.line.standDown":"Put the side stand down","capture.line.standUp":"Put the side stand up","capture.line.gearLow":"Switch to the low gear","capture.line.gearMid":"Switch to the mid gear","capture.line.gearHigh":"Switch to the high gear","capture.line.reverseOn":"Switch reverse on","capture.line.reverseOff":"Switch reverse off","capture.result.stored":"Recording stored: {duration}, {frames} frames","capture.result.short":"The recording ended too early. Stored: {duration}, {frames} frames","capture.result.empty":"No CAN frames were received.","capture.emptyHelp":"Check that the vehicle is on and the wires are connected, or try another speed.","capture.emptyHelpSpeed":"Unplug the adapter from the computer, then check the wires and the speed. If something in the vehicle does not work now, switch the vehicle off and on.","capture.recordings":"Recordings on this device","capture.noRecordings":"There are no recordings yet.","capture.recordingFrom":"{date}, {time}","capture.recordingDetails":"{duration}, {frames} frames, {size}","capture.megabytes":"{count} MB","capture.space":"Recordings use {used}. There is room for about {left} more.","capture.spaceUnknown":"Recordings use {used}.","capture.inOtherTab":"Being recorded in another tab","capture.cutOff":"The end is missing.","capture.unfinished":"The recording from {date}, {time} was cut off. It is stored until {end}.","capture.unfinishedUsb":"If the USB CAN adapter is still plugged in, unplug it from the computer now. It may have stayed active on the CAN bus without Revvia.","capture.save":"Save File","capture.saveWith":"Save With Positions","capture.saveWithout":"Save Without Positions","capture.positionsHelp":"This recording has GPS positions, which can show where you live.","capture.saving":"Preparing the file: {percent} %","capture.saveFailed":"The file could not be prepared.","capture.saveIncomplete":"The file was saved, but the browser could not read all frames. The file says how many are missing.","capture.showMarks":"Marks and Notes","capture.delete":"Delete","capture.deleteQuestion":"Delete this recording from this device? This can not be undone. Files that you saved stay.","capture.deleteDetails":"{date}, {time}, {duration}, {frames} frames","capture.deleteAll":"Delete All Recordings","capture.deleteAllQuestion":"Delete all of these recordings from this device? This can not be undone. Saved files stay, and so does a recording that is still being made.","capture.deleteAllDetails":"Recordings: {count}. Not saved as a file, or changed since then: {unsaved}.","capture.deletingAll":"Deleting the recordings","capture.notExported":"You have not saved it as a file.","capture.exportedPart":"You have only saved it without positions.","capture.changedSinceExport":"You have not saved it as a file since the last change."},Pp={"controller.title":"Controller","controller.original":"Original software:","controller.raw":"Stored as","controller.unknownValue":"Unknown","state.notConnected":"Offline","state.connecting":"Connecting…","state.reconnecting":"Reconnecting…","state.reading":"Reading…","state.searching":"Searching…","state.noAnswer":"No answer?","state.live":"Live","state.paused":"Paused","state.writing":"Writing…","state.comparing":"Comparing…","state.remote":"Remote control…","state.updating":"Updating…","state.restarting":"Restarting…","header.connection":"Connection:","header.fault":"Fault. Show it on the dashboard.","action.cancel":"Cancel","action.close":"Close this message","action.closeFile":"Close File","action.connect":"Connect","action.disconnect":"Disconnect","confirm.wait":"The button to go on can be used after {count} seconds.","confirm.left":"The button to go on can be used in {count} s.","confirm.ready":"The button to go on can be used now.","action.keep":"Cancel","action.reconnect":"Reconnect","action.moveChannel":"Move to Channel A","action.restartAdapter":"Restart the Adapter","action.showFaults":"Show","action.showUnlock":"Unlock","action.showVehicle":"Show the Controller's Settings","action.showWrite":"Show","action.tryAgain":"Try Again","edit.onlyFits":"That is only what can be stored. No source says which values are safe.","edit.range":"{min} to {max}","edit.riskAction":"Change It","edit.riskNote":"This does not change the controller yet. You write all changes together later.","edit.rounded":"The controller can not store {typed} exactly. It will be {stored}.","edit.still":"Not used, still {value}","edit.undo":"Undo","edit.undoField":"Undo: {field}","edit.unlimited":"Limits are not known.","edit.was":"Changed, was {value}","ports.outputRisk":'"Output" on a pin with a switch or a sensor may damage the controller.',"info.start":"How do I get started?","info.more":"What does this mean?","info.plain":"What it does","info.careful":"What it does, and its risks","careful.any":"Risk","careful.higher":"Risk with higher values","careful.lower":"Risk with lower values","careful.on":"Risk when turning this on","careful.off":"Risk when turning this off","changes.back":"Back to the Settings","changes.dangerous":"Dangerous.","changes.discard":"Discard All","changes.discardQuestion":"Discard all changes and go back to the settings that were read or opened?","changes.inController":"You also have changes to the controller's settings. They are not in the controller.","changes.inControllerMaybe":"You also have changes to the controller's settings. They may be in the controller.","changes.inFile":"You also have changes to the opened file.","changes.many":"{count} changes","changes.maybeInController":"{changes}, may be in the controller","changes.none":"There are no changes.","changes.notWritten":"Only in the app so far. The next page asks you to confirm before writing.","changes.notInController":"{changes}, not in the controller","changes.one":"1 change","changes.review":"Review","changes.show":"Show","changes.some":"{count} of {total} changes","changes.title":"Review Changes","changes.to":"changes to","changes.unused":"Not used yet.","changes.write":"Write to the Controller ...","write.title":"Write to the Controller","write.paused":"Live data is stopped, so settings are not read. Start it to go on.","write.source":"From a controller with: {source}","write.summary":"{count}. Boxes to tick in this list: {needed}.","write.allKnown":"All settings are sent. Compared to what was read from this controller, {time}: {changes}","write.allUnknown":"All settings are sent. What changes is not known","write.allUnknownEdited":"All settings are sent. What changes is not known. Your own changes: {changes}","write.offline":"Connect to the controller first.","write.repairLink":"Why a controller keeps no settings","write.cannot.fromCan":"These settings, or what is known about this controller, were read through the CAN bus. Not all numbers can be read there, so they can only be written to a controller that answers.","write.cannot.mixed":"The last write was not confirmed. Restart the controller and compare first, as described above.","write.cannot.noChanges":"There are no changes to write.","write.onlyLeftOut":"Nothing else is different. Tick the box above to write that.","write.cannot.noController":"The settings of the controller are not known yet. They are read as soon as it answers.","write.cannot.noSettings":"There are no settings to write.","write.cannot.otherModel":"These settings are from another controller model and can not be written to this one.","write.cannot.unused":"An entry can not be used. Finish or undo it first.","write.cannot.which":"First say above which controller this is.","write.calibration":"Also write the calibration: {fields}. It belongs to one controller, and these settings may be from another one.","write.calibrationBack":"Also write back the calibration: {fields}. It was read from this controller before.","write.can":"Also write the CAN bus settings: probably {can}. If wrong, no CAN adapter may reach the controller any more.","write.origin.backup":"Read from this controller before. All differences are written back, also the calibration.","write.origin.wanted":"What this controller should have. It was sent, but maybe it was never in the controller.","write.origin.otherBackup":"Maybe from another controller. Calibration and CAN bus settings stay as they are, unless you choose otherwise.","write.origin.file":"It is not known which controller these are from. Calibration and CAN bus settings stay as they are, unless you choose otherwise.","write.blindOrigin.backup":"Maybe from another controller. Everything is sent, also calibration and CAN bus settings, which belong to one controller.","write.blindOrigin.file":"It is not known which controller these are from. Everything is sent, also calibration and CAN bus settings, which belong to one controller.","write.edited":"Your change. Before: {value}","write.unknownStays":"Data without a known meaning is also different. It is not written.","write.unknownBlind":"One exception: data without a known meaning is sent as this controller had it before, not as in these settings.","can.unknown":"not known, because this adapter can not read it","can.setting":"channel {id}, {speed} (number {raw})","can.automatic":"channel {id}, automatic speed (number {raw})","write.unusual":"Revvia would not allow this value, or does not know what it does. The file may be damaged.","write.riskAbove":"Risk: explained further up.","write.tick":"I want this change","write.tickField":"I want this change: {field}","write.checks":"Before writing","write.tickedAgain":"The settings were read again and are the same. Only confirm these again.","write.tabs":"Close all other tabs and windows of Revvia. They can disturb the write.","write.noLocks":"This browser can not stop other tabs of Revvia from sending during the write.","write.prepare":"Park the vehicle. Do not touch the throttle. Writing cuts the drive at once. Leave the vehicle and the adapter on until this is done, up to a minute.","write.missingOne":"1 box is not ticked.","write.missingMany":"{count} boxes are not ticked.","write.showMissing":"Go to the First","write.check.canSetting":"This is probably the CAN bus setting. It changes from {from} to {to}. After that, a CAN adapter may not reach the controller.","write.check.fault":'The controller reports: {faults}. It may store the settings wrong or not at all, or the motor may turn unexpectedly. ("Writing to memory" is normal after a write. Restart first.) I want to write anyway.',"write.check.backup":"There is no new backup. What the controller has now can be lost for good.","write.check.canId":"A port selects another CAN ID. Other programs and the display may not reach the controller after that.","write.check.learning":"Self-learning is on, so the motor may turn by itself at the next start. The motor is mounted firmly and can turn freely.","write.check.sameInFile":"{values} The file has the same as the controller. I want to keep that.","write.check.oldFunction":"{ports} I want the new functions.","write.check.otherModel":"Model number {now} in the controller, {other} in these settings. Some software changes unknown numbers. I am sure that the settings are for this controller.","write.check.otherModelStays":"Model number {now} in the controller, {other} in these settings. It is not written. I am sure that the settings are for this controller.","write.oldFunction":'{port} was "{old}" before self-learning, and becomes "{new}".',"write.check.otherVersion":"The settings are from another hardware or software version, and may mean something else here. I checked every one.","write.check.otherVersionStays":"The settings are from another hardware or software version ({other}), and may mean something else here ({now}). I checked every one. The version numbers are not written.","write.check.sameController":"These settings are from exactly this controller, not only the same kind. The calibration is replaced, too. A wrong one makes the controller measure voltage and current wrong.","write.check.unknown":"Revvia can not show what changes, because it does not know what the controller has. I checked all settings above. Data without a known meaning is sent too, and is not in the list.","write.check.unknownBackup":"Revvia can not show what changes, because it does not know what the controller has. I want all of these settings, with the changes above. Data without a known meaning is sent, too.","write.check.unknownModel":"The model and the versions can not be read through the CAN bus. So Revvia can not check if this file is for this controller. I am sure that it is.","write.check.unknownData":"Data without a known meaning is different, too. This controller had it like that before, and I want it back.","write.saveNow":"Save Present Settings","write.start":"Write to the Controller","write.blind":"Write Without Reading First","write.blindTitle":"Write without reading first","write.showForm":"Show Other Changes to Write","write.blindHelp":"Only for a controller that never answers. All settings are sent, not only the changes, and there is no backup. If it answers after all, nothing is written.","write.blindOpen":"Open a settings file, or a backup from the end of this page.","write.blindList":"If you open nothing, the settings below are sent.","write.notBlind":"Do Not Do That","write.silentTitle":"The controller does not answer","write.silent":'If "Try Again" does not help, you can write without reading first.',"write.silentRestart":'Normal while the vehicle is off. Turn it on again, and Revvia goes on by itself. If it does not, press "Try Again". Only if that does not help either, write without reading first.',"write.unreadable.title":"Something stored here can not be read","write.unreadable.some":"Some stored data about a write or a backup can not be read. It may be damaged, and may be about an unsolved problem. It stays as it is.","write.unreadable.all":"The stored data about writes and backups can not be read, so nothing can be written now. It may be damaged or from a newer version, and may be about an unsolved problem. It stays as it is. Reload this page to look for a newer version.","write.unreadable.action":"Put It Aside","write.unreadable.question":"Revvia starts without it and does not warn about what is in it. It is not deleted, only stored under another name.","write.everything":"All settings are replaced","write.factory.title":"Write, although it may not be stored?","write.factory.question":`Brand number 15 is a factory mode. In firmware 94 and some others, so is an undervoltage of exactly 2.1 V. In most versions, that is the real limit, which hardly protects the battery.

In factory mode, a write stores none of the settings, only the model and hidden upper limits that nobody can read. After a restart, the old settings are back. If the controller keeps the 15, it seems to be read-only.

To avoid this, cancel and change that value.`,"write.factory.action":"Write Anyway","write.factory.sent":"Brand number 15 is a factory mode that stores none of the settings. In some versions, an undervoltage of exactly 2.1 V is the same. In others, it is the real limit, which hardly protects the battery. Only a restart shows which.","write.learningNote":"⚠ Self-learning is on. The motor may turn by itself at the next start.","write.phase.reading":"Reading and checking the controller","write.phase.comparing":"Reading and comparing","write.phase.restarting":"Restarting the controller","write.phase.sending":"Writing","write.phase.verifying":"Reading back and comparing","write.attempt":"Try {count} of {total}. This can take up to half a minute.","write.keepOpen":"Do not turn the vehicle off, unplug anything, or close this page.","write.phaseCompare":"Nothing is changed in the controller.","write.pages":"Parts that were sent: {count} of {total}.","write.interrupted":"Interrupted after {count} of {total} parts. The changes are there, but only a restart shows if they stay.","write.failed.interrupted":"The write was interrupted","write.failed.refused":"Nothing was sent this time","write.failed.compare":"Comparing did not work","write.failed.restart":"The restart was not confirmed","write.failed.notRestarted":"The controller was not restarted","write.after.title":"The settings were sent. What next?","write.after.note":'"Restart" cuts the drive, and then compares. Only that shows if the settings stay. "Check" compares without a restart.',"write.restart.title":"Restart the controller?","write.restart.note":"This cuts the drive for a few seconds, and then compares the settings. Do not touch the throttle.","write.after.restart":"Restart","write.after.check":"Check","write.after.done":"Done","write.notCompared":"What the controller has is still not known better than before. Check the connection, and compare again.","write.earlier":"Last compared at {time}","write.earlier.details":"This comparison does not say what the controller has now.","write.earlier.different":"Since this comparison, Revvia has read other settings from a controller, so it may not be true any more.","write.otherOpenTitle":"Another problem is not solved","write.otherOpen":"A controller still has a problem from another write.","write.showOther":"Show That One","write.which":"Revvia wrote to a controller at {time}: {what}. Is this the same one? And was it turned off and on since {since}?","write.whichSilent":"Revvia wrote to a controller at {time}: {what}. Is this the same one?","write.whichDifferent":"The settings are not the ones that Revvia knew at {since}.","write.whichTitle":"Which controller is this?","write.whichHelp":'Revvia can not tell two of the same kind apart. If you wrongly choose "The Same One", it offers settings of the other one. If you are not sure, find out first.',"write.whichOff":"Not sure if it was off? Say that it was not. You can turn it off and on later.","write.isSame":"The Same One","write.isSameOff":"The Same One, It Was Off","write.isSameOn":"The Same One, It Was Not Off","write.isAnother":"Another One","write.notConnected":"This is not about the controller that is connected now.","write.notStored":"This could not be stored on this device, and is lost when this page is closed or loaded again. Free some space, or leave the private window.","write.written":"Written at {time}: {what}.","write.sent":"Sent at {time}: {what}.","write.started":"Started at {time}: {what}.","write.valueNow":"{field}: {value}","write.canSettings":"probably the CAN bus settings","write.withoutField":"CAN bus settings or data without a known meaning","write.unknownData":"data without a known meaning","write.verdict.stored":"The controller has the new settings for now","write.verdict.kept":"The controller kept the new settings","write.verdict.storedBack":"The controller has the settings from before again, for now","write.verdict.keptBack":"The controller kept the settings from before","write.verdict.storedAccepted":"The controller has what you chose to keep","write.verdict.keptAccepted":"The controller kept what you chose to keep","write.verdict.left":"Not everything of these settings was written","write.verdict.otherData":"The settings are right, but other data is different","write.verdict.learned":"Self-learning changed the settings","write.verdict.memory":"Only a restart shows if the settings were stored","write.verdict.mixed":"Restart the controller before anything else","write.verdict.failed":"The controller may not have stored the settings","write.verdict.old":"The controller still has the old settings","write.verdict.lost":"The controller has the old settings again","write.verdict.partly":"Not everything is as it should be","write.verdict.unchecked":"The settings were read back, but one check is missing","write.verdict.unproven":"The settings are in the controller","write.verdict.unknown":"It is not known what the controller has now","write.stored.details":"Read back twice. Everything is as it should be.","write.stored.unproven":"Before a restart, the controller can show what was sent without having stored it. Only a restart shows if the settings stay.","write.stored.others":"Read back twice. Everything else is as it should be.","write.otherData.details":"Read back twice. Every setting with a known meaning is as it should be, but something else is different:","write.otherData.meaning":"It is not known what this does. Others saw this after a write that worked, so it may be normal.","write.accepted.details":"You chose to keep what the controller has, not what was sent: {fields}.","write.left.details":"Not written. The controller still has: {fields}.","write.memory.details":'Read back, and as they should be. The controller also reports fault 9, "Writing to memory", which can be normal until a restart. Only the restart shows if the settings were stored.',"write.mixed.details":"The controller did not confirm this write. Until a restart, it can show a mix of old and new settings, so nothing can be written before that.","write.waits":"Not everything is as it was sent. Before a restart, that says nothing about what was stored.","write.fault9":'Fault 9, "Writing to memory", is normal between a write and a restart. It says nothing about whether the settings were stored.',"write.failed.details":'Fault 9, "Writing to memory", is still there after a restart. That is not expected. Maybe something is wrong with the stored settings.',"write.kept.details":"Compared at {time}, after a restart of the controller. Everything is as it should be.","write.learned.details":"Self-learning found these: {values}.","write.old.details":"Read back twice. These are the last settings that were right, from before this write or an earlier one that went wrong.","write.old.kept":"Read after a restart of the controller. These are the last settings that were right.","write.old.waits":"The changes are not there. Only a restart shows what was stored.","write.old.refused":"Everything was sent, but the changes are not there. Some controllers do not allow changes.","write.old.interrupted":"The write was interrupted, and nothing of it is there.","write.old.lost":"The new settings were there after the write, but the controller did not keep them.","write.count":"As it was sent: {count} of {total}.","write.stillOld":"{field}: still {now}. It should be {wanted}.","write.isOther":"{field}: now {now}. It should be {wanted}.","write.alsoOther":"Also different: {fields}.","write.canOther":"Probably the CAN bus settings: now {now}. It should be {wanted}.","write.noMemoryState":"The controller did not say if it has a fault.","write.notConfirmed":"The controller did not confirm that it received them. That may be normal for this version. Check again after a restart.","write.otherBytes":"Data without a known meaning has changed, at: {bytes}.","write.unknown.details":"The settings were sent, but could not be read back. The controller may have all, some or none of them.","write.unknown.blind":"Everything was sent, but the controller did not answer. That is normal until a restart.","write.others":"If that does not work or is not what you want:","write.step.doNotDrive":"Do not use the vehicle until this is solved.","write.step.doNotDriveThat":"Do not use that vehicle until this is solved.","write.step.keepOn":"If you can, leave the vehicle on for now.","write.step.connect":"Check the plugs, and connect again.","write.step.compare":"Read and compare. That changes nothing.","write.step.compareAfter":'When Revvia asks, choose "The Same One, It Was Off". If it does not ask, use "It Was Off and On, Compare".',"write.step.restart":"Turn the vehicle off, give it a few seconds, and turn it on.","write.step.anyway":'Or use "Check Anyway", if a match is enough for you.',"write.step.restartButton":'Press "Restart the Controller". Revvia does the rest. If that does not work, do these steps:',"write.step.restartNow":"Turn the vehicle off and on again.","write.step.restartToUse":"Turn the vehicle off, give it a few seconds, and turn it on. Some settings may only be used after that.","write.step.learning":"⚠ Self-learning is on: the motor may turn by itself at the next start. First mount it firmly, or put the vehicle on a stand, driven wheels off the ground.","write.step.learningRestart":"Turn the vehicle off, wait 10 seconds, and turn it on. Let the motor finish.","write.step.learningPort":"When the motor is done, set this port back to its old function, and write that: {ports}. Do not write the whole backup. It would undo what was learned.","write.step.checkAgain":'When Revvia asks, choose "The Same One, It Was Off". If it does not ask, use "It Was Off and On, Compare". Only this shows that the settings were kept.',"write.step.checkMemory":'When Revvia asks, choose "The Same One, It Was Off". If it does not ask, use "It Was Off and On, Compare".',"write.step.checkOld":'When Revvia asks, choose "The Same One, It Was Off". If it does not ask, use "It Was Off and On, Compare". Only this shows that the old settings stay.',"write.step.canId":'No answer after the start? The CAN ID or CAN bus settings may be different now. Press "Try Again", then Revvia also looks for other CAN IDs. If that does not help, use the serial connector, or write the old settings without reading first.',"write.step.power":"If it does not answer, turn the vehicle off, wait 10 seconds, turn it on, and connect again.","write.step.oldAgain":"The controller has the settings from before, and nothing that was sent since. You can try once more.","write.step.tryAgain":'To try once more, use "Open What It Should Have", and write that.',"write.step.memoryStays":"Until then, nobody knows if the settings stay. If the fault is still there after the restart, maybe something is wrong with the stored settings.","write.step.repair":"The controller may need repair. You can restart it and compare once more.","write.step.accept":"If it never takes these values, or you changed them with other software, you can keep what the controller has.","write.step.keep":"Revvia can not write what is still different. You can keep what the controller has.","write.step.keepOther":'If the difference stays and everything works, use "Keep What the Controller Has". Then Revvia stops warning.',"write.step.report":"Save the problem report, and ask for help with it.","write.step.wrongOne":'If this is another controller after all, do not write to it. Connect again, and choose "Another One".',"write.step.model":"Revvia never writes the model number after reading. The original software changes an unknown one to 5, and it stays like that.","write.step.maybeLearned":'If the motor did its self-learning since the write, use "Keep What the Controller Has". If not, the controller did not keep what was sent: use "Open What It Should Have", and write that.',"write.step.writeAgain":'Use "Open What It Should Have", and write that.',"write.step.stop":"Do not write the same again, because it did not work. Save the problem report, and ask for help with it.","write.step.factory":"Do not write the same again. In a factory mode, a write stores none of the settings, only hidden upper limits. Brand number 15 can start it, and in some versions an undervoltage of exactly 2.1 V. The link below explains the way out.","write.step.limited":"Do not write the same again. The controller may have lowered the value to a hidden limit, which Revvia can not read or change. Save the problem report, or go on with the lower value.","write.step.restore":'To go back, use "Open the Settings From Before", and write those.',"write.step.noBackup":"This write has no backup. To go back, open a settings file and write it.","write.step.connectThat":"Connect the controller that was written, and say that it is the same. Then it is compared.","write.step.blind":"If the controller never answers, open settings with the buttons below, and write them without reading first. This is offered while it is connected and silent.","write.step.blindHelp":"Use the serial connector of the controller, or save the problem report below and ask for help.","write.button.compare":"Read and Compare","write.button.connect":"Connect","write.button.isSame":"It Is the Same After All","write.button.report":"Save Problem Report","write.button.restart":"Restart the Controller","write.button.restarted":"It Was Off and On, Compare","write.button.accept":"Keep What the Controller Has","write.button.anyway":"Check Anyway","write.button.base":"Open the Settings From Before","write.button.wanted":"Open What It Should Have","write.button.close":"Close This Message","write.closeTitle":"Close this warning?","write.closeQuestion":"It is not solved, and Revvia will not remind you again. It only asks which controller it is before the next write.","write.closeAction":"Close the Warning","write.acceptTitle":"Keep what the controller has?","write.acceptQuestion":"Revvia takes these values as right and stops warning.","write.backups":"Backups on this device","write.backupsHelp":"From before each of the last 20 writes. Clearing the data of this page deletes them.","write.backupLabel":"{time}, before changing: {what}","write.sentName":"Wanted at {time}","write.beforeName":"Before {time}","write.open":"Open","write.openLabel":"Open: {name}","write.showAll":"Show All","write.showRows":"Show All Settings","write.save":"Save as File","write.saveLabel":"Save as file: {name}","risk.batteryCurrent":"Too much battery current, also when charging by braking, can burn out the controller. The battery's protection can also cut the power while driving.","risk.brakeSwitch":"If this does not match the brake switch, the motor may keep pulling while you brake. In other versions, this is motor noise reduction, and the motor may turn too fast at high speed.","risk.calibration":"With a wrong number, the voltage and current limits may not protect the battery and the controller. The manuals see no need to change it.","risk.canId":"This probably changes the CAN ID of the controller. Other programs and the display may not reach it any more.","risk.directionPort":"By its name, this changes the direction of the motor, maybe by an angle. If it does not match, the motor may shake, turn the wrong way or run away, maybe also while driving.","risk.fluxWeakening":"Too much can permanently weaken the magnets of the motor and burn out the controller.","risk.interlockPort":"By its name, this stops the motor at certain times, such as in park or with an empty seat. Without it, or with a wrong signal, the motor may run unexpectedly.","risk.limpHomePort":"While this is on, the vehicle can drive without the throttle, forward or backward. Usually, the throttle or brake needs a fault first, but not in every version. The vehicle may keep driving after this is off again. Then hold the brake and turn the vehicle off. Only try limp home with the driven wheels off the ground.","risk.motorMatch":"If this does not match the motor, it can shake, turn the wrong way or run away.","risk.outputPort":"The controller then drives this pin instead of reading it. With a switch or a sensor on it, the controller may be damaged.","risk.overvoltage":"If it is too high, the battery and the controller can be damaged.","risk.phaseCurrent":"The manuals say to only lower the phase current. Too much, or for too long, overheats and burns out the controller.","risk.powerPort":"For the main relay or its pre-charge. If wrong, the vehicle may not turn on, lose power while driving, or damage the relay.","risk.regeneration":"This charges the battery. If it is too much, the battery's protection can cut it off, and the controller can burn out.","risk.reversePort":"The vehicle may drive backward by itself while this is on, without the throttle. The brake holds it back. In some versions, this may not end when it is off again, only when the vehicle is turned off. Only try it with the driven wheels off the ground.","risk.reverseSpeed":"A manual says not to use more than 30 % in reverse, because of accidents.","risk.safetyPort":"For a brake, the side stand or the emergency stop. If wrong, the motor may keep running when it has to stop, or the brake may come on while driving.","risk.secureBoot":"The vehicle may be ready to drive as soon as it is on, without the safety switch. The motor may turn unexpectedly.","risk.selfLearning":"The motor may turn by itself at the next start, to learn its angle and pole pairs. Mount it firmly, or put the vehicle on a stand, driven wheels off the ground. Then give the port its old function back. Only some versions do this.","risk.startPhaseCurrent":"A manual says that the starting phase current must not be higher than the phase current limit. The controller may overheat and burn out.","risk.temperature":"The motor or the controller gets hotter before it is protected, and can be damaged.","risk.temperaturePort":"This port has the motor temperature sensor. Without the right function, the controller may not notice a motor that is too hot. The manuals say not to change it.","risk.throttleEnd":"Full power starts at this voltage. If it is lower, opening the throttle a little may already give full power.","risk.throttlePort":"In some versions, this takes the throttle from the CAN bus. The motor may turn without using the throttle, or not follow it.","risk.throttleProtect":"The controller may not notice a broken wire of the throttle. The motor could run without using the throttle.","risk.throttleStart":"If this is below the voltage of the closed throttle, the motor can start by itself as soon as the vehicle is on.","risk.undervoltage":"The battery can be drained too far. If its protection turns it off under load, the controller can burn out.","risk.weakFlux":"With a wrong number, the motor may shake, lose power or get too hot at high speed. One manual says not to change it. Use small steps, and look at the motor axis values.","risk.brand":"15 is no brand. A write then stores none of the settings, only the model and hidden upper limits, and the controller seems to be read-only.","risk.currentTimeOff":'In one firmware version, the sport mode current limit then applies all the time, in every gear, instead of falling to "Charging current limit".',"risk.hillDescent":"A manual says that this is not suitable for hub motors, because the motor shaft can become loose.","risk.hillHold":"It stops holding when the controller gets too hot, and the vehicle can roll away.","risk.phaseTime":"Too much current for too long overheats and burns out the controller. 0 turns this protection off.","risk.rateOfDecline":"The motor may keep pulling longer than you expect after you close the throttle.","risk.speedLimitsOff":"The limits for gears, speed limiter, reverse and walk assist only work while this is on. The vehicle may go much faster than expected, also in reverse.","risk.startingTorque":"With more than 0, the vehicle might drive away by itself when it is turned on.","safety.highVoltage":"Danger, high voltage: 48 to 96 V, more with a full battery. A shock or a short circuit can kill, also when the vehicle is off.","safety.wiring":"High voltage, also when the vehicle is off.","notice.bridge.busFailed":"There were too many errors on the CAN bus, so the adapter stopped sending. Check the plugs and wires, then disconnect and connect again.","notice.bridge.otherAdapter":"Another adapter talks to the controller too. Disconnect it, or unplug it.","notice.bridge.pair":'If your device asks to pair, accept that. Is this adapter new for this device, or did it forget this device? Then remove "Revvia CAN Bridge" in the Bluetooth settings of this device if it is there. Hold the large button of the adapter for 3 seconds until it blinks in cyan (blue-green), release it, and connect again within 60 seconds.',"notice.bridge.vehicle":"The adapter hears nothing on the CAN bus. Turn the vehicle on, and check the plugs.","notice.cancelled":"No adapter was chosen. If it was not in the list, check its plug and power.","notice.closing":"Closing the last connection first.","notice.connecting":"Connecting. If the browser shows a list, choose your adapter.","notice.file":"Viewing the file {name}, not the controller.","notice.fileUnknown":"Viewing the file {name}. The controller may have other settings.","notice.fileSame":"Viewing the file {name}. The controller has the same settings.","notice.last":"Read at {time}, not live. The controller may be different now.","notice.locked":"This controller is locked. With brand number 15, it stores none of the settings that you write.","notice.channel":"This controller uses CAN channel {channel}, so other devices may not hear it. Leave the vehicle on until it is back on channel A.","notice.noAnswer":"No answer from the controller. Turn the vehicle on, and check the adapter.","notice.noAnswerBluetooth":"The usual Bluetooth adapter has no CAN bus. It only works on the serial connector of the controller.","notice.write.running":"Writing settings to the controller. Leave the vehicle on.","notice.write.problem":"A write did not end well.","notice.write.compare":"The new settings were not compared after a restart yet. Turn the vehicle off and on, connect, and compare.","notice.write.compareOld":"The controller has the settings from before the last write. Turn the vehicle off and on, connect, and compare.","notice.write.memory":"Only a restart shows what the last write stored. Turn the vehicle off and on, connect, and compare.","notice.write.otherData":"After the last write, some data without a known meaning is different. That may be normal.","notice.write.unreadable":"Some stored data about a write can not be read. It may be about an unsolved problem.","notice.silent":"If the controller never answers, you can also write without reading first.","notice.write.learning":"A port is still set to self-learning. The motor may turn by itself at the next start. Set the port back when it is done.","notice.reconnecting":"The connection dropped. Reconnecting ...","edits.discarded":"Your changes were discarded, because the controller has other settings now. It may be another controller. Discarded: {fields}.","edits.fileDiscarded":"The file was closed or replaced. Discarded changes: {fields}.","edits.kept":"New connection, same settings, so your changes are still here: {fields}. Undo them if this is another controller.","empty.noAnswer":"Nothing to show until the controller answers.","empty.notConnected":"Connect to a controller, or open a settings file.","empty.unsupported":"This browser can not connect to a controller, but you can open a settings file.","empty.waiting":"Waiting for the controller.","time.minutes":"{count} min","time.seconds":"{count} s","file.settings":"Settings","file.open":"Open Settings File","file.saveSettings":"Save Settings File","file.changes":"A saved file has {changes}.","file.read":"Read Again","file.showFile":"Show the Opened File","file.writing":"Backups and writing","file.backups":"Backups and Writing","file.live":"Live data","file.liveHelp":"Since the app was opened. Lost when it is closed.","file.saveLive":"Save Live Data (CSV)","file.clearLive":"Clear Live Data","file.clearLiveQuestion":"Clear graphs, statistics and faults? This can not be undone.","file.liveCleared":"Live data cleared","file.report":"Problem report","file.reportHelp":"For the author, when something does not work. It has your settings, adapters, browser and phone model, also from earlier connections. Everybody who gets it can read that.","file.saveReport":"Save Problem Report","file.eraseReport":"Erase Problem Report","file.eraseReportQuestion":"Erase the problem report? A problem may be hard to repeat. This can not be undone.","file.reportErased":"Problem report erased","file.saved":"Saved {name} to your downloads","file.savedChanges":"Saved {name}, with {changes}. The controller is not changed.","file.without":"Not in the file, because it can not be used: {fields}.","file.unfinished":"Not in the file, because it is not finished: {fields}.","source.none":"There are no settings to save yet.","source.controller":"Shown now: the controller, read at {time}.","source.expired":"Shown now: the controller, read at {time}. It did not always answer since then, and may be different now.","source.file":"Shown now: the file {name}, not the controller.","source.last":"Shown now: the controller, read at {time} before it was disconnected. Not live.","saved.title":"Saved Settings","saved.link":"Saved Settings and Comparing","saved.new":"Save under a name","saved.name":"Name","saved.note":"Note","saved.save":"Save","saved.done":"Saved: {name}","saved.withChanges":"With your {changes}.","saved.without":"Not included, because it can not be used yet: {fields}.","saved.noName":"Enter a name.","saved.nameTaken":"This name is already used.","saved.failed":"This could not be stored. The browser has no space for it or does not allow it.","saved.unreadable":"What is stored here is damaged or from a newer version of Revvia. It is not changed.","saved.gone":"These settings were deleted in another tab.","saved.list":"Saved in this browser","saved.none":"Nothing is saved yet.","saved.help":"Clearing the data of this page deletes them. Save important ones as a file, too.","saved.rename":"Rename","saved.renameLabel":"Rename: {name}","saved.delete":"Delete","saved.deleteQuestion":"Delete these saved settings? This can not be undone.","saved.sameAsController":"Same as the controller","saved.different":"Different from the controller: {count}","saved.same":"The controller has the same settings as: {name}.","saved.differentFrom":'Settings of the controller that differ from "{name}": {count}.',"saved.compare":"Compare","saved.compareLabel":"Compare: {name}","saved.compareHelp":"For this, save settings, open a file or read the controller.","saved.controller":"Controller, read at {time}","saved.file":"File: {name}","saved.backup":"Backup: {name}","saved.count":"Differences: {count}","saved.noDifference":"No differences","saved.ignored":"Not compared, because the controller changes them by itself: bytes {bytes}.","saved.unknownData":"Data without a known meaning","saved.byte":"Byte {number}","problem.unknown":"Something went wrong. Details:","problem.alreadyConnected":"Another connection is still open. Disconnect it first.","problem.blocked":"The browser blocked the adapter. Check the permissions of this page, and reload it.","problem.bluetoothUnavailable":"Bluetooth is not available. Turn it on, and allow it for the browser.","problem.bluetoothUnreachable":"The adapter did not respond. Check its power, move closer, and disconnect it from other devices.","problem.bluetoothLost":"The Bluetooth connection was lost. Move closer, and connect again.","problem.notAnAdapter":"That device is not a serial adapter. Connect again and choose another one.","problem.adapterUnsupported":"This Bluetooth adapter is not supported yet. Please save the problem report on the File tab and send it to the author.","problem.bridgeBusFailed":"There were too many errors on the CAN bus, so nothing was sent. Check the plugs and wires, then disconnect and connect again.","problem.bridgeForSettings":"This adapter is connected for the settings. Disconnect it on the Connection page first, then start the recording again.","problem.bridgeInUse":"Another phone, computer or program uses this adapter, over Bluetooth or USB. Disconnect it there first, then try again.","problem.bridgeIncomplete":"Not all settings reached the controller, so it stored nothing.","problem.bridgeNoUsb":"No answer over USB. This needs a Revvia CAN Bridge with software version 3.1 or later. If it has an older one, install the newest, or connect it over Bluetooth.","problem.bridgeNotRestarted":"The adapter did not restart the controller. Turn the vehicle off and on.","problem.bridgeNotSent":"The adapter did not write anything. Check the settings, and try again.","problem.bridgeReadFirst":"This adapter only writes to a controller after reading its settings.","problem.bridgeRecords":"This adapter is recording at the moment. Stop the recording on the Capture page first, then connect again.","problem.bridgeRefused":"The controller refused the settings and stored nothing.","problem.bridgeSilent":"The adapter hears nothing on the CAN bus. Turn the vehicle on, check the plugs, and connect again.","problem.bridgeSmallPackets":"Bluetooth only sends small packets here, and the settings need larger ones. Disconnect and connect again. If that does not help, use another phone or computer.","problem.bridgeTooOld":"The software on this Revvia CAN Bridge is too old for this. Install the newest one.","problem.bridgeUnreachable":'The adapter did not respond. Check its power, move closer, and disconnect it from other devices. Did it forget this device? Then remove "Revvia CAN Bridge" in the Bluetooth settings of this device, hold the large button of the adapter for 3 seconds until it blinks in cyan, and connect again within 60 seconds.',"problem.bridgeUnsupported":"This adapter can not do this.","problem.cableLost":"The connection to the adapter was lost. Check the USB plug, and connect again.","problem.cableOpen":"The adapter did not open. Close other programs and pages that use it, or plug it in again.","problem.cableUnsupported":"This USB device does not work in this way. Try the other USB method, or another adapter.","problem.sendStuck":"The adapter stopped accepting data. Connect again.","problem.sendFailed":"Sending to the adapter failed. Connect again.","problem.notPaired":'The adapter does not know this device. If "Revvia CAN Bridge" is in the Bluetooth settings of this device, remove it there first. Then hold the large button of the adapter for 3 seconds until it blinks in cyan, start again within 60 seconds, and allow pairing. If the light turned steady green, but this device did not connect, another device was paired: hold the button for 10 seconds to forget all of them, and pair again.',"problem.notListening":"The adapter does not only listen at the moment, so nothing is recorded. If another tab or program uses it, disconnect it there first, then start again. Otherwise disconnect it from the vehicle.","problem.notRecordingAdapter":"That is not a CAN adapter with the Revvia CAN Bridge software. Choose another one.","problem.adapterFormat":"The adapter software does not fit this version of Revvia. Update both.","problem.adapterSettings":"The adapter did not take the settings. While the vehicle is parked, switch the adapter off and on, and start again.","problem.adapterChanged":"Another page or program changed the adapter settings, so the recording ended. Everything until then is stored. Close the other one, and start again.","problem.adapterInUse":"Another tab of Revvia uses the adapter. Stop its recording first.","problem.usbAccess":'The USB adapter did not open. Close other programs and pages that use it, or plug it in again. For Linux, see "How do I get started?".',"problem.usbBusy":'Another program or driver uses the USB adapter, such as gs_usb on Linux. See "How do I get started?".',"problem.usbUnknown":"This is no CAN adapter with candleLight software (gs_usb). If it is a serial port, choose the other kind of USB adapter.","problem.usbNotSilent":"This USB adapter can not only listen, so it is not used. Its software may be too old.","problem.usbBitRate":"This USB adapter does not have this speed. Choose another one.","problem.serialAccess":'The USB adapter did not open. Close other programs and pages that use it, or wait a minute after plugging it in. For Linux, see "How do I get started?".',"problem.serialNotSilent":'Not used, because this USB adapter may not only listen, and may disturb the CAN bus. See "How do I get started?" for other software.',"problem.serialUnknown":"This USB device did not answer like a CAN adapter. Plug it in again, or choose the other kind.","problem.usbSetup":"The USB adapter did not take the settings. Plug it in again and retry.","problem.usbLost":"The USB adapter was lost, so the recording ended. Everything until then is stored. Unplug the adapter from the computer, because it can still be active on the CAN bus. Then start another recording.","problem.usbUnplugged":"The USB adapter was lost before the recording started. Plug it in again and retry.","problem.storageFull":"This device is full. What was stored before is still there. Save your recordings and rides as files, then delete them here.","problem.storageFailed":"The browser could not store or read this, maybe because of a private window or a full device. What was stored before is still there.","problem.recordingDeleted":"This is not on this device any more. Maybe another tab deleted it.","problem.rideFile":"This is no ride file from Revvia, or it was changed or damaged. Nothing was stored.","problem.rideFileSize":"This file is too big for a ride.","problem.rideOpening":"Another tab removed this ride while it was being opened. Nothing was stored. Open the file again.","problem.rideVersion":"This ride file is from another version of Revvia. Update the app.","problem.disconnected":"The connection to the controller ended.","problem.writeOffline":"There is no connection to the controller.","problem.writeNoRead":"The controller did not send its settings. Check the connection and try again.","problem.writeReadsDiffer":"Two reads of the settings were not the same. Check the plugs and try again.","problem.writeChanged":"The controller has other settings than the ones on the screen, or it is another controller. Look at the list again.","problem.writeNoLive":"The controller did not say if the motor stands still. Try again.","problem.writeMixed":"The last write was not confirmed, so the settings can be a mix of old and new ones. Nothing was sent. Restart the controller first.","problem.writeMotor":"The motor is turning. Wait until it stands still, and do not touch the throttle.","problem.writeFault":"The controller reports a new fault: with itself, its memory, or a motor that ran away. Turn the vehicle off and on. If the fault stays, this page asks if you want to write anyway.","problem.writeFactory":"Nothing was sent. These settings can start a factory mode that stores none of them, and you did not confirm that for exactly these values. Start the write again, and read the warning.","problem.writeNoBackup":"The backup could not be stored, maybe because of a private window or a full device.","problem.writeSlept":"This device was asleep or too slow, so it stopped. Keep the screen on.","problem.writeNotRead":"The controller did not send its settings, or not twice the same.","problem.writeOnlyByHand":"Self-learning or the factory mode may be on. So Revvia does not restart this controller by itself.","problem.writeOtherTab":"Another tab of Revvia is writing. Go to that one.","problem.writeTabBusy":"Another tab of Revvia keeps using the connection. Close all other tabs, and try again.","problem.writeAnswers":"The controller answers after all, so nothing was written without a backup. Wait for its settings, and write in the normal way. If they never appear, check the plugs.","problem.writeNoise":"Nothing was written. Something arrived, but no complete answer: a bad connection, or an adapter that repeats what is sent. Check the plugs, or use another adapter.","problem.writeOther":"You said that this is another controller. To compare, connect the one that was written.","problem.writeWhich":"First say if this is the controller that was written before.","problem.writeCompared":"The controller was compared first, and does not have what was written before. Look at that on this page before you write.","problem.writeUnreadable":"Some stored data about writes can not be read, and Revvia does not overwrite it. Put it aside first, with the button on this page.","problem.fileSize":"Too big for a settings file. Choose an .ini file from this or the original software.","problem.fileRead":"The file could not be read. Choose it again.","problem.fileLine":"This is not a settings file. Line {line} is not a number from -128 to 255.","problem.fileCount":"This settings file is not complete. It has {count} numbers instead of {expected}.","problem.fileUnchanged":"Nothing was changed.","problem.readOnly":"This can not be changed.","problem.notANumber":"Enter a number, with a point for decimals.","problem.notAnOption":"Choose one of the options.","problem.notWhole":"Enter a whole number.","problem.tooManyDecimals":"Digits after the point: {decimals} at most.","problem.tooLow":"The lowest value is {limit}.","problem.tooHigh":"The highest value is {limit}.","tab.dashboard":"Dashboard","tab.basic":"Basic","tab.gears":"Gears","tab.motor":"Motor","tab.ports":"Ports","tab.file":"File","tab.dangerous":"Dangerous","dashboard.start":"Start","dashboard.pause":"Pause","dashboard.axes":"Show motor axis values (without a unit)","dashboard.range":"Period of the graphs","dashboard.all":"All","dashboard.period":"Period","dashboard.lastMinutes":"Last {minutes} min","dashboard.since":"Since {time}","dashboard.highest":"Max","dashboard.lowest":"Min","dashboard.average":"Average","dashboard.floating":"5 s average","dashboard.ago":"{time} ago","dashboard.now":"now","dashboard.lastData":"Last data at {time}, not live.","dashboard.gear":"Gear","dashboard.status":"Status","dashboard.legend":"Line: 5-second average, with the lowest to the highest value around it. Red: beyond a limit in the settings, parts or the battery can be damaged. Yellow: close to it, and power may already be reduced. Without colors, no limit is known or near.","dashboard.historyNote":"Kept until the app is closed. To keep more, record a ride on the Ride page, or save it on the File tab.","dashboard.batteryLevelNote":"The battery itself sends this level on the CAN bus. It can be wrong on some vehicles.","chart.danger":"red area","chart.dangerReached":"It reached the red area.","chart.warning":"yellow area","chart.warningReached":"It reached the yellow area.","chart.description":"Graph of {label}: now {last}, lowest {lowest}, highest {highest}. Use the arrow keys to read values.","faults.title":"Faults seen","faults.active":"Active now, first seen at {first}","faults.past":"First seen at {first}, last at {last}","faults.none":"No faults","faults.noneThen":"No faults at that time","faults.clear":"Clear Faults Seen","faults.clearQuestion":"Clear this list? Active faults come back. Nothing changes in the controller.","metric.rpm":"Motor speed","metric.power":"Battery power","metric.current":"Battery current","metric.voltage":"Battery voltage","metric.batteryLevel":"Battery level","metric.controllerTemp":"Controller temperature","metric.motorTemp":"Motor temperature","metric.qCurrent":"Q axis current","metric.dCurrent":"D axis current","metric.qVoltage":"Q axis voltage","metric.dVoltage":"D axis voltage","gear.0":"Low","gear.1":"Mid","gear.2":"High","gear.3":"Sport","status.0":"Idle","status.1":"Init","status.2":"Start","status.3":"Run","status.4":"Stop","status.5":"Brake","status.6":"Wait","status.7":"Fault","flag.reverse":"Reverse","flag.park":"Park","flag.brake":"Brake","flag.lock":"Anti-theft lock","flag.sideStand":"Side stand","flag.regen":"Regen","fault.0":"Brake is on","fault.1":"Overcurrent (hardware)","fault.2":"Undervoltage","fault.3":"Motor Hall sensor error","fault.4":"Overvoltage","fault.5":"Controller error","fault.6":"Motor blocked","fault.7":"Throttle error","fault.8":"Runaway","fault.9":"Writing to memory: normal after a write until a restart","fault.11":"Motor too fast","fault.12":"Motor too hot","fault.13":"Overcurrent (software)","fault.14":"Throttle failure","fault.15":"Current sensor error 1","fault.16":"Current sensor error 2","fault.17":"Brake failure","fault.18":"Main relay closed too early or stuck","fault.19":"Driver failure","fault.20":"MOSFET high side short circuit","fault.21":"Phase wire not connected","fault.22":"Phase wire short circuit","fault.23":"Controller chip failure","fault.24":"Pre-charge failure","fault.27":"Controller too hot","fault.31":"State of charge is 0","fault.unknown":"Unknown fault {bit}","faultHelp.1":"The current was much too high. Stop, turn the vehicle off, and look for damaged or touching motor wires.","faultHelp.2":"Charge the battery. If it is full, turn the vehicle off and look at its plugs.","faultHelp.3":"Turn the vehicle off. Look for water and damage at the plug and the thin wires of the motor's Hall sensors.","faultHelp.4":"This can happen when braking with a full battery. Otherwise check the charger and the overvoltage limit.","faultHelp.5":"The current sensors were not at zero at the start. Turn the vehicle off and on. If it comes back, the controller may need repair.","faultHelp.6":"Check that nothing blocks the motor or what it drives, and that the brakes are not stuck.","faultHelp.7":"Normal after remote control. Otherwise, the throttle voltage is outside of its limits. Release the throttle, and turn the vehicle off and on. If it comes back, turn it off and look at the plug of the throttle.","faultHelp.8":"The motor turned when it should not. Check the throttle and the motor settings.","faultHelp.9":"Normal after a write or self-learning, until a restart. If it stays, maybe something is wrong with the stored settings. Turn the vehicle off and on, and compare the settings.","faultHelp.11":"The motor turned faster than the controller allows. Release the throttle, brake, and let the vehicle stop. If the fault stays, turn the vehicle off and on. If it comes back, ride slower. In some versions, it may also mean that the current of the motor is wrong. If it also comes at low speed, do not ride.","faultHelp.12":"Stop and let the motor cool down. In firmware 94 and 30, this is about the motor. Other versions may mean the controller, so look at both temperatures.","faultHelp.13":"Accelerate more gently. If it comes back, turn the vehicle off and look at the motor wires.","faultHelp.14":"No good signal from the throttle. Turn the vehicle off, and look at the plug and the wires of the throttle.","faultHelp.15":"The controller can not measure the current. Turn the vehicle off and on. If it comes back, the controller may need repair.","faultHelp.16":"The controller can not measure the current. Turn the vehicle off and on. If it comes back, the controller may need repair.","faultHelp.17":"The brake was on while the controller started. Release it, and turn the vehicle off and on. If it comes back, check that the brake switches work and that the brake is not on all the time.","faultHelp.18":"There was voltage behind the main relay before it should close. Turn the vehicle off, and look at the plugs of the relay. It may need to be replaced.","faultHelp.19":"The part of the controller that drives the motor failed, or the motor or its wires. Turn the vehicle off, and look at the thick motor wires. If they look good, have motor and controller checked.","faultHelp.20":"A power transistor in the controller failed, or motor wires touch. Turn the vehicle off and do not move it far. The controller may need repair.","faultHelp.21":"One of the three thick motor wires has no contact. Turn the vehicle off and look at them.","faultHelp.22":"The thick motor wires touch each other or other metal, or the controller failed. Turn the vehicle off and look at the wires.","faultHelp.23":"A defect inside the controller. Turn the vehicle off and on. If it comes back, the controller needs repair.","faultHelp.24":"The controller could not charge its capacitors when turning on. Turn the vehicle off, and look at the plugs of the battery and the main relay.","faultHelp.27":"Stop and let the controller cool down. In firmware 94 and 30, this is about the controller. Other versions may mean the motor, so look at both temperatures. Check that air can reach the controller.","faultHelp.31":"The battery reports that it is empty. Charge it. If it is full, turn the vehicle off and look at its plugs.","faultHelp.unknown":"Revvia does not know this one. Save the problem report on the File tab and send it to the author.","group.battery":"Battery voltage","group.current":"Current","group.throttle":"Throttle voltage","group.start":"Acceleration and starting","group.device":"Controller","group.gearSpeed":"Speed for each gear","group.gearCurrent":"Current for each gear","group.gearSelection":"Changing gears","group.sportMode":"Sport mode","group.speedLimits":"Speed limits and cruise control","group.hills":"Hills","group.walkAssist":"Walk assist","group.motorProfile":"Motor profile","group.motorTuning":"Motor tuning","group.phaseProtection":"Phase current protection","group.temperature":"Temperature protection","group.braking":"Regenerative braking","group.speedometer":"Speedometer","option.on":"On","option.off":"Off","option.voltage.0":"48 V","option.voltage.1":"60 V","option.voltage.2":"72 V","option.voltage.3":"84 V","option.voltage.4":"96 V","option.voltage.5":"108 V","option.voltageLow":"Lower voltage","option.voltageHigh":"Higher voltage","option.model.5":"EM-30S","option.model.10":"EM-50S","option.model.20":"EM-100S","option.model.30":"EM-150S","option.model.40":"EM-200S","option.brand.0":"Common","option.brand.1":"Lvyuan","option.brand.2":"Lima","option.brand.3":"Lvjia","option.brand.4":"Lvjia-1","option.brand.5":"Guangyang","option.gearButton":"Push button","option.gearSwitch":"Three-position switch","option.gear.high":"High","option.gear.mid":"Mid","option.gear.low":"Low","option.motorSurface":"Surface-mount","option.motorV":"V-type","option.forward":"Forward","option.reverse":"Reverse","option.portMode.F":"F","option.portMode.U":"U","option.portMode.D":"D","option.input":"Input","option.output":"Output","option.speedometerHall":"Hall signal","option.speedometerOneLin":"One-wire (One-Lin)","field.voltage":"Rated battery voltage","fieldHelp.voltage":"The nominal voltage. A full battery has more. Do not go above what the controller is made for. The voltage limits below do not follow this.","field.overvoltage":"Overvoltage limit","fieldHelp.overvoltage":"Above this, the motor gets no power. Too low, and the vehicle may not drive with a full battery. Set it for your battery.","field.softUndervoltage":"Soft undervoltage limit","fieldHelp.softUndervoltage":"Below this, power falls gradually, down to none at the undervoltage limit. The manuals say 3 V above that limit.","field.underVoltage":"Undervoltage limit","fieldHelp.underVoltage":"Below this, the motor gets no power. Higher leaves more in the battery. Set it for your battery.","field.undervoltageVariation":"Undervoltage recovery","fieldHelp.undervoltageVariation":"How much the voltage must rise after an undervoltage stop before the vehicle runs again. The manuals say 1 V.","field.voltageCalibration":"Voltage calibration","fieldHelp.voltageCalibration":"Corrects the measured battery voltage. A wrong value can cause false undervoltage or overvoltage faults. No unit.","field.doubleVoltageDetection":"Dual voltage detection","fieldHelp.doubleVoltageDetection":"Also allows a battery one voltage category above or below. A manual says that a port needs the function for this, too. In firmware 94, 30 and 260S, the other voltage then gets wrong values, such as for the speed, so leave this off.","field.doubleVoltageDetectHigh":"Dual voltage default","fieldHelp.doubleVoltageDetectHigh":"Whether the rated voltage is the lower or the higher of the two.","field.busCurrentLimit":"Charging current limit","fieldHelp.busCurrentLimit":'The highest current for charging the battery when the motor brakes. At most what the battery allows. Not every battery can be charged by braking, so ask its maker. In one firmware version, the battery current while driving falls to this after some time, if "Sport mode has a time limit" is on.',"field.phaseCurrentMax":"Phase current limit","fieldHelp.phaseCurrentMax":"The current to the motor, which makes the torque. Higher accelerates more and makes more heat. The highest value depends on the model. No unit.","field.currentCalibration":"Current calibration","fieldHelp.currentCalibration":"Corrects the measured battery current. No unit.","field.throttleLowProtect":"Low fault voltage","fieldHelp.throttleLowProtect":"Lower is a throttle fault, such as a broken wire. Must be below the voltage of the closed throttle.","field.throttleStart":"Start voltage","fieldHelp.throttleStart":"The motor starts above this. Must be above the voltage of the closed throttle. Much higher, and the first part of the throttle does nothing.","field.throttleEnd":"Full throttle voltage","fieldHelp.throttleEnd":"Full power from this voltage on. If your throttle never reaches it, you never get full power.","field.throttleHighProtect":"High fault voltage","fieldHelp.throttleHighProtect":"Higher is a throttle fault, such as a short circuit. Must be above the voltage of the fully open throttle, and below its 5 V supply.","field.startingTorque":"Starting torque","fieldHelp.startingTorque":"Only for motors with a gearbox: closes the gap between the teeth at the start. Usually 0.","field.torqueSmoothingFactor":"Engagement torque","fieldHelp.torqueSmoothingFactor":"Only for motors with a gearbox: engages the gears without a jerk. Higher delays the full torque. 0 is off.","field.rateOfRise":"Acceleration rate","fieldHelp.rateOfRise":"How quickly power follows when you open the throttle. Higher is faster.","field.rateOfDecline":"Deceleration rate","fieldHelp.rateOfDecline":"How quickly power drops when you close the throttle. Higher is faster.","field.softStart":"Soft start","fieldHelp.softStart":"Accelerates gently from a standstill.","field.softStartGrade":"Soft start level","fieldHelp.softStartGrade":"The manual says that higher gives more power when starting.","field.secureBoot":"Safe start","fieldHelp.secureBoot":'The safety switch must be used before the vehicle runs. Without such a switch, it may not run at all. The original calls this "Secure boot".',"field.model":"Model","fieldHelp.model":"As reported by the controller. It may not match the label. The blue USB to CAN adapter shows EM-100S (20) for every controller.","field.brand":"Brand","fieldHelp.brand":"The vehicle manufacturer. The effect of most numbers is unknown.","field.softwareVersion":"Firmware version","fieldHelp.softwareVersion":"Different versions can report the same number. The blue USB to CAN adapter shows 2.32 for every controller.","field.hardwareVersion":"Hardware version","fieldHelp.hardwareVersion":"May not be exact. The blue USB to CAN adapter shows 1.13 for every controller.","field.maxRpmGear1":"Low gear speed","fieldHelp.maxRpmGear1":'The highest motor speed in low gear, in percent of "Hill descent speed". Only works while hill descent control is on.',"field.maxRpmGear2":"Mid gear speed","fieldHelp.maxRpmGear2":'The highest motor speed in mid gear, in percent of "Hill descent speed". Only works while hill descent control is on.',"field.maxRpmGear3":"High gear speed","fieldHelp.maxRpmGear3":'The highest motor speed in high gear, in percent of "Hill descent speed". Only works while hill descent control is on.',"field.gear1AmpMax":"Low gear current","fieldHelp.gear1AmpMax":"In percent of the highest battery current. Lower is less power.","field.gear2AmpMax":"Mid gear current","fieldHelp.gear2AmpMax":"In percent of the highest battery current. Lower is less power.","field.gearChangingSwitch":"Gear control","fieldHelp.gearChangingSwitch":"A button for the next gear, or a switch with a position for each. The function of a port must match.","field.defaultGear":"Gear when turned on","fieldHelp.defaultGear":"Only used when gears change with a push button.","field.sportCurrentLimit":"Sport mode current limit","fieldHelp.sportCurrentLimit":"The highest battery current in all gears. Low and mid gear get a percentage of it. Higher gives more power and heat.","field.fluxWeakening":"Sport mode flux weakening","fieldHelp.fluxWeakening":"Spins the motor faster, with less torque. Older versions only use this in sport mode, newer ones in every gear. The manuals name 3000, 4000 and 5000 as the highest value. What is safe depends on the motor.","field.sportModeTimeLimit":"Sport mode has a time limit","fieldHelp.sportModeTimeLimit":'Allows the high current of sport mode only for the time below, against overheating. The original calls this "Automatic logout".',"field.sportModeDuration":"Sport mode duration","fieldHelp.sportModeDuration":"The longest time in sport mode. In one firmware version, with a high current in any gear.","field.sportModeRecoveryTime":"Sport mode recovery time","fieldHelp.sportModeRecoveryTime":"The wait after that until sport mode works again. In one firmware version, the high current in any gear.","field.speedLimiter":"Speed limiter","fieldHelp.speedLimiter":"Limits the speed to the percentage below. Can also be a function of a port. Votol says that gears can not be changed while it is on.","field.speedLimit":"Limited speed","fieldHelp.speedLimit":"In percent of the highest speed.","field.reverseSpeedMax":"Reverse speed","fieldHelp.reverseSpeedMax":"In percent of the highest speed.","field.cruiseControl":"Cruise control","fieldHelp.cruiseControl":"Keeps the speed without the throttle. Braking or anything else you do ends it. Needs a port with a cruise function.","field.hillDescentControlHDC":"Hill descent control (HDC)","fieldHelp.hillDescentControlHDC":'Limits the motor to the speed below, and brakes above it. The other speed limits only work while this is on. Newer Votol programs call it "Constant speed".',"field.hillDescentControlSpeed":"Hill descent speed","fieldHelp.hillDescentControlSpeed":"The highest motor speed. Hill descent control brakes above it. The limits for gears, speed limiter, reverse and walk assist are percentages of it.","field.hillHoldControlHHC":"Hill hold control (HHC)","fieldHelp.hillHoldControlHHC":"Keeps the vehicle from rolling back when starting on a hill, for a while. Heats the controller. A manual says it is for three-wheelers.","field.movingVehicleBooster":"Walk assist","fieldHelp.movingVehicleBooster":'The motor helps when you push the vehicle. The original calls this "Moving vehicle booster".',"field.movingVehicleBoosterSpeed":"Walk assist speed","fieldHelp.movingVehicleBoosterSpeed":"In percent of the highest motor speed. The manuals say walking speed, at most 3 km/h.","field.movingVehicleBoosterTorque":"Walk assist torque","fieldHelp.movingVehicleBoosterTorque":"How strongly the motor helps. No unit.","field.motorVType":"Motor type","fieldHelp.motorVType":"Where the magnets are in the rotor: on its surface (usual for hub motors), or inside in a V (usual for mid-drive motors).","field.polePairs":"Pole pairs","fieldHelp.polePairs":"Pairs of magnetic poles in the motor. Ask its maker. A wrong number gives a wrong speed.","field.hallShiftAngle":"Hall sensor angle","fieldHelp.hallShiftAngle":"How the position sensors (Hall sensors) are placed in the motor. The manuals say that it is usually -60 for hub motors.","field.exchangeHallYellowBlue":"Swap yellow and blue Hall wires","fieldHelp.exchangeHallYellowBlue":"Like swapping these two thin sensor wires, to match the motor.","field.exchangePhaseBlueGreen":"Swap blue and green phase wires","fieldHelp.exchangePhaseBlueGreen":"Like swapping these two thick motor wires, to match the motor.","field.motorRotationReversed":"Motor direction","fieldHelp.motorRotationReversed":"Which way the motor turns when driving forward. Depends on how it is mounted.","field.motorKP":"Current control KP","fieldHelp.motorKP":"How strongly the controller corrects the motor current. Lower it for a loud motor. One manual says not to change it. In older versions, this is the flux weakening in high gear.","field.fluxWeakeningKI":"Current control KI","fieldHelp.fluxWeakeningKI":'Corrects errors in the motor current that stay. If the motor shakes at high speed, change it by only 50 at a time: two manuals raise it, one lowers it. The original calls it "Flux-Weakening Value".',"field.weakFluxCalibration":"Flux weakening coefficient","fieldHelp.weakFluxCalibration":"Fine-tunes the motor axes when flux weakening makes the motor faster. The manual does that while looking at the motor axis values, and sees no need to change it.","field.fluxCompensation":"Flux weakening compensation","fieldHelp.fluxCompensation":"Divides the motor current for the most torque (MTPA). For hub motors, the manuals say 15, or 10 to 20. Mid-drive motors need more.","field.overModulation":"Overmodulation (KD)","fieldHelp.overModulation":"A little more speed from the same voltage. One manual says 0 to 14 for hub motors and 10 to 20 for mid-drive motors, another one not to change it.","field.damping":"Damping","fieldHelp.damping":"Prevents the motor from turning by itself. Too high, and it stops too quickly and is loud while standing. The manual says 10 to 30. Other versions use this for traction control, with much higher numbers.","field.startPhaseCurrent":"Starting phase current","fieldHelp.startPhaseCurrent":"The phase current limit at the start of accelerating. Higher starts more strongly. In older versions, this is the flux weakening in mid gear.","field.phaseLimitCurrent":"Reduced phase current","fieldHelp.phaseLimitCurrent":"The phase current that is allowed all the time. More is only allowed for the protection time below.","field.phaseLimitTime":"Protection time","fieldHelp.phaseLimitTime":"How long more than the reduced phase current is allowed, to protect the capacitors. No unit.","field.motorHighTemp":"Motor: start reducing power","fieldHelp.motorHighTemp":"Power falls from this temperature on. Needs a port with the right motor temperature sensor.","field.motorOverTemp":"Motor: stop","fieldHelp.motorOverTemp":"The motor gets no power from this temperature on. Set it between the other two. Needs a port with the right motor temperature sensor.","field.motorMaxTemp":"Motor: end of reducing power","fieldHelp.motorMaxTemp":"Where power would reach zero, but the motor already stops at the temperature above. Lower makes power fall faster. Votol says 10 °C (18 °F) more than the one above. Needs a port with the right motor temperature sensor.","field.controllerTempLimit":"Controller: start reducing power","fieldHelp.controllerTempLimit":"Power falls from this temperature on, and stops at about 20 °C (36 °F) more. One firmware version uses 120 °C instead of values below 51 °C or above 199 °C. Some versions do not use this, or use it for something else.","field.regenerativeBrakingEBS":"Regenerative braking (EBS)","fieldHelp.regenerativeBrakingEBS":"How strongly the motor brakes and charges the battery. Too much can make the wheels slip on a wet road. The manuals say 8 to 20 % for two wheels, and 20 to 30 % for three or four. 0 is off, for batteries that can not be charged in this way.","field.lowBrake":"Low brake","fieldHelp.lowBrake":'A brake switch that connects to ground. Other versions call this "Motor noise reduction", and say to raise "Flux weakening coefficient" by 25 with it, or the motor turns too fast at high speed.',"field.speedometerOutputOneLin":"Speedometer signal","fieldHelp.speedometerOutputOneLin":"What the display needs. The function of a port must match.","field.speedometerAdjustment":"Speedometer correction","fieldHelp.speedometerAdjustment":"Corrects the display, not the speed of the vehicle. In one firmware version, 9428 is no correction. Otherwise: real speed divided by shown speed, times 64, rounded, times 256. Some versions do not use this, or use it for something else. Then leave it.","portPart.Fud":"Variant","portPartHelp.Fud":"The original software only calls these F, U and D. With the Hall speedometer output, F is for a number and U for the speed.","portPart.Io":"Direction","portPartHelp.Io":"Whether the controller reads this pin (a switch) or drives it (a light). Must match the function.","portPart.La":"Other active level","portPartHelp.La":"Reverses which voltage turns the function on. LA in the original software.","portPart.Program":"Function","portPartHelp.Program":"Must match what is connected, and other settings of the function. A CAN ID here can make the controller unreachable for programs.","portPart.Sw":"Momentary","portPartHelp.Sw":"For a button that springs back, not a switch. SW in the original software.","portPartOriginal.Fud":"Page 5, F/U/D","portPartOriginal.Io":"Page 5, IO","portPartOriginal.La":"Page 5, LA","portPartOriginal.Program":"Page 5, {number}: {name}","portPartOriginal.Sw":"Page 5, SW","ports.activeLevel":"other active level (LA)","ports.input":"Input","ports.momentary":"momentary (SW)","ports.nothing.94":"Does nothing in firmware 94.","ports.nothing.30":"Does nothing in firmware 30.","ports.nothing.both":"Does nothing in firmware 94 and 30.","ports.output":"Output (IO)","ports.unknown":"Unknown function","ports.unknownGroup":"Unknown functions","ports.variant":"variant {mode}","portFunction.0":"Not used","portFunction.1":"Low speed switch","portFunction.2":"Low gear light","portFunction.3":"Mid gear light","portFunction.4":"High gear light","portFunction.5":"High speed switch","portFunction.6":"Gear button","portFunction.7":"Anti-theft","portFunction.8":"Limp home","portFunction.9":"Reverse","portFunction.10":"One-wire display","portFunction.11":"Side stand","portFunction.12":"Hall speedometer output","portFunction.13":"Soft start","portFunction.14":"Cruise control button","portFunction.15":"Brake, active high","portFunction.16":"Park","portFunction.17":"Sport mode","portFunction.19":"Emergency stop (safe start in some versions)","portFunction.23":"Speed limiter","portFunction.24":"Electronic braking on or off","portFunction.25":"Cruise control and limp home","portFunction.26":"Gears and limp home","portFunction.27":"Brake, active low","portFunction.29":"Park and limp home","portFunction.30":"Reverse while pressed","portFunction.31":"Hill descent off","portFunction.32":"Voltage selection","portFunction.33":"Automatic cruise control","portFunction.34":"Drive button","portFunction.35":"Reverse button","portFunction.36":"Electronic brake control","portFunction.37":"KTY83-122 motor temperature sensor","portFunction.38":"Pre-charge","portFunction.39":"Main relay","portFunction.46":"Two gears","portFunction.47":"Four gears","portFunction.49":"Throttle enable","portFunction.50":"Coasting enable","portFunction.51":"KTY84-150 motor temperature sensor","portFunction.52":"MF52-103 (B3380) motor temperature sensor","portFunction.53":"Gear up","portFunction.54":"Gear down","portFunction.55":"Park, may enter or leave by itself","portFunction.56":"Lead-acid or lithium battery","portFunction.58":"Cruise control and reverse","portFunction.60":"Seat switch","portFunction.61":"Fan","portFunction.65":"Traction control off","portFunction.21":"Self-learning, the motor may turn","portFunction.40":"Brake, active high (plus)","portFunction.41":"Brake, active low (plus)","portFunction.42":"Motor direction (+180° in some versions)","portFunction.44":"Motor direction (120, or 120N in some versions)","portFunction.45":"Motor direction (60, or 120P in some versions)","portFunction.57":"Park hold detection","portFunction.63":"Throttle through CAN","portFunction.64":"Park, reverse, cruise control and limp home","portFunction.66":"Park, reverse, gears and limp home","portFunction.67":"Key interlock","portFunction.18":"Braking and throttle options","portFunction.43":"Low speed switch, with high speed switch","portFunction.62":"Magnetic brake (light or throttle in some versions)","portFunction.70":"Reverse with a long press","portFunction.118":"Limited slip for two controllers","portFunction.119":"Gentle throttle","portFunction.120":"CAN ID H","portFunction.121":"CAN ID G","portFunction.122":"CAN ID F","portFunction.123":"CAN ID E","portFunction.124":"CAN ID D","portFunction.125":"CAN ID C","portFunction.126":"CAN ID B","portFunction.127":"CAN ID A","portFunctionHelp.6":'In firmware 94, 260S, EM100GT and FD, holding this button while the vehicle almost stands also turns on reverse, if another port has a function that can reverse, such as "Reverse". This button may not end it. Turning the vehicle off does.',"portFunctionHelp.18":'In firmware 94 and 30, the options of this port change how the vehicle drives, and its pin is not used. "Momentary": the motor brakes when the throttle is released, as strongly as "Regenerative braking (EBS)" says. "Other active level": with the throttle partly open, the power falls as the motor turns faster. With both, the motor may also brake while the throttle is open. If several ports have this function or a CAN ID, only one of them counts.',"portFunctionHelp.30":"In firmware 30 and many other versions, the vehicle drives backward by itself while this is on, without the throttle. In firmware 94, 260S, and some others, the throttle has no effect while this is on, maybe also after that until the vehicle is turned off. The vehicle may also drive by itself there.","portFunctionHelp.43":'In firmware 94 and 30: low speed when only this is on, sport mode when only "High speed switch" on another port is on, and mid speed otherwise.',"portFunctionHelp.52":"In firmware 94 and 30, the controller does not measure the motor temperature with this. It always shows 25 °C, and does not protect the motor from heat. Other versions may use it.","portFunctionHelp.62":"In firmware 94, this brake holds while the vehicle stands and the throttle is released. It always uses the same pin of the controller, not this port. After any fault, the brake comes on even while driving, and stays on until the vehicle is turned off.","portFunctionHelp.70":'In firmware 94 and 260S, holding the button while the vehicle almost stands turns on reverse, and a short press ends it. Another port needs a function that can reverse, such as "Cruise control and limp home".',"portFunctionHelp.118":"In firmware 94, this is for two controllers that are connected with each other through CAN. With only one, it can keep the motor very slow.","portFunctionHelp.119":"In firmware 94, small movements of the throttle act more gently, except in sport mode.","dangerous.intro":"These can make a vehicle move, or make a controller stop working.","dangerous.canId":"CAN ID","dangerous.canIdHelp":'Selected by port PD15 on the Ports tab, with "CAN ID A" to "CAN ID H". Most programs only reach a controller on A. Revvia finds the others with "Try Again".',"dangerous.canIdNone":"No port selects one, so the default (A) is likely.","dangerous.canIdPort":"selected by port {name}","dangerous.restart":"Restart","dangerous.restartHelp":"This cuts the drive for a few seconds. It also clears faults that are over.","dangerous.restartLearning":"⚠ Self-learning may be on. Then the motor may turn by itself at the next start.","dangerous.restartSilent":"The controller does not answer, so Revvia can not see if the motor is turning. A restart cuts the drive.","dangerous.remote":"Remote control","dangerous.firmware":"Firmware"},Lp={"firmware.title":"Firmware","firmware.open":"Open Firmware","firmware.dangerTitle":"This can disable the vehicle","firmware.dangerFile":"Only use a file for exactly this controller. A wrong one can make it unusable.","firmware.dangerFail":"If the upload fails, the vehicle does not run until another one works.","firmware.dangerReady":"Charge the battery, unplug the charger, and park the vehicle.","firmware.needAdapter":"Connect with Revvia CAN Bridge, a USB CAN adapter or the blue USB adapter first.","firmware.silent":"The controller does not answer. Only continue if an upload failed before.","firmware.waiting":"Waiting for an answer from the controller.","firmware.choose":"Choose File","firmware.known":'Version {version} for "{controller}"',"firmware.unknown":"Unknown firmware. The file is not damaged.","firmware.unknownQuestion":"Revvia does not know this file. Are you sure that it is for this controller?","firmware.silentQuestion":"Revvia cannot check what is connected. Is it the blue adapter with black tape, and is the file for this controller?","firmware.silentQuestionDirect":"Revvia cannot check what is connected. Is the file for this controller?","firmware.start":"Upload","firmware.phase.reading":"Reading the settings","firmware.phase.storing":"Sending the file to the adapter","firmware.phase.installing":"The adapter updates the controller. This takes about 15 seconds. Do not unplug or switch off anything.","firmware.phase.sending":"Sending the file to the controller. Do not unplug or switch off anything.","firmware.phase.checking":"Waiting for the controller, for up to a minute. Do not unplug or switch off anything.","firmware.result.cancelled":"Cancelled. The controller was not changed.","firmware.result.notStarted":"Nothing was uploaded to the controller.","firmware.result.same":"The controller answers, and its settings are the same.","firmware.result.different":"The controller answers, but some settings are different. Those from before are in the file that was just saved.","firmware.result.answers":"The controller answers again.","firmware.result.silent":"The controller does not answer.","firmware.result.interrupted":"The upload did not finish. The controller may have no working firmware now.","firmware.confirmed":"The controller confirmed the new firmware.","firmware.signals":"Only the adapter knows how the update ended. Two quick beeps and a green light: it worked. Three beeps and a blinking red light: it failed, so upload the file again.","firmware.retry":"First leave everything as it is until the adapter beeps three times, or for 2 minutes. It may still be working. Then switch the vehicle off, and on again after 30 seconds. Unplug the adapter, plug it in again, and connect. If the controller does not answer, upload the same file again.","firmware.retryDirect":"Connect again if the connection ended. Then upload the same file again. If the controller does not ask for it, leave the adapter connected, switch the vehicle off, and on again after 30 seconds. Then upload the file again. If Revvia can not connect, switch the vehicle off, begin to connect, and switch the vehicle on when Revvia asks for it.","firmware.again":"Back","problem.firmwareFile":"This is not firmware for a controller with CAN bus, or the file is damaged.","problem.firmwareChannel":"The controller uses another CAN channel. Move it to channel A first.","problem.firmwareAdapter":"This adapter can not upload firmware. Use Revvia CAN Bridge, a USB CAN adapter or the blue USB adapter.","problem.firmwareRefused":"The adapter did not take the file. Plug it in again, connect, and try again.","problem.firmwareBusy":"The adapter does not answer. It may still be working, so wait 2 minutes. Then plug it in again, connect, and try again.","problem.firmwareNotSent":"Nothing was sent to the controller. Disconnect other adapters, connect again, and try again.","problem.firmwareNoStart":"The controller does not ask for the file.","problem.firmwareStopped":"The controller did not take the whole file.","problem.firmwareUnsure":"The adapter did not confirm the whole file. Upload it again, unless the adapter gave two quick beeps."},$p={"remote.title":"Remote Control","remote.open":"Open Remote Control","remote.dangerTitle":"The motor will turn","remote.dangerWheel":"Put the vehicle on a stand, driven wheels off the ground.","remote.dangerSwitch":"Keep the switch of the vehicle within reach. It is the only stop that always works.","remote.dangerIgnored":"Park, throttle, brakes and side stand do nothing meanwhile.","remote.confirm":"The vehicle is on a stand, driven wheels off the ground, and I can reach the switch.","remote.level":"Highest throttle","remote.percent":"{percent}%","remote.offline":"Connect to the controller first.","remote.start":"Take Control","remote.stop":"STOP","remote.forward":"Hold for Forward","remote.reverse":"Hold for Reverse","remote.stillTurning":"The motor still turns. Wait until it stands still, and press again.","remote.throttle":"Throttle","remote.phase.reading":"Reading the settings","remote.phase.watching":"Checking that the motor stands still","remote.phase.taking":"Taking control","remote.phase.ready":"Ready. Hold a button to turn the motor.","remote.phase.running":"Running. Let go to release the throttle.","remote.phase.stopping":"Giving the control back","remote.phase.coasting":"Waiting until the motor stands still","remote.mayTurn":"The motor may still turn. Switch the vehicle off.","remote.oldFault":'"Throttle error" is normal after remote control. It goes away when you drive or restart the vehicle.',"remote.gear":"The gear is Mid now. Choose yours again before you drive.","remote.again":"Start Again","remote.ended":"You stopped it. The vehicle has its control back.","remote.reason.answer":"Stopped: the controller did not answer.","remote.reason.battery":"The battery voltage of {voltage} V is outside of the limits of the controller.","remote.reason.calibration":"The voltage or current calibration in the controller is unusual, so remote control is not safe.","remote.reason.current":"Stopped: {current} A is too much for a motor without load. Check that nothing blocks it.","remote.reason.fault":"The controller reports: {faults}","remote.reason.hidden":"Stopped: the app was not on the screen any more.","remote.reason.idle":"Stopped: no button was used for a minute.","remote.reason.left":"Stopped: you left the page.","remote.reason.lost":"The connection failed, or another tab uses it. The controller stops by itself half a second after the last message.","remote.reason.moving":"The motor turns with {rpm} RPM. Wait until it stands still.","remote.reason.brake":"The brake is on. Release it, and start again.","remote.reason.notTaken":"The controller stayed in park and did not accept remote control.","remote.reason.otherButton":"Stopped: both directions were pressed.","remote.reason.paused":"Stopped: the browser paused the app for {ms} ms. Close other apps and try again.","remote.reason.speed":"Stopped: {rpm} RPM is more than expected for this throttle.","remote.reason.throttle":"The throttle voltages in the controller do not fit together. Check them first.","remote.reason.unread":"The settings were read twice, and were not the same. Try again.","throttle.title":"Throttle Calibration","throttle.open":"Compare with the Real Throttle","throttle.how":"How to measure","throttle.measure":"Measure","throttle.safety":"Put the vehicle on a stand, driven wheels off the ground. Without park, the motor turns at full speed when you open the throttle.","throttle.wires":"Only touch the thin wires of the throttle, and never connect two of them. The thick ones carry the dangerous voltage of the battery.","throttle.stepStand":"Switch the vehicle on, and leave it in park if it has that.","throttle.stepProbe":"Multimeter: DC volts, red lead in the socket for V, not A. Black probe on the ground wire, from the back of the plug.","throttle.stepSupply":"Red probe on the supply wire: often near 5 V.","throttle.stepClosed":"Red probe on the signal wire, throttle released. Three readings: after closing it slowly, after letting it snap shut, and while moving its cable.","throttle.stepOpen":"Open the throttle slowly until the end, only for a moment. Three readings.","throttle.closed":"Closed","throttle.opened":"Fully open","throttle.reading":"Reading {number}, in V","throttle.supply":"Supply wire, in V","throttle.needed":"Enter the supply, at least two readings of the closed throttle, and one of the open throttle.","throttle.spread":"Readings of the same position are far apart. The throttle may stick, or a contact may be bad. Fix that before you change settings.","throttle.result":"Compare","throttle.noSettings":"Connect to the controller or open a file to compare.","throttle.now":"Now {value}.","throttle.suggested":"Suggested: {value}","throttle.allFit":"The settings fit your throttle. No change is needed.","throttle.someWrong":"Settings that do not fit your throttle: {count}","throttle.use":"Use the Suggested Values","throttle.verdict.close":"Too close to the setting next to it.","throttle.verdict.creeps":"Too low: the motor can turn by itself.","throttle.verdict.early":"Low: full throttle comes early.","throttle.verdict.faults":"Normal use causes a throttle fault.","throttle.verdict.fits":"Fits.","throttle.verdict.late":"High: the first part of the throttle does nothing.","throttle.verdict.never":"Too high: full throttle is not always reached.","throttle.verdict.tight":"Works, but only just.","throttle.verdict.unnoticed":"A broken wire or a short circuit may not be noticed.","throttle.problem.highOpen":"Open throttle: too close to the supply voltage to notice a short circuit. Measure again, and check the throttle.","throttle.problem.lowClosed":"Closed throttle: too close to 0 V to notice a broken wire. Measure again, and check the throttle.","throttle.problem.number":"Enter numbers such as 1.25.","throttle.problem.range":"Closed and open throttle are too close to each other for safe settings. Measure again, and check the throttle.","throttle.problem.swapped":"The voltage must rise when the throttle opens. Measure again, and do not just swap the numbers. If it really falls, do not use these settings: the motor could start at full power.","throttle.problem.voltage":"These voltages are not possible for a throttle. The supply is 3 to 5.5 V, and the signal is lower."},Dp={"ride.page":"Ride","tab.speedometer":"Speedometer","tab.rides":"Rides","gps.title":"Speed from GPS","gps.explainHtml":R`
        <p>
            Speed, distance and elevation. Your position is only stored when you
            record it, on this device, and never uploaded.
        </p>
    `,"gps.turnOn":"Turn On GPS","gps.turnOff":"Turn Off GPS","gps.signal.checking":"Checking the GPS","gps.signal.denied":"The browser blocks the location. Allow it for this site in the settings of the browser, and check that location is turned on.","gps.signal.good":"GPS signal good","gps.signal.lost":"No GPS signal","gps.signal.off":"GPS is off","gps.signal.unsupported":"This browser has no location for web pages.","gps.signal.waiting":"Waiting for GPS. This works best outside.","gps.signal.weak":"GPS signal weak","gps.accuracy":"position ± {accuracy}","gps.derived":"Calculated from positions: some seconds late and less exact.","gps.retry":"Try Again","gps.unknownSpeed":"Speed unknown","ride.start":"Start Ride","ride.stop":"Stop Ride","ride.stopQuestion":"End this ride? It is still being recorded.","ride.keep":"Keep Recording","ride.stopStore":"Stop and Store","ride.stopping":"Storing the ride","ride.stored":"The ride is stored on this device.","ride.showStored":"Show This Ride","ride.time":"Time","ride.distance":"Distance","ride.energy":"Energy used","ride.nothing":"Nothing to record yet. Connect the controller, or turn on GPS on the Speedometer tab.","ride.nothing.denied":"Nothing to record yet. Connect the controller, or allow the location for this site.","ride.nothing.unsupported":"Nothing to record yet. Connect the controller.","ride.nothing.lost":"Nothing is recorded yet: no GPS signal, and no controller.","ride.nothing.waiting":"Nothing is recorded yet: no GPS signal, and no controller.","ride.lost":"Nothing is recorded now. The ride continues when the controller or the GPS is back.","ride.lost.controller":"The controller is not connected any more. Only GPS is recorded until you connect it again.","ride.noSignal":"No GPS signal, so only the controller is recorded, without speed, distance and elevation.","ride.onlyGps":"Without the controller, only GPS is recorded, with your positions. They stay on this device.","ride.withGps":"A ride also has your positions. They stay on this device.","ride.onlyController":"For speed, distance and elevation, turn on GPS in the Speedometer tab.","ride.keepOpen":"Keep Revvia open and in front.","ride.empty":"There was nothing to record, so no ride was stored.","ride.bar":"Recording a ride","ride.bar.cutOff":"The last ride was cut off.","ride.bar.problem":"There was a problem with a ride.","ride.cutOffNews":"The last ride was cut off, because the page was closed or loaded again. Everything until then is stored.","ride.list":"Rides on this device","ride.none":"There are no rides yet.","ride.title":"{date}, {time}","ride.noGps":"no GPS","ride.distanceUnknown":"distance unknown","ride.noController":"no controller","ride.energyUnknown":"energy unknown","ride.imported":"from a file","ride.cutOff":"the end is missing","ride.inOtherTab":"Being recorded or opened in another tab","ride.open":"Show","ride.openNamed":"Show the ride of {title}","ride.openFile":"Open Ride File","ride.opening":"Opening the file. A long ride can take a moment.","ride.space":"Rides use about {used}. There is room for about {left} more.","ride.spaceUnknown":"Rides use about {used}.","ride.delete":"Delete Ride","ride.deleteQuestion":"Delete this ride from this device? This can not be undone. Files that you saved stay.","ride.notExported":"It is not in a file, or it was changed since then","ride.back":"All Rides","ride.loading":"Loading the ride","ride.note":"Note","ride.notePlaceholder":"What was special?","ride.warning.cutOff":"The end is missing, because the page was closed or nothing more could be stored.","ride.warning.hiddenOnce":"There is a gap, because Revvia was in the background once.","ride.warning.hidden":"There are gaps, because Revvia was in the background {count} times.","ride.warning.clock":"The clock of this device was changed, or it slept. Times and the duration can be wrong.","ride.warning.distance":"The distance only counts {known} of {all}. The rest had no good GPS signal.","ride.warning.noDistance":"The distance is not known. The GPS gave too few positions, or not exact enough or without a speed.","ride.warning.calculated":"This device did not give all speeds, so they were calculated from positions. That is too inexact for the highest speed.","ride.warning.energy":"The energy only counts {known} of {all}. The rest had no data from the controller.","ride.warning.noEnergy":"The energy is not known, because the controller gave values too rarely.","ride.warning.settings":"The settings or the controller changed during this ride.","ride.warning.noHills":"This file was saved without hills, so there is no elevation. Whoever saved it can include them.","ride.group.ride":"Ride","ride.group.energy":"Battery energy","ride.group.heat":"Heat","ride.group.rpm":"Motor speed and GPS speed","ride.group.hills":"Hills (estimate)","ride.number.duration":"Duration","ride.number.distance":"Distance","ride.number.averageSpeed":"Average speed","ride.number.highestSpeed":"Highest speed","ride.number.positive":"Used (positive current)","ride.number.positivePer":"Used for each {distance}","ride.number.negative":"Recovered (negative current)","ride.number.negativePer":"Recovered for each {distance}","ride.number.controllerTempHighest":"Controller, highest","ride.number.controllerTempLimit":"Controller, limit","ride.number.controllerTempNear":"Controller, time within {margin} of the limit","ride.number.controllerTempOver":"Controller, time at the limit or above","ride.number.motorTempHighest":"Motor, highest","ride.number.motorTempLimit":"Motor, first limit","ride.number.motorTempNear":"Motor, time within {margin} of the limit","ride.number.motorTempOver":"Motor, time at the limit or above","ride.number.rpmPerKmh":"RPM for each km/h","ride.number.rpmPerMph":"RPM for each mph","ride.number.rpmSpread":"Usual range, for each {speed}","ride.number.speedAt":"Speed at 1000 RPM","ride.number.climb":"Up","ride.number.descent":"Down","ride.number.lift":"Energy for going up","ride.number.drop":"Energy set free going down","ride.range":"{low} to {high} {unit}","ride.tooRough":"Too rough to tell","ride.help.energy":"Battery voltage times battery current, added up. Negative current charges the battery. Values for each {distance} need at least 500 m (0.3 mi) with GPS and controller.","ride.help.heat":"Limits: where the controller starts to reduce power. None here means that the settings were not read.","ride.help.rpm":"From parts with a steady speed of at least 20 km/h (12 mph) and good GPS. To check the display, divide the motor speed (RPM) by the speed on it at the same moment. If that is lower than the number here, the display shows too much.","ride.help.rpmMissing":"Not enough data: needs the controller, good GPS, and at least 5 parts of 5 seconds at a steady 20 km/h (12 mph) or more.","ride.help.hills":"Elevation from a phone is often wrong by 10 m (33 ft). The first number only has hills of at least {threshold}, the second one every small change, errors too. The real value is most likely between them. Very short hills, and those in the first 2 minutes or after a lost signal, can be missing. The energy is only weight times height. The battery gives more, because of losses. Going down also moves the vehicle, so do not subtract this from the energy used.","ride.help.hillsMissing":"Not enough data: needs good GPS with elevations for nearly the whole ride, and at least 500 m (0.3 mi).","ride.weight":"Total weight in {unit}: vehicle, people and load","ride.weightInvalid":"Enter a weight from {min} to {max} {unit}.","ride.charts":"Graphs","ride.axis":"Graphs by","ride.axis.time":"Time","ride.axis.distance":"Distance","ride.chartHelp":"Point at a graph to see the same moment in all of them. The elevation is counted from the start.","metric.gpsSpeed":"GPS speed","metric.elevation":"Elevation change","ride.file":"Save as a file","ride.includeHills":"Include hills","ride.includePositions":"Include positions","ride.placesHelp":"Speed, distance and above all hills can show where you live, and positions show it directly. The file also has your note, weight, power, settings and all CAN messages. For a backup, include both.","ride.save":"Save Ride File","ride.compare":"Compare","ride.compareFair":"Only compare rides on the same route, in similar weather, and with a controller that was equally warm at the start.","ride.compareMissing":'"-" means not known. The energy for hills needs the weight, which you can enter on the page of each ride.',"ride.compareWith":"Other ride","ride.compareNone":"This needs a second ride.","ride.compareTitle":"Two rides","ride.compareBack":"Back to the Ride","ride.first":"First","ride.second":"Second","ride.value":"Value","ride.settings":"Different settings","ride.settingsSame":"The settings are the same.","ride.settingsUnknown":"The settings of one of these rides were not read, so they can not be compared."},Fp={"unlock.title":"Unlock the Controller","unlock.intro":"This controller is in the factory mode, with brand number 15. Many call this a locked busbar limit. It stores none of the settings that you write, so after a restart the old ones are back.","unlock.what":'Unlocking ends that. The brand becomes "Common", and the other settings are written back as they were read. Revvia writes a few times, and restarts the controller after each time. This takes about a minute.',"unlock.limitRisk":'The controller also gets a new highest value that can be set for "Sport mode current limit" and "Charging current limit". Too much current can damage the battery, the wires and the controller, or start a fire.',"unlock.others":'For "Overvoltage limit", "Phase current limit" and "Sport mode flux weakening", the highest value that can be set becomes the present one.',"unlock.limit":"New highest current (A)","unlock.range":"{min} to {max} A","unlock.start":"Unlock","unlock.question":"Unlock this controller, and allow up to {limit} A?","unlock.keep":"Do not turn off the vehicle, touch the throttle, or close this page.","unlock.step.limits":"Step 1 of 3: new limits","unlock.step.brand":"Step 2 of 3: new brand","unlock.step.brandAgain":"Step 2 of 3: new brand, once more","unlock.step.undervoltage":"Step 3 of 3: ending the factory mode","unlock.step.restore":"Putting the undervoltage limit back","unlock.result.unlocked":"The controller is unlocked and stores settings again. The limits for the current are still as before. You can change them now.","unlock.result.locked":"The controller is still locked. Its settings are the same as before.","unlock.result.notRestarted":"Nothing shows that the controller restarted, so Revvia stopped. Turn the vehicle off and on, and connect again. Then compare on the page for writing.","unlock.result.different":"The controller does not have the settings that it should have. Do not use the vehicle until they are right. The page for writing shows what is different.","unlock.result.failed":"Unlocking stopped early. Turn the vehicle off and on, connect again, and compare on the page for writing. Then you can try again.","unlock.result.notStarted":"Nothing was sent to the controller.","unlock.result.unstored":"The controller is still locked. After the restart, it has other settings than before. Maybe it never stored the ones from before. Do not use the vehicle until the settings are right. Then you can try again.","unlock.undervoltageRisk":"Do not use the vehicle before you compared. The undervoltage limit may be 2.1 V, which hardly protects the battery.","unlock.showWrite":"Open the Page for Writing","unlock.cannot.notLocked":"This controller is not locked. Its brand number is not 15.","unlock.cannot.fault":"The controller reports a fault with itself or its memory, or that the motor turned when it should not. Revvia does not unlock it with that fault.","unlock.cannot.edits":"Undo your changes first.","unlock.cannot.learning":"A port is set to self-learning, so the motor may turn by itself at a restart. Revvia does not unlock a controller like that.","unlock.cannot.restart":"The controller may show settings that it did not store. Turn the vehicle off and on, and connect again. If something was written with Revvia, compare it on the page for writing first. If this message stays, the controller may have a fault. Revvia can not unlock it with that fault.","unlock.cannot.which":"First say on the page for writing if this is the controller that was written to before.","unlock.cannot.unusual":"Unlocking could change a setting: a current or voltage is very high, or the undervoltage limit is 2.1 V.","problem.unlockLimit":"Type a whole number from {min} to {max}.","problem.unlockRefused":"The controller is not as it was before, so Revvia stopped.","problem.unlockFault":"The controller reports a fault with itself or its memory, or that the motor turned when it should not. So Revvia stopped."},li={..._p,...Mp,...Pp,...Lp,...$p,...Dp,...Fp,"about.build":"Built {date} with Node.js {node} ({system})","about.changes":"Changes in this version","about.copied":"Version copied","about.copy":"Copy Version","about.html":R`
        <p>
            Free, open-source app for Votol motor controllers. Works offline
            once loaded. Wrong settings can make a vehicle dangerous or damage
            it.
        </p>
        <p>
            Suggestions and bug reports:
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> or
            <a href="mailto:fidian@rumkin.com">email to the author</a>.
        </p>
    `,"about.notCopied":"The browser does not allow copying","about.title":"About","about.version":"Version {version}","app.pageTitle":"{page} - Revvia","app.subtitle":" - Votol Controller Settings and Live Data","app.title":"Revvia","connect.bluetooth":"Bluetooth Adapter","connect.bluetoothUnsupported":"This browser has no Bluetooth.","connect.cable":"USB Adapter","connect.cableUnsupported":"This browser can not use USB adapters.","connect.choose":"Choose your adapter in the list.","connect.iphone":"An extra app can add Bluetooth to an iPhone or iPad. It could read and change what Revvia sends.","connect.otherCable":"Try the Other USB Method","connect.show":"Show Settings and Live Data","connect.title":"Connection","installPwa.action":"Install","installPwa.message":"Install to Home Screen","language.auto":"Same as the browser ({name})","language.failed":"This language could not be loaded. Check the internet connection and try again.","language.helpHtml":R`
        <p>
            All languages except English are translated by a machine, and not
            checked by a native speaker. If in doubt, compare with the English
            text. Please report mistakes on
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            or <a href="mailto:fidian@rumkin.com">to the author</a>.
        </p>
    `,"language.loading":"Loading the language ...","language.title":"Language","menu.about":"About","menu.capture":"Capture","menu.connect":"Connection","menu.controller":"Controller","menu.ride":"Ride","menu.settings":"App Settings","menu.title":"Menu","settings.afterWriting":"After writing settings","settings.afterWriting.ask":"Let me decide","settings.afterWriting.restart":"Restart and check","settings.afterWritingHelp":"A restart shows if the controller kept the settings. After some writes, you always have to turn the vehicle off and on yourself.","settings.colors":"Colors","settings.colors.dark":"Dark","settings.colors.light":"Light","settings.colors.system":"Automatic","settings.restartProof":"Require proof of a restart","settings.restartProofHelp":"Some controllers never show that they have restarted. When this is off, matching settings are enough, also if the controller may not have stored them.","settings.speed":"Speed and distance","settings.temperature":"Temperature","settings.temperatureHelp":"Settings files always use °C.","settings.title":"App Settings","service.wakeLock.released":"Letting Screen Turn Off","service.wakeLock.obtained":"Keeping Screen On","updatePwa.message":"Update Available!","updatePwa.reload":"Reload Now","updatePwa.skip":"Next Launch","updatePwa.waiting.edits":"The update waits until there are no changed settings left.","updatePwa.waiting.firmware":"The update waits until the firmware is uploaded.","updatePwa.waiting.installing":"The update waits until the firmware is installed.","updatePwa.waiting.recording":"The update waits until the recording has ended.","updatePwa.waiting.writing":"The update waits until the settings are written.","welcome.accept":"I Agree To These Terms","welcome.acceptUnsupported":"I Agree, Continue Without Connecting","welcome.moreHtml":R`
        <p>Revvia is not sponsored nor endorsed by Votol.</p>
    `,"welcome.summary":"Live data and settings of Votol motor controllers. Nothing is written to the controller unless you confirm it. Wrong settings can make a vehicle dangerous or damage it.","welcome.terms":"Terms of use","welcome.termsEnglish":"The terms are only available in English for now.","welcome.termsOriginal":"This is the English text, which applies.","welcome.termsShowEnglish":"Show the English Terms","welcome.termsShowTranslation":"Show the Translation","welcome.termsTranslated":"This is a translation made with machine help. If it differs from the English text, the English text applies.","welcome.termsOfUseHtml":R`
        <p>
            By using this software, the individual or entity ("the user") agrees
            to the following terms:
        </p>
        <ul>
            <li>
                <b>RISK:</b> This software is provided "as is", without
                warranties of any kind. The author and contributors are not
                liable for any damages or losses. Use of the software is at the
                user's own risk.
            </li>
            <li>
                <b>SETTINGS:</b> This software can change the settings of a
                motor controller. Wrong settings or a failed write can make a
                vehicle dangerous, damage it, or make the controller unusable,
                and the user is responsible for checking the settings and
                testing the vehicle safely before using it. The author and
                contributors try to avoid mistakes, but take no responsibility
                for any damage done by this software.
            </li>
            <li>
                <b>FIRMWARE:</b> This software can replace the firmware of a
                motor controller with a file that the user chooses. A wrong file
                or an interrupted upload can make a vehicle dangerous or make
                the controller unusable, and the user is responsible for
                choosing the right file and testing the vehicle safely before
                using it.
            </li>
            <li>
                <b>LEGALITY:</b> This software must only be used for lawful and
                ethical purposes. It may not be used in any jurisdiction where
                such use is unlawful or imposes obligations on the author or
                contributors.
            </li>
            <li>
                <b>SCOPE:</b> If used on behalf of an organization, company, or
                other legal entity, the user affirms that they have the
                authority to bind that entity to these terms, which shall then
                apply to both the individual user and the entity.
            </li>
        </ul>
        <p>
            Please also consider performing an unprompted act of kindness for
            someone else, without expecting anything in return. Together, we can
            make the world a kinder place.
        </p>
    `,"welcome.title":"Welcome to Revvia","welcome.unsupported":"This browser can not connect to a controller. Use Chrome or Edge on a computer, or Chrome on Android. You can still open a settings file here."},Up={dir:"rtl",load:()=>Ct(()=>import("./ar-B3kM-Tot.js"),__vite__mapDeps([0,1])),name:"العربية"},Bp={dir:"ltr",load:()=>Ct(()=>import("./de-C4Zm8R-g.js"),__vite__mapDeps([2,1])),name:"Deutsch"},Vp={dir:"ltr",load:()=>Ct(()=>import("./es-cUTqUqb7.js"),__vite__mapDeps([3,1])),name:"Español"},Hp={dir:"ltr",load:()=>Ct(()=>import("./fr-Bz-0K9vT.js"),__vite__mapDeps([4,1])),name:"Français"},Wp={dir:"ltr",load:()=>Ct(()=>import("./id-DYbj864Q.js"),__vite__mapDeps([5,1])),name:"Bahasa Indonesia"},Gp={dir:"ltr",load:()=>Ct(()=>import("./ja-C10JmJJ-.js"),__vite__mapDeps([6,1])),name:"日本語"},qp={dir:"ltr",load:()=>Ct(()=>import("./pt-Cj1DFAgw.js"),__vite__mapDeps([7,1])),name:"Português"},jp={dir:"ltr",load:()=>Ct(()=>import("./ru-NvhIjjND.js"),__vite__mapDeps([8,1])),name:"Русский"},zp={dir:"ltr",load:()=>Ct(()=>import("./tr-Z8jIplIq.js"),__vite__mapDeps([9,1])),name:"Türkçe"},Kp={dir:"ltr",load:()=>Ct(()=>import("./vi-CBQFTsTO.js"),__vite__mapDeps([10,1])),name:"Tiếng Việt"},Yp={dir:"ltr",load:()=>Ct(()=>import("./zh-BaSuI_qx.js"),__vite__mapDeps([11,1])),name:"简体中文"},$e="en-US",Xp={"en-US":{dir:"ltr",load:async()=>({strings:li}),name:"English"},ar:Up,de:Bp,es:Vp,fr:Hp,id:Wp,ja:Gp,pt:qp,ru:jp,tr:zp,vi:Kp,zh:Yp},ve=Object.fromEntries(Object.entries(Xp).filter(([,t])=>!t.isUnfinished)),ea=".",Cn=new Intl.NumberFormat("en-US"),Xi=!1,as,Ro=t=>{try{return new Intl.Locale(t,{numberingSystem:"latn"}).toString()}catch{return"en-US"}},Co=t=>t.toLowerCase().split("-")[0],Qp=(t,e)=>e.find(i=>Co(i)===Co(t))??t,Jp=(t,e,i)=>{Cn=new Intl.NumberFormat(Ro(t)),ea=Cn.formatToParts(1.5).find(r=>r.type==="decimal")?.value??".",as=Ro(e),Xi=i},Zp=()=>Xi,os=()=>Xi?"←":"→",tf=t=>{let e=t,i="";for(;e!==i;)i=e,e=e.replace(/[\u2066-\u2068][^\u2066-\u2069]*\u2069/g,"");return e!==t&&!new RegExp("\\p{L}","u").test(e)},ae=t=>Xi?`${tf(t)?"⁧":"⁨"}${t}⁩`:t,ls=t=>Xi?`⁦${t}⁩`:t,kt=(t,e)=>ls(e?`${t} ${e}`:t),Pt=(t,e)=>t.toFixed(e).replace(".",ea),ef=(t,e)=>`${+t.toFixed(e)}`.replace(".",ea),Wt=class{constructor(t){this.value=t}toString(){return Cn.format(this.value)}},Pi=t=>new Date(t).toLocaleDateString(as,{dateStyle:"medium"}),be=t=>new Date(t).toLocaleTimeString(as,{hour:"numeric",minute:"2-digit"}),xt=t=>new Date(t).toLocaleTimeString(as),Oo=(t,e,i=ae)=>t.replace(/\{(\w+)\}/g,(r,s)=>i(String(e[s]??""))),mt=class{static enum(t,e,i=1){return this.list(t,[...Object.values(e)],i)}static list(t,e,i=1){return{getItem:()=>{const r=this.gs(t,i,s=>e.includes(s));return e.includes(r)?r:null},reset:()=>this.Re(t),setItem:r=>e.includes(r)?this.Ht(t,r,i):this.Re(t)}}static number(t,e=1){return{getItem:()=>this.gs(t,e,i=>typeof i=="number"),reset:()=>this.Re(t),setItem:i=>this.Ht(t,i,e)}}static string(t,e=1){return{getItem:()=>this.gs(t,e,i=>typeof i=="string"),reset:()=>this.Re(t),setItem:i=>this.Ht(t,i,e)}}static gs(t,e,i){try{const r=JSON.parse(localStorage.getItem(t)??"null");if(r?.[0]===e&&i(r[1]))return r[1]}catch{}return null}static Re(t){try{localStorage.removeItem(t)}catch{}}static Ht(t,e,i){try{localStorage.setItem(t,JSON.stringify([i,e]))}catch{}}},rf=(t,e,i,r)=>{for(const[s,n]of Object.entries(e)){const a=n instanceof Wt?n.value:n;if(typeof a=="number"){const o=`${t}#${s}.${i.select(a)}`;if(r(o))return o}}return t},On=function(t,e){return On=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(i,r){i.__proto__=r}||function(i,r){for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[s]=r[s])},On(t,e)};function gi(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");On(t,e);function i(){this.constructor=t}t.prototype=e===null?Object.create(e):(i.prototype=e.prototype,new i)}function sf(t,e,i,r){function s(n){return n instanceof i?n:new i(function(a){a(n)})}return new(i||(i=Promise))(function(n,a){function o(c){try{h(r.next(c))}catch(d){a(d)}}function l(c){try{h(r.throw(c))}catch(d){a(d)}}function h(c){c.done?n(c.value):s(c.value).then(o,l)}h((r=r.apply(t,e||[])).next())})}function fc(t,e){var i={label:0,sent:function(){if(n[0]&1)throw n[1];return n[1]},trys:[],ops:[]},r,s,n,a=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return a.next=o(0),a.throw=o(1),a.return=o(2),typeof Symbol=="function"&&(a[Symbol.iterator]=function(){return this}),a;function o(h){return function(c){return l([h,c])}}function l(h){if(r)throw new TypeError("Generator is already executing.");for(;a&&(a=0,h[0]&&(i=0)),i;)try{if(r=1,s&&(n=h[0]&2?s.return:h[0]?s.throw||((n=s.return)&&n.call(s),0):s.next)&&!(n=n.call(s,h[1])).done)return n;switch(s=0,n&&(h=[h[0]&2,n.value]),h[0]){case 0:case 1:n=h;break;case 4:return i.label++,{value:h[1],done:!1};case 5:i.label++,s=h[1],h=[0];continue;case 7:h=i.ops.pop(),i.trys.pop();continue;default:if(n=i.trys,!(n=n.length>0&&n[n.length-1])&&(h[0]===6||h[0]===2)){i=0;continue}if(h[0]===3&&(!n||h[1]>n[0]&&h[1]<n[3])){i.label=h[1];break}if(h[0]===6&&i.label<n[1]){i.label=n[1],n=h;break}if(n&&i.label<n[2]){i.label=n[2],i.ops.push(h);break}n[2]&&i.ops.pop(),i.trys.pop();continue}h=e.call(t,i)}catch(c){h=[6,c],s=0}finally{r=n=0}if(h[0]&5)throw h[1];return{value:h[0]?h[1]:void 0,done:!0}}}function hi(t){var e=typeof Symbol=="function"&&Symbol.iterator,i=e&&t[e],r=0;if(i)return i.call(t);if(t&&typeof t.length=="number")return{next:function(){return t&&r>=t.length&&(t=void 0),{value:t&&t[r++],done:!t}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function Li(t,e){var i=typeof Symbol=="function"&&t[Symbol.iterator];if(!i)return t;var r=i.call(t),s,n=[],a;try{for(;(e===void 0||e-- >0)&&!(s=r.next()).done;)n.push(s.value)}catch(o){a={error:o}}finally{try{s&&!s.done&&(i=r.return)&&i.call(r)}finally{if(a)throw a.error}}return n}function $i(t,e,i){if(i||arguments.length===2)for(var r=0,s=e.length,n;r<s;r++)(n||!(r in e))&&(n||(n=Array.prototype.slice.call(e,0,r)),n[r]=e[r]);return t.concat(n||Array.prototype.slice.call(e))}function si(t){return this instanceof si?(this.v=t,this):new si(t)}function nf(t,e,i){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var r=i.apply(t,e||[]),s,n=[];return s=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),o("next"),o("throw"),o("return",a),s[Symbol.asyncIterator]=function(){return this},s;function a(f){return function(g){return Promise.resolve(g).then(f,d)}}function o(f,g){r[f]&&(s[f]=function(w){return new Promise(function(k,b){n.push([f,w,k,b])>1||l(f,w)})},g&&(s[f]=g(s[f])))}function l(f,g){try{h(r[f](g))}catch(w){p(n[0][3],w)}}function h(f){f.value instanceof si?Promise.resolve(f.value.v).then(c,d):p(n[0][2],f)}function c(f){l("next",f)}function d(f){l("throw",f)}function p(f,g){f(g),n.shift(),n.length&&l(n[0][0],n[0][1])}}function af(t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=t[Symbol.asyncIterator],i;return e?e.call(t):(t=typeof hi=="function"?hi(t):t[Symbol.iterator](),i={},r("next"),r("throw"),r("return"),i[Symbol.asyncIterator]=function(){return this},i);function r(n){i[n]=t[n]&&function(a){return new Promise(function(o,l){a=t[n](a),s(o,l,a.done,a.value)})}}function s(n,a,o,l){Promise.resolve(l).then(function(h){n({value:h,done:o})},a)}}function Q(t){return typeof t=="function"}function ia(t){var e=function(r){Error.call(r),r.stack=new Error().stack},i=t(e);return i.prototype=Object.create(Error.prototype),i.prototype.constructor=i,i}var Vs=ia(function(t){return function(i){t(this),this.message=i?i.length+` errors occurred during unsubscription:
`+i.map(function(r,s){return s+1+") "+r.toString()}).join(`
  `):"",this.name="UnsubscriptionError",this.errors=i}});function In(t,e){if(t){var i=t.indexOf(e);0<=i&&t.splice(i,1)}}var ye=(function(){function t(e){this.initialTeardown=e,this.closed=!1,this.Ce=null,this.Oi=null}return t.prototype.unsubscribe=function(){var e,i,r,s,n;if(!this.closed){this.closed=!0;var a=this.Ce;if(a)if(this.Ce=null,Array.isArray(a))try{for(var o=hi(a),l=o.next();!l.done;l=o.next())l.value.remove(this)}catch(g){e={error:g}}finally{try{l&&!l.done&&(i=o.return)&&i.call(o)}finally{if(e)throw e.error}}else a.remove(this);var h=this.initialTeardown;if(Q(h))try{h()}catch(g){n=g instanceof Vs?g.errors:[g]}var c=this.Oi;if(c){this.Oi=null;try{for(var d=hi(c),p=d.next();!p.done;p=d.next()){var f=p.value;try{Io(f)}catch(g){n=n??[],g instanceof Vs?n=$i($i([],Li(n)),Li(g.errors)):n.push(g)}}}catch(g){r={error:g}}finally{try{p&&!p.done&&(s=d.return)&&s.call(d)}finally{if(r)throw r.error}}}if(n)throw new Vs(n)}},t.prototype.add=function(e){var i;if(e&&e!==this)if(this.closed)Io(e);else{if(e instanceof t){if(e.closed||e.Il(this))return;e.Nl(this)}(this.Oi=(i=this.Oi)!==null&&i!==void 0?i:[]).push(e)}},t.prototype.Il=function(e){var i=this.Ce;return i===e||Array.isArray(i)&&i.includes(e)},t.prototype.Nl=function(e){var i=this.Ce;this.Ce=Array.isArray(i)?(i.push(e),i):i?[i,e]:e},t.prototype._l=function(e){var i=this.Ce;i===e?this.Ce=null:Array.isArray(i)&&In(i,e)},t.prototype.remove=function(e){var i=this.Oi;i&&In(i,e),e instanceof t&&e._l(this)},t.EMPTY=(function(){var e=new t;return e.closed=!0,e})(),t})(),mc=ye.EMPTY;function gc(t){return t instanceof ye||t&&"closed"in t&&Q(t.remove)&&Q(t.add)&&Q(t.unsubscribe)}function Io(t){Q(t)?t():t.unsubscribe()}var Ge={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1},Ur={setTimeout:function(t,e){for(var i=[],r=2;r<arguments.length;r++)i[r-2]=arguments[r];var s=Ur.delegate;return s?.setTimeout?s.setTimeout.apply(s,$i([t,e],Li(i))):setTimeout.apply(void 0,$i([t,e],Li(i)))},clearTimeout:function(t){var e=Ur.delegate;return(e?.clearTimeout||clearTimeout)(t)},delegate:void 0};function wc(t){Ur.setTimeout(function(){var e=Ge.onUnhandledError;if(e)e(t);else throw t})}function Nn(){}var of=(function(){return ra("C",void 0,void 0)})();function lf(t){return ra("E",void 0,t)}function hf(t){return ra("N",t,void 0)}function ra(t,e,i){return{kind:t,value:e,error:i}}var De=null;function Cr(t){if(Ge.useDeprecatedSynchronousErrorHandling){var e=!De;if(e&&(De={errorThrown:!1,error:null}),t(),e){var i=De,r=i.errorThrown,s=i.error;if(De=null,r)throw s}}else t()}function cf(t){Ge.useDeprecatedSynchronousErrorHandling&&De&&(De.errorThrown=!0,De.error=t)}var sa=(function(t){gi(e,t);function e(i){var r=t.call(this)||this;return r.isStopped=!1,i?(r.destination=i,gc(i)&&i.add(r)):r.destination=ff,r}return e.create=function(i,r,s){return new _n(i,r,s)},e.prototype.next=function(i){this.isStopped?Ws(hf(i),this):this._t(i)},e.prototype.error=function(i){this.isStopped?Ws(lf(i),this):(this.isStopped=!0,this.Oe(i))},e.prototype.complete=function(){this.isStopped?Ws(of,this):(this.isStopped=!0,this.ws())},e.prototype.unsubscribe=function(){this.closed||(this.isStopped=!0,t.prototype.unsubscribe.call(this),this.destination=null)},e.prototype._t=function(i){this.destination.next(i)},e.prototype.Oe=function(i){try{this.destination.error(i)}finally{this.unsubscribe()}},e.prototype.ws=function(){try{this.destination.complete()}finally{this.unsubscribe()}},e})(ye),df=Function.prototype.bind;function Hs(t,e){return df.call(t,e)}var uf=(function(){function t(e){this.partialObserver=e}return t.prototype.next=function(e){var i=this.partialObserver;if(i.next)try{i.next(e)}catch(r){gr(r)}},t.prototype.error=function(e){var i=this.partialObserver;if(i.error)try{i.error(e)}catch(r){gr(r)}else gr(e)},t.prototype.complete=function(){var e=this.partialObserver;if(e.complete)try{e.complete()}catch(i){gr(i)}},t})(),_n=(function(t){gi(e,t);function e(i,r,s){var n=t.call(this)||this,a;if(Q(i)||!i)a={next:i??void 0,error:r??void 0,complete:s??void 0};else{var o;n&&Ge.useDeprecatedNextContext?(o=Object.create(i),o.unsubscribe=function(){return n.unsubscribe()},a={next:i.next&&Hs(i.next,o),error:i.error&&Hs(i.error,o),complete:i.complete&&Hs(i.complete,o)}):a=i}return n.destination=new uf(a),n}return e})(sa);function gr(t){Ge.useDeprecatedSynchronousErrorHandling?cf(t):wc(t)}function pf(t){throw t}function Ws(t,e){var i=Ge.onStoppedNotification;i&&Ur.setTimeout(function(){return i(t,e)})}var ff={closed:!0,next:Nn,error:pf,complete:Nn},na=(function(){return typeof Symbol=="function"&&Symbol.observable||"@@observable"})();function wi(t){return t}function mf(t){return t.length===0?wi:t.length===1?t[0]:function(i){return t.reduce(function(r,s){return s(r)},i)}}var Et=(function(){function t(e){e&&(this.Ie=e)}return t.prototype.lift=function(e){var i=new t;return i.source=this,i.operator=e,i},t.prototype.subscribe=function(e,i,r){var s=this,n=wf(e)?e:new _n(e,i,r);return Cr(function(){var a=s,o=a.operator,l=a.source;n.add(o?o.call(n,l):l?s.Ie(n):s.vs(n))}),n},t.prototype.vs=function(e){try{return this.Ie(e)}catch(i){e.error(i)}},t.prototype.forEach=function(e,i){var r=this;return i=No(i),new i(function(s,n){var a=new _n({next:function(o){try{e(o)}catch(l){n(l),a.unsubscribe()}},error:n,complete:s});r.subscribe(a)})},t.prototype.Ie=function(e){var i;return(i=this.source)===null||i===void 0?void 0:i.subscribe(e)},t.prototype[na]=function(){return this},t.prototype.pipe=function(){for(var e=[],i=0;i<arguments.length;i++)e[i]=arguments[i];return mf(e)(this)},t.prototype.toPromise=function(e){var i=this;return e=No(e),new e(function(r,s){var n;i.subscribe(function(a){return n=a},function(a){return s(a)},function(){return r(n)})})},t.create=function(e){return new t(e)},t})();function No(t){var e;return(e=t??Ge.Promise)!==null&&e!==void 0?e:Promise}function gf(t){return t&&Q(t.next)&&Q(t.error)&&Q(t.complete)}function wf(t){return t&&t instanceof sa||gf(t)&&gc(t)}function vf(t){return Q(t?.lift)}function Kt(t){return function(e){if(vf(e))return e.lift(function(i){try{return t(i,this)}catch(r){this.error(r)}});throw new TypeError("Unable to lift unknown Observable type")}}function Lt(t,e,i,r,s){return new bf(t,e,i,r,s)}var bf=(function(t){gi(e,t);function e(i,r,s,n,a,o){var l=t.call(this,i)||this;return l.onFinalize=a,l.shouldUnsubscribe=o,l._t=r?function(h){try{r(h)}catch(c){i.error(c)}}:t.prototype._t,l.Oe=n?function(h){try{n(h)}catch(c){i.error(c)}finally{this.unsubscribe()}}:t.prototype.Oe,l.ws=s?function(){try{s()}catch(h){i.error(h)}finally{this.unsubscribe()}}:t.prototype.ws,l}return e.prototype.unsubscribe=function(){var i;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){var r=this.closed;t.prototype.unsubscribe.call(this),!r&&((i=this.onFinalize)===null||i===void 0||i.call(this))}},e})(sa),yf=ia(function(t){return function(){t(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"}}),nt=(function(t){gi(e,t);function e(){var i=t.call(this)||this;return i.closed=!1,i.currentObservers=null,i.observers=[],i.isStopped=!1,i.hasError=!1,i.thrownError=null,i}return e.prototype.lift=function(i){var r=new _o(this,this);return r.operator=i,r},e.prototype.Xe=function(){if(this.closed)throw new yf},e.prototype.next=function(i){var r=this;Cr(function(){var s,n;if(r.Xe(),!r.isStopped){r.currentObservers||(r.currentObservers=Array.from(r.observers));try{for(var a=hi(r.currentObservers),o=a.next();!o.done;o=a.next())o.value.next(i)}catch(l){s={error:l}}finally{try{o&&!o.done&&(n=a.return)&&n.call(a)}finally{if(s)throw s.error}}}})},e.prototype.error=function(i){var r=this;Cr(function(){if(r.Xe(),!r.isStopped){r.hasError=r.isStopped=!0,r.thrownError=i;for(var s=r.observers;s.length;)s.shift().error(i)}})},e.prototype.complete=function(){var i=this;Cr(function(){if(i.Xe(),!i.isStopped){i.isStopped=!0;for(var r=i.observers;r.length;)r.shift().complete()}})},e.prototype.unsubscribe=function(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null},Object.defineProperty(e.prototype,"observed",{get:function(){var i;return((i=this.observers)===null||i===void 0?void 0:i.length)>0},enumerable:!1,configurable:!0}),e.prototype.vs=function(i){return this.Xe(),t.prototype.vs.call(this,i)},e.prototype.Ie=function(i){return this.Xe(),this.Ml(i),this.Pl(i)},e.prototype.Pl=function(i){var r=this,s=this,n=s.hasError,a=s.isStopped,o=s.observers;return n||a?mc:(this.currentObservers=null,o.push(i),new ye(function(){r.currentObservers=null,In(o,i)}))},e.prototype.Ml=function(i){var r=this,s=r.hasError,n=r.thrownError,a=r.isStopped;s?i.error(n):a&&i.complete()},e.prototype.asObservable=function(){var i=new Et;return i.source=this,i},e.create=function(i,r){return new _o(i,r)},e})(Et),_o=(function(t){gi(e,t);function e(i,r){var s=t.call(this)||this;return s.destination=i,s.source=r,s}return e.prototype.next=function(i){var r,s;(s=(r=this.destination)===null||r===void 0?void 0:r.next)===null||s===void 0||s.call(r,i)},e.prototype.error=function(i){var r,s;(s=(r=this.destination)===null||r===void 0?void 0:r.error)===null||s===void 0||s.call(r,i)},e.prototype.complete=function(){var i,r;(r=(i=this.destination)===null||i===void 0?void 0:i.complete)===null||r===void 0||r.call(i)},e.prototype.Ie=function(i){var r,s;return(s=(r=this.source)===null||r===void 0?void 0:r.subscribe(i))!==null&&s!==void 0?s:mc},e})(nt),j=(function(t){gi(e,t);function e(i){var r=t.call(this)||this;return r.bs=i,r}return Object.defineProperty(e.prototype,"value",{get:function(){return this.getValue()},enumerable:!1,configurable:!0}),e.prototype.Ie=function(i){var r=t.prototype.Ie.call(this,i);return!r.closed&&i.next(this.bs),r},e.prototype.getValue=function(){var i=this,r=i.hasError,s=i.thrownError,n=i.bs;if(r)throw s;return this.Xe(),n},e.prototype.next=function(i){t.prototype.next.call(this,this.bs=i)},e})(nt),vc=new Et(function(t){return t.complete()});function kf(t){return t&&Q(t.schedule)}function aa(t){return t[t.length-1]}function Tf(t){return Q(aa(t))?t.pop():void 0}function bc(t){return kf(aa(t))?t.pop():void 0}function Sf(t,e){return typeof aa(t)=="number"?t.pop():e}var yc=(function(t){return t&&typeof t.length=="number"&&typeof t!="function"});function kc(t){return Q(t?.then)}function Tc(t){return Q(t[na])}function Sc(t){return Symbol.asyncIterator&&Q(t?.[Symbol.asyncIterator])}function xc(t){return new TypeError("You provided "+(t!==null&&typeof t=="object"?"an invalid object":"'"+t+"'")+" where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")}function xf(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var Ec=xf();function Ac(t){return Q(t?.[Ec])}function Rc(t){return nf(this,arguments,function(){var i,r,s,n;return fc(this,function(a){switch(a.label){case 0:i=t.getReader(),a.label=1;case 1:a.trys.push([1,,9,10]),a.label=2;case 2:return[4,si(i.read())];case 3:return r=a.sent(),s=r.value,n=r.done,n?[4,si(void 0)]:[3,5];case 4:return[2,a.sent()];case 5:return[4,si(s)];case 6:return[4,a.sent()];case 7:return a.sent(),[3,2];case 8:return[3,10];case 9:return i.releaseLock(),[7];case 10:return[2]}})})}function Cc(t){return Q(t?.getReader)}function qe(t){if(t instanceof Et)return t;if(t!=null){if(Tc(t))return Ef(t);if(yc(t))return Af(t);if(kc(t))return Rf(t);if(Sc(t))return Oc(t);if(Ac(t))return Cf(t);if(Cc(t))return Of(t)}throw xc(t)}function Ef(t){return new Et(function(e){var i=t[na]();if(Q(i.subscribe))return i.subscribe(e);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function Af(t){return new Et(function(e){for(var i=0;i<t.length&&!e.closed;i++)e.next(t[i]);e.complete()})}function Rf(t){return new Et(function(e){t.then(function(i){e.closed||(e.next(i),e.complete())},function(i){return e.error(i)}).then(null,wc)})}function Cf(t){return new Et(function(e){var i,r;try{for(var s=hi(t),n=s.next();!n.done;n=s.next()){var a=n.value;if(e.next(a),e.closed)return}}catch(o){i={error:o}}finally{try{n&&!n.done&&(r=s.return)&&r.call(s)}finally{if(i)throw i.error}}e.complete()})}function Oc(t){return new Et(function(e){If(t,e).catch(function(i){return e.error(i)})})}function Of(t){return Oc(Rc(t))}function If(t,e){var i,r,s,n;return sf(this,void 0,void 0,function(){var a,o;return fc(this,function(l){switch(l.label){case 0:l.trys.push([0,5,6,11]),i=af(t),l.label=1;case 1:return[4,i.next()];case 2:if(r=l.sent(),!!r.done)return[3,4];if(a=r.value,e.next(a),e.closed)return[2];l.label=3;case 3:return[3,1];case 4:return[3,11];case 5:return o=l.sent(),s={error:o},[3,11];case 6:return l.trys.push([6,,9,10]),r&&!r.done&&(n=i.return)?[4,n.call(i)]:[3,8];case 7:l.sent(),l.label=8;case 8:return[3,10];case 9:if(s)throw s.error;return[7];case 10:return[7];case 11:return e.complete(),[2]}})})}function re(t,e,i,r,s){r===void 0&&(r=0),s===void 0&&(s=!1);var n=e.schedule(function(){i(),s?t.add(this.schedule(null,r)):this.unsubscribe()},r);if(t.add(n),!s)return n}function Ic(t,e){return e===void 0&&(e=0),Kt(function(i,r){i.subscribe(Lt(r,function(s){return re(r,t,function(){return r.next(s)},e)},function(){return re(r,t,function(){return r.complete()},e)},function(s){return re(r,t,function(){return r.error(s)},e)}))})}function Nc(t,e){return e===void 0&&(e=0),Kt(function(i,r){r.add(t.schedule(function(){return i.subscribe(r)},e))})}function Nf(t,e){return qe(t).pipe(Nc(e),Ic(e))}function _f(t,e){return qe(t).pipe(Nc(e),Ic(e))}function Mf(t,e){return new Et(function(i){var r=0;return e.schedule(function(){r===t.length?i.complete():(i.next(t[r++]),i.closed||this.schedule())})})}function Pf(t,e){return new Et(function(i){var r;return re(i,e,function(){r=t[Ec](),re(i,e,function(){var s,n,a;try{s=r.next(),n=s.value,a=s.done}catch(o){i.error(o);return}a?i.complete():i.next(n)},0,!0)}),function(){return Q(r?.return)&&r.return()}})}function _c(t,e){if(!t)throw new Error("Iterable cannot be null");return new Et(function(i){re(i,e,function(){var r=t[Symbol.asyncIterator]();re(i,e,function(){r.next().then(function(s){s.done?i.complete():i.next(s.value)})},0,!0)})})}function Lf(t,e){return _c(Rc(t),e)}function $f(t,e){if(t!=null){if(Tc(t))return Nf(t,e);if(yc(t))return Mf(t,e);if(kc(t))return _f(t,e);if(Sc(t))return _c(t,e);if(Ac(t))return Pf(t,e);if(Cc(t))return Lf(t,e)}throw xc(t)}function oa(t,e){return e?$f(t,e):qe(t)}var Mc=ia(function(t){return function(){t(this),this.name="EmptyError",this.message="no elements in sequence"}});function jt(t,e){return Kt(function(i,r){var s=0;i.subscribe(Lt(r,function(n){r.next(t.call(e,n,s++))}))})}var Df=Array.isArray;function Ff(t,e){return Df(e)?t.apply(void 0,$i([],Li(e))):t(e)}function Uf(t){return jt(function(e){return Ff(t,e)})}var Bf=Array.isArray,Vf=Object.getPrototypeOf,Hf=Object.prototype,Wf=Object.keys;function Gf(t){if(t.length===1){var e=t[0];if(Bf(e))return{args:e,keys:null};if(qf(e)){var i=Wf(e);return{args:i.map(function(r){return e[r]}),keys:i}}}return{args:t,keys:null}}function qf(t){return t&&typeof t=="object"&&Vf(t)===Hf}function jf(t,e){return t.reduce(function(i,r,s){return i[r]=e[s],i},{})}function pt(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];var i=bc(t),r=Tf(t),s=Gf(t),n=s.args,a=s.keys;if(n.length===0)return oa([],i);var o=new Et(zf(n,i,a?function(l){return jf(a,l)}:wi));return r?o.pipe(Uf(r)):o}function zf(t,e,i){return i===void 0&&(i=wi),function(r){Mo(e,function(){for(var s=t.length,n=new Array(s),a=s,o=s,l=function(c){Mo(e,function(){var d=oa(t[c],e),p=!1;d.subscribe(Lt(r,function(f){n[c]=f,p||(p=!0,o--),o||r.next(i(n.slice()))},function(){--a||r.complete()}))},r)},h=0;h<s;h++)l(h)},r)}}function Mo(t,e,i){t?re(i,t,e):e()}function Kf(t,e,i,r,s,n,a,o){var l=[],h=0,c=0,d=!1,p=function(){d&&!l.length&&!h&&e.complete()},f=function(w){return h<r?g(w):l.push(w)},g=function(w){n&&e.next(w),h++;var k=!1;qe(i(w,c++)).subscribe(Lt(e,function(b){s?.(b),n?f(b):e.next(b)},function(){k=!0},void 0,function(){if(k)try{h--;for(var b=function(){var T=l.shift();a?re(e,a,function(){return g(T)}):g(T)};l.length&&h<r;)b();p()}catch(T){e.error(T)}}))};return t.subscribe(Lt(e,f,function(){d=!0,p()})),function(){o?.()}}function la(t,e,i){return i===void 0&&(i=1/0),Q(e)?la(function(r,s){return jt(function(n,a){return e(r,n,s,a)})(qe(t(r,s)))},i):(typeof e=="number"&&(i=e),Kt(function(r,s){return Kf(r,s,t,i)}))}function Yf(t){return t===void 0&&(t=1/0),la(wi,t)}function Po(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];var i=bc(t),r=Sf(t,1/0),s=t;return s.length?s.length===1?qe(s[0]):Yf(r)(oa(s,i)):vc}function hs(t,e){return Kt(function(i,r){var s=0;i.subscribe(Lt(r,function(n){return t.call(e,n,s++)&&r.next(n)}))})}function Xf(t){return Kt(function(e,i){var r=!1;e.subscribe(Lt(i,function(s){r=!0,i.next(s)},function(){r||i.next(t),i.complete()}))})}function Qf(t){return t<=0?function(){return vc}:Kt(function(e,i){var r=0;e.subscribe(Lt(i,function(s){++r<=t&&(i.next(s),t<=r&&i.complete())}))})}function Pc(t,e){return e===void 0&&(e=wi),t=t??Jf,Kt(function(i,r){var s,n=!0;i.subscribe(Lt(r,function(a){var o=e(a);(n||!t(s,o))&&(n=!1,s=o,r.next(a))}))})}function Jf(t,e){return t===e}function Zf(t){return t===void 0&&(t=tm),Kt(function(e,i){var r=!1;e.subscribe(Lt(i,function(s){r=!0,i.next(s)},function(){return r?i.complete():i.error(t())}))})}function tm(){return new Mc}function Mn(t,e){var i=arguments.length>=2;return function(r){return r.pipe(t?hs(function(s,n){return t(s,n,r)}):wi,Qf(1),i?Xf(e):Zf(function(){return new Mc}))}}function em(t){return Kt(function(e,i){qe(t).subscribe(Lt(i,function(){return i.complete()},Nn)),!i.closed&&e.subscribe(i)})}var Lc=class{constructor(){this.Yn=mt.number("termsAccepted"),this.Xn=new j(this.Yn.getItem()===3)}accept(){this.Yn.setItem(3),this.Xn.next(!0)}accepted(){return this.Xn.asObservable()}};var Lo=t=>(t.match(/<\/?\w+/g)??[]).join().toLowerCase(),im=t=>t?.version===3&&Lo(t.html)===Lo(li["welcome.termsOfUseHtml"])?t.html:null,rm=8e3,$o={strings:li},Gs=()=>mt.list("language",Object.keys(ve)),Do=t=>{let e;const i=new Promise((r,s)=>{e=setTimeout(()=>s(new Error("REV_7101 The language did not load")),rm)});return Promise.race([ve[t].load(),i]).finally(()=>clearTimeout(e))},dt=class{constructor(){this.language=$e,this.Qn=new nt,this.Qe=null,this.Et=0,this.S=$o,this.Tr=[],this.Jn=new Intl.PluralRules($e)}browserLanguage(){return Np(this.Tr,Object.keys(ve))||"en-US"}cancel(){this.Mt()}changed(){return this.Qn.asObservable()}async choose(t){const e=this.Mt(),i=t??this.browserLanguage();let r;try{r=await Do(i),await u(Ee).closed()}catch{return!e()}return e()&&(this.Qe=t,t?Gs().setItem(t):Gs().reset(),this.d(i,r),this.Qn.next()),!0}chosen(){return this.Qe}isLoaded(){return this.language===(this.Qe??this.browserLanguage())}english(t,e={}){return Oo(li[t]||t,e,i=>i)}get(t,e){if(!e)return this.Ne(t);const{strings:i}=this.S,r=rf(t,e,this.Jn,s=>!!i[s]);return Oo(this.Ne(r),e)}async init(t){const e=this.Mt();this.Tr=t,this.Qe=Gs().getItem();const i=this.Qe??this.browserLanguage(),r=await Do(i).catch(()=>null);e()&&this.d(r?i:$e,r??$o)}languageOf(t){return this.S.strings[t]?this.language:$e}terms(){return im(this.S.terms)}Ne(t){return this.S.strings[t]||li[t]||t}Mt(){const t=this.Et+=1;return()=>t===this.Et}d(t,e){const{dir:i}=ve[t],r=Qp(t,this.Tr),s=!this.Qe&&r==="en-US";this.S=e,this.Jn=new Intl.PluralRules(t),this.language=t,Jp(r,s&&this.Tr[0]||r,i==="rtl");const n=document.getElementsByTagName("html")[0];n?.setAttribute("lang",t),n?.setAttribute("dir",i);const a=document.getElementsByTagName("title")[0];a&&(a.textContent=this.get("app.title"))}},$=class{constructor(){this.ys=new nt,this.T=u(dt),this.s=(t,e)=>this.text(t,e)}onDestroy(){this.ys.next(),this.ys.complete()}text(t,e){return this.T.get(t,e)}l(t,e){t.pipe(em(this.ys)).subscribe(e)}},sm=t=>Math.min(Math.max(4,t.length/12),20),je=class{constructor(){this.T=u(dt),this.ue=null}pop(t){const e=document.createElement("div");e.className="toast",e.textContent=t,e.style.animationDelay=`0s, ${sm(t)}s`,this.Ll().append(e),e.addEventListener("animationend",({animationName:i})=>{i==="toastOut"&&(e.remove(),this.ue&&!this.ue.children.length&&(this.ue.remove(),this.ue=null))})}popI18n(t){this.pop(this.T.get(t))}Ll(){return this.ue?this.ue:(document.body.insertAdjacentHTML("beforeend",R`<div class="toast-container" role="status"></div>
                <style>
                    .toast-container {
                        position: fixed;
                        top: calc(var(--header-height) + 0.5rem);
                        left: 0.5rem;
                        right: 0.5rem;
                        display: grid;
                        justify-items: end;
                        gap: 0.5rem;
                        pointer-events: none;
                        z-index: 20;
                    }

                    .toast {
                        font-weight: bold;
                        line-height: 1.3;
                        overflow-wrap: anywhere;
                        padding: 0.5em 1em;
                        background-color: var(--toast-bg-color);
                        border: var(--toast-border);
                        border-radius: var(--radius);
                        animation:
                            toastIn 400ms ease-out,
                            toastOut 400ms ease-in forwards;
                    }

                    @keyframes toastIn {
                        from {
                            transform: translateY(-150%);
                            opacity: 0;
                        }
                    }

                    @keyframes toastOut {
                        to {
                            transform: translateY(-150%);
                            opacity: 0;
                        }
                    }
                </style>`),this.ue=document.querySelector(".toast-container"),this.ue)}},ha=(t,e)=>`${t.slice(0,10)} (${e.slice(0,7)})`;function I(t,e,i,r){var s=arguments.length,n=s<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,i):r,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(t,e,i,r);else for(var o=t.length-1;o>=0;o--)(a=t[o])&&(n=(s<3?a(n):s>3?a(e,i,n):a(e,i))||n);return s>3&&n&&Object.defineProperty(e,i,n),n}var Fo=class extends ${constructor(...e){super(...e),this.build=this.text("about.build",{date:"2027-01-02T15:51:59.680Z",node:"v26.15.1",system:"linux x64"}),this.commit="f649ac84d0db5fdcb5655537d8c4323b70d3735e",this.values={version:ha("2027-01-02T15:51:59.680Z","f649ac84d0db5fdcb5655537d8c4323b70d3735e")},this.rt=u(je)}async copy(){const e=`Revvia ${this.values.version}`,i=await navigator.clipboard.writeText(e).then(()=>!0,()=>!1);this.rt.popI18n(i?"about.copied":"about.notCopied")}};Fo=I([O("app-about",{style:_`
        :host {
            display: block;
            padding: 0.5rem;
        }

        .version {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }

        .commit {
            align-items: center;
            display: inline-flex;
            min-height: 44px;
        }
    `,template:R`
        <page-title id="about.title"></page-title>
        <div class="version">
            <b>{{text('about.version', values)}}</b>
            <button @click="copy()">{{text('about.copy')}}</button>
        </div>
        <i18n-html id="about.html"></i18n-html>
        <a
            class="commit"
            href="https://github.com/Revvia/revvia.github.io/commit/{{commit}}"
            target="_blank"
            >{{text('about.changes')}}</a
        >
        <div>{{build}}</div>
    `})],Fo);var At=(t=document)=>{const e=t?.querySelector("h1");e&&(e.tabIndex=-1,e.focus({preventScroll:!0}))},Ot=(t=document)=>{At(t),t?.querySelector("h1")?.scrollIntoView()},Qi=(t,e)=>{const i=t?.querySelector(e);return i&&(i.tabIndex=-1,i.focus({preventScroll:!0}),i.scrollIntoView()),!!i},me=2147483648,$c=1073741824;var Br=class{constructor(){this.gt=new Uint8Array(256*24),this._e=0}get count(){return this._e/24}add({data:t,dlc:e,id:i,isOwn:r,time:s},n){if(this._e===this.gt.length){const o=new Uint8Array(this.gt.length*2);o.set(this.gt),this.gt=o}const a=new DataView(this.gt.buffer,this._e,24);a.setFloat64(0,s),a.setUint32(8,i),a.setUint16(12,n),a.setUint8(14,r?e|128:e),a.setUint8(15,t.length),this.gt.set(t,this._e+16),this._e+=24}take(){const t=this.gt.slice(0,this._e);return this._e=0,t}},nm=(t,e)=>{const i=t.byteOffset+e*24,r=new DataView(t.buffer,i,24);return{data:new Uint8Array(t.buffer,i+16,r.getUint8(15)),dlc:r.getUint8(14)&-129,id:r.getUint32(8),...r.getUint8(14)&128&&{isOwn:!0},segment:r.getUint16(12),time:r.getFloat64(0)}},Dc="Revvia CAN Bridge",cs="66672b05-00fb-4821-8b46-04de55caecf4",Vr="a7cbf861-3ae6-41d6-9f03-8ccd1135b6b8",Hr="2ec34966-91c5-486c-bf1b-13dad0a9e9ac",Wr="cfb37bcc-2fe4-41b6-89f0-cfcaa285dec1",Fc=195,Uc=1,am=43,Uo=23,Bc=4096,tt={version:()=>Uint8Array.of(1),bitRate:t=>Uint8Array.of(2,t&255,t>>8),start:t=>Uint8Array.of(3,t?1:0),stop:()=>Uint8Array.of(4),onlyListen:()=>Uint8Array.of(6,0),recordAllIds:()=>Uint8Array.of(7)},om=t=>t.length==={1:1,2:3,3:2,4:1,6:2,7:1}[t[0]]&&(t[0]!==6||t[1]===0),lm=t=>{if(!om(t))throw new Error(`REV_6201 Refused to send ${t}`)},Vc=(t,e)=>t.getUint32(e+4,!0)*2**32+t.getUint32(e,!0),Ni=t=>{if(t.byteLength<am||t.getUint8(0)!==Uc)return null;const e=t.getUint8(1),i=t.getUint8(2)===1;return{bitRate:t.getUint16(4,!0),busErrors:t.getUint32(18,!0),detecting:!!(e&8),filtered:!!(e&32),inUse:!!(e&128),lostEarly:t.getUint32(22,!0),maySend:!!(e&2)||t.getUint8(3)!==0||i&&!(e&16),mtuTooSmall:!!(e&4),received:t.getUint32(10,!0),running:i,stored:t.getUint32(10,!0)+t.getUint32(14,!0)-t.getUint32(39,!0),streaming:!!(e&1),time:Vc(t,30)}},Hc=t=>t.byteLength>=9&&t.getUint8(5)===Uc&&t.getUint8(6)===Fc?{features:t.byteLength>=14?t.getUint32(10,!0):null,firmware:[2,3,4].map(e=>t.getUint8(e)).join("."),memory:t.getUint16(7,!0)||Bc}:null,Wc=t=>{const e=t.byteLength;if(e<Uo||t.getUint8(0)!==Fc||t.getUint8(14)>2)return null;const i=t.getUint8(1),r=[];let s=Vc(t,15),n=Uo;for(let a=0;a<i;a+=1){const o=n+3<=e&&!!(t.getUint8(n+2)&128),l=n+(o?7:5);if(l>e)return null;const h=t.getUint8(n+2),c=!!(h&64),d=h&15,p=c?0:Math.min(d,8),f=o?t.getUint32(n+3,!0):t.getUint16(n+3,!0);if(l+p>e||f>(o?536870911:2047))return null;s+=t.getUint16(n,!0);const g={data:new Uint8Array(t.buffer,t.byteOffset+l,p),dlc:d,id:f+(o?me:0)+(c?$c:0),time:s};h&32&&(g.isOwn=!0),r.push(g),n=l+p}return n===e?{filtered:t.getUint8(14)!==0,frames:r,sequence:t.getUint32(2,!0)}:null},hm=class{constructor(){this.Sr=null,this.ks=0,this.reset()}get next(){return this.D.next}get newest(){const{next:t,times:e}=this.D;return t===null?NaN:e[(t+e.length-1)%e.length]}reset(t=Bc){this.Sr=null,this.ks=t,this.wt()}restart(){this.D.next!==null&&(this.Sr=this.D),this.wt()}add(t,e){if(!e.length)return{confirmed:!1,known:0,missing:0,restarted:!1};const i=this.$l(t,e),{next:r}=this.D,s=r===null?0:r-t>>>0,n=s>0&&s<2**31,a=n?s>this.ks||this.Zn(this.D,t,e)===!1:e[0]<this.newest;a&&this.wt();const o=this.D.next===null,l=n&&!a?Math.min(s,e.length):0,h=o||n?0:t-this.D.next>>>0,{length:c}=this.D.times;for(let d=1;d<=Math.min(h,c);d+=1)this.D.times[(t+c-d)%c]=NaN;for(let d=l;d<e.length;d+=1)this.D.times[(t+d)%c]=e[d];return l<e.length&&(this.D.next=t+e.length>>>0),{confirmed:i,known:l,missing:h,restarted:a}}$l(t,e){const i=this.Sr,r=i&&this.Zn(i,t,e);return r&&(this.D=i),r!==null&&(this.Sr=null),r===!1}Zn(t,e,i){const{next:r,times:s}=t;for(let n=0;n<i.length;n+=1){const a=s[(e+n)%s.length];if(!(e+n-r>>>0<2**31)&&!isNaN(a))return a===i[n]}return null}wt(){const t=2**Math.ceil(Math.log2(this.ks));this.D={next:null,times:new Float64Array(t).fill(NaN)}}},m=class extends Error{constructor(t,e,i={}){super(e),this.id=t,this.values=i}},Gc=(t,e)=>t instanceof m?e(`problem.${t.id}`,t.values):_t(t,e),_t=(t,e)=>{const i=t instanceof Error?t.message:String(t);if(!(t instanceof m))return`${e("problem.unknown")} ${i}`;const r=e(`problem.${t.id}`,t.values),s=/^REV_\d+/.exec(i);return s?`${r} (${s[0]})`:r},$t=t=>t?.name,Fe={recording:null,settings:null},qc="revvia-can-bridge ",cm=Math.random(),jc=t=>`${qc}${t} ${cm}`,Gr={},Pn="revvia-can-bridge-changed",zc=Promise.resolve(),dm=t=>{Gr[t]?.();const e=new Promise(i=>Gr[t]=i);globalThis.navigator?.locks?.request(jc(t),()=>e).catch(()=>{})},qr=t=>{try{t?localStorage.setItem(Pn,"1"):localStorage.removeItem(Pn)}catch{}},Kc=async t=>{try{if(localStorage.getItem(Pn)===null)return!0;const{held:e}=await globalThis.navigator?.locks?.query()??{};return!e||e.some(({name:i})=>i?.startsWith(qc)&&i!==jc(t))}catch{return!0}},um=t=>zc=t,Or=()=>zc,pm=t=>!!t&&Fe.recording===t,ca=(t,e)=>{if(t==="settings"&&Fe.recording===e)throw new m("bridgeRecords","REV_6332 This page is recording");if(t==="recording"&&Fe.settings===e)throw new m("bridgeForSettings","REV_6333 Used for the settings");Fe[t]=e,(!e.name||e.name==="Revvia CAN Bridge")&&dm(t)},fm=()=>{if(Fe.settings?.name==="Revvia CAN Bridge")throw new m("installForSettings","REV_7216 Used for the settings")},da=(t,e)=>{Fe[t]===e&&(Fe[t]=null,Gr[t]?.(),delete Gr[t])},Di=["Pd0","Jtck","Swd","Pa11","Pb3","Pd1","Pa12","Pc15","Pa0","Pb9","Pb4","Pa15","Pb2","Pc14","Pb5","Pd15"],ds={0:"empty_func",1:"low_speed_switch",2:"low_speed_indication",3:"mid_speed_indication",4:"high_speed_indication",5:"high_speed_switch",6:"egear_button",7:"stealavoid",8:"lamehome",9:"reverse_set",10:"single_wire_communication",11:"side_sustain",12:"hall_smulat_output",13:"soft_start_select",14:"cruise_button",15:"high_brake",16:"park_input",17:"sport_input",18:"undef_IO_option",19:"emergency_stop",20:"LY_undef_IO_option",21:"LY_e_gear",22:"LY_single_wire_communication",23:"speed_limit",24:"eabs_on_off",25:"cruise_with_lamehome",26:"egear_with_lamehome",27:"low_brake",28:"half_test_single_wire_communication",29:"park_with_lamehome",30:"reverse_pressed_run",31:"hill_down_disable",32:"voltage_select",33:"auto_cruise_enable",34:"DRN_switch_D_button",35:"DRN_switch_R_button",36:"ebrake_ctl_deal",37:"Ext_temp_KTY83_122",38:"pre_charger",39:"main_relay_on_deal",40:"high_brake_plus_deal",41:"low_brake_plus_deal",42:"change_motor_direct",43:"low_speed_switch_button",44:"120_change_motor_direct",45:"60_change_motor_direct",46:"two_egear",47:"four_egear",48:"egear_two_current",49:"footplate_enable",50:"coast_enable",51:"Ext_temperature_KTY84_150",52:"Ext_temperature_MF52_103_B3380",53:"egear_add",54:"egear_sub",55:"park_with_auto_enter",56:"Lead_acid_Lithium_select",57:"park_hold_detect",58:"cruise_with_reverse",59:"remove_speed_limit_with_58",60:"seat_switch_detect",61:"fan_ctrl",62:"e_brake_ctl",63:"footplate_through_CAN",64:"park_R_cruise_lamehome",65:"TCS_off",66:"park_R_egear_lamehome",67:"Key_power_InterLock",70:"long_press_enter_Reverse",71:"LED_ERR_flash",72:"Res_VOL_ctl_output",73:"Pb_Li_switch",74:"Vol_switch",118:"Limited_Slip_Differential",119:"accelerator_moden_select",120:"H_CAN_ID",121:"G_CAN_ID",122:"F_CAN_ID",123:"E_CAN_ID",124:"D_CAN_ID",125:"C_CAN_ID",126:"B_CAN_ID",127:"A_CAN_ID"},mm=[20,22,28,48,59,71,72,73,74],Yc=t=>!ds[t]||mm.includes(t),Xc=t=>t+1,Ir=(t,e)=>Array.from({length:e-t+1},(i,r)=>t+r),gm=[2,3,4,13,19,20,22,24,28,31,32,33,36,47,48,50,52,...Ir(56,59),...Ir(64,69),...Ir(71,117)],wm=[42,44,45],vm=[21,23,60,62,63,70,118,119],bm=t=>gm.includes(t)?"both":wm.includes(t)?"94":vm.includes(t)?"30":null;var ym=[6,18,30,43,52,62,70,118,119],km={26:6,...Object.fromEntries(Ir(120,127).map(t=>[t,18]))},Tm=t=>{const e=km[t]??t;return ym.find(i=>i===e)},us={boosterSpeed:{decimals:0,show:t=>String(Math.floor(t/327)),parse:t=>t===100?32767:Math.floor(t*32768/100)},throttle:{decimals:2,show:t=>((Math.floor(t*550/255)+2)/100).toFixed(2),parse:t=>Math.floor(Math.round(t*100)*255/550)}},Sm={model:{byte:0,type:"list",options:{5:"option.model.5",10:"option.model.10",20:"option.model.20",30:"option.model.30",40:"option.model.40"},readOnly:!0},voltage:{byte:1,shift:0,mask:15,type:"list",options:{0:"option.voltage.0",1:"option.voltage.1",2:"option.voltage.2",3:"option.voltage.3",4:"option.voltage.4",5:"option.voltage.5"}},brand:{byte:1,shift:4,mask:15,type:"list",options:{0:"option.brand.0",1:"option.brand.1",2:"option.brand.2",3:"option.brand.3",4:"option.brand.4",5:"option.brand.5"}},overvoltage:{byte:2,word:!0,decimals:1,type:"number",unit:"V"},softUndervoltage:{byte:4,word:!0,decimals:1,type:"number",unit:"V"},undervoltageVariation:{byte:6,decimals:1,type:"number",unit:"V"},busCurrentLimit:{byte:7,word:!0,type:"number",unit:"A"},phaseCurrentMax:{byte:9,word:!0,type:"number"},underVoltage:{byte:11,word:!0,decimals:1,type:"number",unit:"V"},voltageCalibration:{byte:13,word:!0,signed:!0,type:"number"},currentCalibration:{byte:15,word:!0,signed:!0,type:"number"},sportCurrentLimit:{byte:17,word:!0,type:"number",unit:"A"},maxRpmGear1:{byte:19,type:"number",unit:"%",max:100},maxRpmGear2:{byte:20,type:"number",unit:"%",max:100},maxRpmGear3:{byte:21,type:"number",unit:"%",max:100},fluxWeakening:{byte:22,word:!0,type:"number",max:5e3},motorKP:{byte:24,word:!0,type:"number"},startPhaseCurrent:{byte:26,word:!0,type:"number"},speedLimiter:{byte:28,shift:0,mask:1,type:"boolean"},defaultGear:{byte:28,shift:1,mask:7,type:"list",options:{1:"option.gear.high",2:"option.gear.mid",4:"option.gear.low"}},motorVType:{byte:28,shift:4,mask:1,type:"boolean",options:{0:"option.motorSurface",1:"option.motorV"}},gearChangingSwitch:{byte:28,shift:5,mask:1,type:"boolean",options:{0:"option.gearButton",1:"option.gearSwitch"}},lowBrake:{byte:28,shift:6,mask:1,type:"boolean"},softStart:{byte:28,shift:7,mask:1,type:"boolean"},speedLimit:{byte:29,type:"number",unit:"%",max:100},softStartGrade:{byte:30,type:"number",max:16,min:1},sportModeDuration:{byte:31,type:"number",unit:"s"},sportModeRecoveryTime:{byte:32,type:"number",unit:"s"},fluxCompensation:{byte:33,type:"number"},hallShiftAngle:{byte:34,word:!0,type:"number",signed:!0,unit:"°",min:-180,max:180},motorHighTemp:{byte:36,type:"number",unit:"°C"},motorOverTemp:{byte:37,type:"number",unit:"°C"},motorMaxTemp:{byte:38,type:"number",unit:"°C"},controllerTempLimit:{byte:39,word:!0,type:"number",unit:"°C"},damping:{byte:41,word:!0,type:"number"},speedometerAdjustment:{byte:43,word:!0,type:"number"},reverseSpeedMax:{byte:45,type:"number",unit:"%",max:100},hillHoldControlHHC:{byte:46,shift:3,mask:1,type:"boolean"},exchangePhaseBlueGreen:{byte:46,shift:4,mask:1,type:"boolean"},exchangeHallYellowBlue:{byte:46,shift:5,mask:1,type:"boolean"},sportModeTimeLimit:{byte:46,shift:6,mask:1,type:"boolean"},motorRotationReversed:{byte:46,shift:7,mask:1,type:"boolean",options:{0:"option.forward",1:"option.reverse"}},polePairs:{byte:47,type:"number"},regenerativeBrakingEBS:{byte:48,type:"number",unit:"%",max:100},softwareVersion:{byte:49,type:"number",decimals:2,readOnly:!0},hardwareVersion:{byte:50,type:"number",decimals:2,readOnly:!0},movingVehicleBooster:{byte:51,mask:1,type:"boolean"},hillDescentControlHDC:{byte:51,shift:1,mask:1,type:"boolean"},speedometerOutputOneLin:{byte:51,shift:2,mask:1,type:"boolean",options:{0:"option.speedometerHall",1:"option.speedometerOneLin"}},cruiseControl:{byte:51,shift:3,mask:1,type:"boolean"},doubleVoltageDetection:{byte:51,shift:4,mask:1,type:"boolean"},doubleVoltageDetectHigh:{byte:51,shift:5,mask:1,type:"boolean",options:{0:"option.voltageLow",1:"option.voltageHigh"}},secureBoot:{byte:51,shift:6,mask:1,type:"boolean"},movingVehicleBoosterSpeed:{byte:52,word:!0,type:"number",unit:"%",format:"boosterSpeed",max:32767},movingVehicleBoosterTorque:{byte:54,word:!0,type:"number"},hillDescentControlSpeed:{byte:56,word:!0,type:"number",unit:"rpm"},gear1AmpMax:{byte:58,type:"number",unit:"%",max:100},gear2AmpMax:{byte:59,type:"number",unit:"%",max:100},overModulation:{byte:60,type:"number",unit:"%",max:20},fluxWeakeningKI:{byte:61,word:!0,type:"number",min:100,max:1200},phaseLimitCurrent:{byte:63,word:!0,type:"number"},phaseLimitTime:{byte:65,word:!0,type:"number"},weakFluxCalibration:{byte:84,type:"number"},throttleStart:{byte:102,type:"number",unit:"V",format:"throttle"},throttleEnd:{byte:103,type:"number",unit:"V",format:"throttle"},throttleLowProtect:{byte:104,type:"number",unit:"V",format:"throttle"},throttleHighProtect:{byte:105,type:"number",unit:"V",format:"throttle"},rateOfDecline:{byte:106,type:"number",min:10,max:200},rateOfRise:{byte:107,type:"number",min:10,max:255},startingTorque:{byte:108,word:!0,type:"number"},torqueSmoothingFactor:{byte:110,word:!0,type:"number",max:350}},xm={Sw:{offset:0,mask:1,type:"boolean"},Fud:{offset:0,shift:1,mask:3,type:"list",options:{0:"option.portMode.F",1:"option.portMode.U",2:"option.portMode.D"}},La:{offset:0,shift:3,mask:1,type:"boolean"},Program:{offset:1,mask:127,type:"list",options:Object.fromEntries(Object.keys(ds).map(t=>[t,Yc(+t)?"ports.unknown":`portFunction.${t}`]))},Io:{offset:1,shift:7,mask:1,type:"boolean",options:{0:"option.input",1:"option.output"}}},Em=Object.fromEntries(Di.flatMap((t,e)=>Object.entries(xm).map(([i,{offset:r,...s}])=>[`port${t}${i}`,{...s,byte:68+2*e+(e<8?0:1)+r}]))),A={...Sm,...Em},Yt=Object.keys(A),Qc=t=>{const[,e]=/^(port.+?)(?:Fud|Io|La|Program|Sw)$/.exec(t)??[];return e?`${e}Program`:null},Am=t=>Yt.filter(e=>e!==t&&Qc(e)===t);var fe=["hardwareVersion","softwareVersion"],ps=0,fs=[ps,49,50,101],ke=t=>fs.every(e=>e===ps||!t[e]),Jc=[[0,20],[49,232],[50,113],[67,3],[101,32]],ms=t=>Jc.every(([e,i])=>e===67||(e===101?t[e]&-8:t[e])===i),jr=t=>!ke(t)&&!ms(t),ua=(t,e,i)=>!fs.includes(i)||![t,e].some(r=>ke(r)||i!==ps&&ms(r)),Rm=(t,e)=>e.map((i,r)=>r!==ps&&fs.includes(r)?t[r]:i),Cm=["1 Mbit/s","500 kbit/s","250 kbit/s","125 kbit/s"],ee=(t,e)=>{if(ke(t))return e("can.unknown");const i=t[101],r="ABCDEFGH"[i&15]??`? (${i&15})`;return e(i&128?"can.automatic":"can.setting",{id:r,raw:i,speed:Cm[i>>4&3]})},Ji="ABCDEFGH",Ln=t=>2*Ji.indexOf(t);var Om=(t,e)=>{const i=[...t];return i[67]=t[84],i[84]=(e??t)[84],i};var yt=(function(t){return t[t.BATTERY=0]="BATTERY",t[t.AXIS_CURRENT=8]="AXIS_CURRENT",t[t.AXIS_VOLTAGE=16]="AXIS_VOLTAGE",t})({}),pa=t=>[...t].map(e=>e.charCodeAt(0)),qs=(t,e)=>t<<24>>16|e,st=t=>Array.from(t,e=>e.toString(16).padStart(2,"0")).join(" "),gs=t=>{const e=new Uint8Array(20);return e.set([2,...pa(t)]),e},fa=()=>gs("LDGET"),Zc=()=>gs("RESET"),Im=()=>gs("RESTT"),Nm=t=>{const e=Ji.indexOf(t);if(t.length!==1||e<0)throw new Error(`REV_4745 No channel: ${t}`);const i=gs(`SH${"OPQRSTUV"[e]}Y`);return i[10]=170,i},ma=(t,e)=>Uint8Array.from([2,...pa("SHOW"),0,0,0,0,0,170,0,0,e,t[84],170,...t.slice(13,17)]),ga=t=>{const e=new Array(119).fill(0);return e[84]=t[14],e.splice(13,4,...t.slice(16,20)),[fa(),...[0,8,16].map(i=>ma(e,i))].some(i=>st(i)===st(t))},td=(t,e)=>Uint8Array.from([2,...pa("P"),e,...t.slice((e-1)*17,e*17)]),_m=t=>t[0]===13&&t[1]===80&&t[2]===78,Mm=t=>t[0]===13&&t[1]===254&&t[2]===239,Pm=t=>t[0]===5&&t[1]===82&&t[2]>=1&&t[2]<=7,Lm=class{constructor(){this.seen=[],this.settings=null,this.Wt=[]}add(t){if(!Pm(t)||this.settings)return!!this.settings;const e=t[2];this.seen.push(e);const i=this.Wt[0]?.[2];if(i&&e===i+(i===1?1:-1)*this.Wt.length)this.Wt.push(t);else{const r=e===1||e===7;this.Wt=r?[t]:[]}return this.Wt.length===7&&(this.settings=[...this.Wt].sort((r,s)=>r[2]-s[2]).flatMap(r=>r.slice(3))),!!this.settings}},Bo=t=>t[0]===13&&t[1]===89&&t[2]===66,Vo=t=>t===0?10:1,Ei=(t,e)=>({kind:e,first:qs(t[3],t[4])/Vo(e),second:qs(t[5],t[6])/Vo(e),faults:(t[8]<<24|t[9]<<16|t[10]<<8|t[11])>>>0,rpm:qs(t[12],t[13]),controllerTemp:t[14]-50,motorTemp:t[15]-50,gear:t[18]&3,flags:t[18]&252,status:t[19]}),Tt=t=>Array.isArray(t)&&t.length===119&&t.every(e=>Number.isInteger(e)&&e>=0&&e<=255),$m={0:"option.off",1:"option.on"},vi=t=>t.type==="number"&&t.decimals||0,bi=t=>t.mask??(t.word?65535:255),ed=t=>t.type==="number"&&!!t.signed,zr=(t,e)=>(e.word?t[e.byte]<<8|t[e.byte+1]:t[e.byte])>>(e.shift||0)&bi(e),id=(t,e,i)=>{const r=e.shift||0,s=bi(e)<<r,n=[...t];return e.word?(n[e.byte]=i>>8,n[e.byte+1]=i&255):n[e.byte]=t[e.byte]&~s|i<<r,Object.freeze(n)},wa=t=>t.type==="number"?null:t.options??$m,Zi=t=>{const e=bi(t),i=10**vi(t),[r,s]=ed(t)?[-(e+1)/2,(e-1)/2]:[0,e],{max:n,min:a}=t.type==="number"?t:{};return{known:a!==void 0||n!==void 0,max:n??s/i,min:a??r/i}},L=(t,e)=>{const i=zr(t,e),r=bi(e);return(ed(e)&&i>r>>1?i-r-1:i)/10**vi(e)},va=(t,e)=>{if(t.readOnly)throw new m("readOnly","REV_4021 This can not be changed");if(!Number.isFinite(e))throw new m("notANumber",`REV_4022 Not a number: ${e}`);const i=wa(t);if(i){if(i[e]===void 0)throw new m("notAnOption",`REV_4023 Not an option: ${e}`);return}const r=vi(t),s=e*10**r;if(Math.abs(s-Math.round(s))>1e-6)throw new m(r?"tooManyDecimals":"notWhole",`REV_4024 Too many decimals: ${e}`,{decimals:r});const{max:n,min:a}=Zi(t);if(e<a||e>n){const{text:o,unit:l}=zt(t,e<a?a:n);throw new m(e<a?"tooLow":"tooHigh",`REV_4025 Out of range ${a} - ${n}: ${e}`,{limit:`${o} ${l}`.trim()})}},Kr=(t,e,i)=>{if(i===L(t,e))return t;va(e,i);const r=Math.round(i*10**vi(e));return id(t,e,r&bi(e))},Yr=(t,e,i)=>id(e,i,zr(t,i)),zt=(t,e)=>{const i=wa(t);return t.type!=="number"?{option:i?.[e]??null,stored:null,text:String(e),unit:""}:{option:null,stored:t.format?e:null,text:t.format?us[t.format].show(e):e.toFixed(vi(t)),unit:t.unit||""}},Dm=t=>t.type==="number"&&t.format?us[t.format].decimals:vi(t),ws=(t,e)=>{const i=t.replace(/[\u200e\u200f\u2066-\u2069]/g,"").trim(),[,r,s,n]=/^(-?)(\d*)[.,]?(\d*)$/.exec(i)??[];if(!s&&!n)throw new m("notANumber","REV_4026 Not a number");if(n.length>e)throw new m(e?"tooManyDecimals":"notWhole","REV_4028 Too many decimals",{decimals:e});return+`${r}${s}.${n}`},ba=(t,e)=>ws(e,Dm(t)),Fm=(t,e)=>{let i=ba(t,e);return t.type==="number"&&t.format&&(i=us[t.format].parse(i)),va(t,i),i},Um=(t,e,i,r=t)=>{const s=ba(e,i),n=a=>s===Number(zt(e,L(a,e)).text);return n(t)?t:n(r)?Yr(r,t,e):Kr(t,e,Fm(e,i))},rd=(t,e)=>{const i=new Array(e).fill(0);for(const r of t){const s=A[r];s.word?(i[s.byte]=255,i[s.byte+1]=255):i[s.byte]|=bi(s)<<(s.shift||0)}return i},sd=(t,e)=>Yt.filter(i=>zr(t,A[i])!==zr(e,A[i])),et=(t,e)=>sd(t,e).filter(i=>ua(t,e,A[i].byte)),Bm=[...Yt.map(t=>A[t]).filter(t=>t.word).map(t=>t.byte),...Di.map(t=>A[`port${t}Sw`].byte)],nd=t=>{const e=[...t];for(const i of Bm)e[i]=t[i+1],e[i+1]=t[i];return e},Vm=112,Hm=112,Wm=114,Gm=t=>{const e=nd(t).fill(0,Vm);for(const i of fs)e[i]=0;if(e[84]=t[67],e[67]=0,e[13]=t[115],e[14]=t[Wm],e[15]=t[113],e[16]=t[Hm],!Tt(e))throw new Error("REV_6301 Not settings");return Object.freeze(e)},vs=t=>{let e=0;for(const i of t){e^=i<<8;for(let r=0;r<8;r+=1)e=(e&32768?e<<1^4129:e<<1)&65535}return e},qm=t=>{if(!Tt(t))throw new Error("REV_6302 Not settings");return nd(t)},rt=t=>new Promise(e=>setTimeout(e,t)),q=(t,e,i)=>new Promise((r,s)=>{const n=setTimeout(()=>s(i()),e);t.then(r,s).finally(()=>clearTimeout(n))}),Ht=(t,e)=>new Promise((i,r)=>{const s=()=>r(t.reason);t.aborted&&s(),t.addEventListener("abort",s),e.then(i,r).finally(()=>t.removeEventListener("abort",s))}),wr=0,Ho=0,v=()=>{const t=Date.now()+Ho;return t<wr?Ho+=wr-t:wr=t,wr},jm=2,zm=10,Km=32,Ym=34,Xm=512,Wo=t=>t.toString(16).padStart(4,"0"),tr=(t,e)=>t===void 0||e===void 0?"not a USB device":`USB ${Wo(t)}:${Wo(e)}`,Go=(t,e)=>t.configuration?.interfaces.find(i=>i.alternates[0]?.interfaceClass===e),ri=class ad{constructor(e,i){this.device=e,this.q=i,this.readable=null,this.writable=null}static async request(e){const i=new ad(await navigator.usb.requestDevice({filters:[]}),e);return e(`USB device chosen: ${i.describe()}`),i}getInfo(){const{productId:e,vendorId:i}=this.device;return{usbProductId:e,usbVendorId:i}}describe(){const{configuration:e,configurations:i,manufacturerName:r}=this.device,{productId:s,productName:n,vendorId:a}=this.device,o=((e||i?.[0])?.interfaces||[]).map(l=>{const{endpoints:h=[],interfaceClass:c}=l.alternates[0]||{},d=h.map(({direction:p,endpointNumber:f,type:g})=>`${g} ${p} ${f}`);return`interface ${l.interfaceNumber} class ${c} (${d.join(", ")})`});return[tr(a,s),`"${r||""}" "${n||""}"`,...o].join(", ")}async open({baudRate:e}){await this.Ii("Opening the USB device",()=>this.device.open());try{await this.Mt(e)}catch(i){throw await this.device.close().catch(()=>{}),i}}async close(){this.readable=null,this.writable=null,await this.device.close()}async Mt(e){const i=this.device;i.configuration||await this.Ii("Selecting configuration 1",()=>i.selectConfiguration(1));const r=Go(i,jm),s=Go(i,zm),n=s?.alternates[0].endpoints||[],a=n.find(h=>h.direction==="in"),o=n.find(h=>h.direction==="out");if(!r||!s||!a||!o)throw new m("cableUnsupported",`REV_3318 This USB adapter is not supported: ${this.describe()}`);for(const{interfaceNumber:h}of[r,s])await this.Ii(`Claiming interface ${h}`,()=>i.claimInterface(h));const l=new DataView(new ArrayBuffer(7));l.setUint32(0,e,!0),l.setUint8(6,8),await this.Ii(`Setting the speed to ${e}`,()=>this.lt(r,Km,0,l.buffer)),await this.Ii("Turning on DTR and RTS",()=>this.lt(r,Ym,3)),this.readable=new ReadableStream({pull:async h=>{try{h.enqueue(await this._(a.endpointNumber))}catch(c){throw this.readable=null,c}}}),this.writable=new WritableStream({write:async h=>{const{status:c}=await i.transferOut(o.endpointNumber,h);if(c!=="ok")throw new Error(`REV_3319 USB write failed: ${c}`)}})}async Ii(e,i){this.q(e);try{await i()}catch(r){throw new m("cableOpen",`REV_3322 ${e} failed: ${r}`)}}async lt(e,i,r,s){const{status:n}=await this.device.controlTransferOut({requestType:"class",recipient:"interface",request:i,value:r,index:e.interfaceNumber},s);if(n!=="ok")throw new Error(`REV_3320 USB setup failed: ${n}`)}async _(e){for(;;){const{data:i,status:r}=await this.device.transferIn(e,Xm);if(r!=="ok")throw new Error(`REV_3321 USB read failed: ${r}`);if(i?.byteLength)return new Uint8Array(i.buffer,i.byteOffset,i.byteLength)}}},Qm=65536,ge=()=>new DOMException("REV_6701 USB is not connected","NetworkError"),ya=class extends EventTarget{constructor(t){super(),this.w=t,this.gatt={connect:()=>this.xr(),connected:!1,disconnect:()=>{this.m+=1,this.Q(this.A,!0)}},this.m=0,this.Y=Promise.resolve(),this.A=null,globalThis.window?.addEventListener("pagehide",()=>this.end(!0))}adopt(t){return this.A||pm(this)?!1:(this.w=t,!0)}uses(t){return t instanceof ri?this.w instanceof ri&&this.w.device===t.device:this.w===t}get isOpen(){return!!this.A}end(t=!1){this.Q(this.A,t)}async write(t){if(!this.A)throw ge();await this.J(this.A,t)}async xr(){if(!this.gatt.connected){this.end(!0);const t=this.m+=1,e=()=>{if(t!==this.m)throw ge()};await this.Y,e();const i=this.w;await this.Dl(),e();try{await this.Mt(e)}catch(r){throw t===this.m&&(this.w=i),r}}return this.server()}Q(t,e=!1){if(!t||t!==this.A)return;const i=this.gatt.connected;this.A=null,this.gatt.connected=!1,this.Y=this.Ts(t,e),this.ended(),i&&this.dispatchEvent(new Event("gattserverdisconnected"))}async Dl(){const t=(this.w instanceof ri?(await navigator.usb.getDevices?.()??[]).map(e=>new ri(e,()=>{})):await navigator.serial.getPorts?.()??[]).filter(e=>this.accepts(e)&&e.connected!==!1);t.length===1&&!this.uses(t[0])&&(this.w=t[0])}async st(t,e){const i=t.open({baudRate:115200,bufferSize:Qm});try{await q(i,this.timing.open,()=>new Error("Opening took too long"))}catch(s){throw i.then(()=>t.close()).catch(()=>{}),s instanceof m?s:new m("cableOpen",`REV_6703 ${s}`)}try{e()}catch(s){throw this.Y=t.close().catch(()=>{}),s}const r={port:t,reader:null,reading:Promise.resolve(),writer:t.writable.getWriter()};return r.writer.closed.catch(()=>{}),this.A=r,r.reading=this._(r,this.opened()),r}async _(t,e){const{port:i}=t;for(;this.A===t&&i.readable;){const r=i.readable.getReader();t.reader=r;try{for(;;){const{done:s,value:n}=await r.read();if(s){this.Q(t);break}this.A===t&&e(n)}}catch{}finally{t.reader=null,r.releaseLock()}}this.Q(t)}async Ts(t,e){const{port:i,reader:r,reading:s,writer:n}=t,a=o=>q((async()=>o())(),this.timing.close,()=>new Error("Too long")).catch(()=>{});e&&await a(()=>this.J(t,this.goodbye).then(()=>n.close())),n.releaseLock(),await a(()=>r?.cancel()),await a(()=>s),await a(()=>i.close())}async Mt(t){const e=await this.st(this.w,t);try{if(await this.begin(),t(),this.A!==e)throw ge();this.gatt.connected=!0}catch(i){throw this.Q(e,!0),i}}async J({writer:t},e){await t.write(Uint8Array.from(e,i=>i.charCodeAt(0)))}},od=t=>t instanceof ya,ld=t=>{const e=[];return i=>{let r=e.find(s=>s.uses(i))??e.find(s=>s.adopt(i));return r||(r=t(i),e.push(r)),r}},hd={usbProductId:33912,usbVendorId:12346},cd={usbProductId:4097,usbVendorId:12346},dd=(t,e)=>{const{usbProductId:i,usbVendorId:r}=t.getInfo();return i===e.usbProductId&&r===e.usbVendorId},Xr=t=>dd(t,hd),ud=t=>dd(t,cd),Jm=t=>t.map(e=>e.toString(16).toUpperCase().padStart(2,"0")).join(""),Ai=(t,e=[])=>{const i=vs([t.charCodeAt(0),...e]);return`!${t}${Jm([...e,i&255,i>>8])}\r`},Zm=t=>{if(!/^![A-Z]([0-9A-F]{2}){2,}$/.test(t))return null;const e=t[1],i=(t.slice(2,-4).match(/../g)??[]).map(r=>parseInt(r,16));return`${t}\r`===Ai(e,i)?{content:i,kind:e}:null},js=class extends EventTarget{constructor(t,e){super(),this.J=e,this.Er=!1,this.Ar=!1,this.Ss=[],this.service={device:t}}async readValue(){if(!this.service.device.gatt.connected)throw ge();return this.Er?(this.Er=!1,this.value):new Promise((t,e)=>this.Ss.push({reject:e,resolve:t}))}receive(t){this.value=new DataView(Uint8Array.from(t).buffer);const e=this.Ss.splice(0);e.forEach(i=>i.resolve(this.value)),this.Er=!e.length&&!this.Ar,this.Ar&&this.dispatchEvent(new Event("characteristicvaluechanged"))}reset(){this.Er=!1,this.Ar=!1,this.Ss.splice(0).forEach(t=>t.reject(ge()))}async startNotifications(){this.Ar=!0}async writeValueWithResponse(t){await this.J([...t])}},qo=()=>{let t=i=>{};const e=new Promise((i,r)=>{t=s=>s?r(s):i()});return e.catch(()=>{}),{isGreeted:!1,nonce:[...crypto.getRandomValues(new Uint8Array(4))],ready:e,settle:t}},pd=class Pe extends ya{static{this.timing={check:2e3,close:3e3,greeting:6e3,hello:500,open:1e4,quiet:3500,silent:1e4}}constructor(e){super(e),this.name=Dc,this.goodbye=Ai("B"),this.Je=qo(),this.Gt=0;const i=()=>Promise.reject(ge());this.Ni={[Wr]:new js(this,r=>this.B(r)),[Hr]:new js(this,i),[Vr]:new js(this,i)}}get timing(){return Pe.timing}accepts(e){return Xr(e)}async begin(){await q(Promise.all([this.Fl(),this.Je.ready]),Pe.timing.greeting,()=>new m("bridgeNoUsb","REV_6702 No answer over USB"))}ended(){clearInterval(this.Ul),this.Je.settle(ge()),Object.values(this.Ni).forEach(e=>e.reset())}opened(){let e="";return this.Je=qo(),this.Gt=v(),this.Ul=setInterval(()=>this.l(),Pe.timing.check),i=>{const r=(e+String.fromCharCode(...i)).split(/[\r\n]+/);e=r.pop().slice(-4096),r.forEach(s=>this.Z(s))}}server(){return{getPrimaryService:async e=>{if(e!=="66672b05-00fb-4821-8b46-04de55caecf4")throw new DOMException("No such service","NotFoundError");return{getCharacteristic:async i=>this.Ni[i]}},getPrimaryServices:async()=>[]}}async B(e){if(!this.gatt.connected)throw ge();await this.write(Ai("C",e))}async Fl(){const e=this.Je;for(;this.isOpen&&this.Je===e;){if(e.isGreeted)return;await this.write(`\r${Ai("H",e.nonce)}`),await Promise.race([e.ready,rt(Pe.timing.hello)])}}Z(e){const i=Zm(e);if(!i||!this.isOpen)return;const{content:r,kind:s}=i,n=this.Je;this.Gt=v(),s==="G"?n.isGreeted||=`${r}`==`${n.nonce}`:n.isGreeted&&(s==="A"?this.Ni[Wr].receive(r):s==="F"?this.Ni[Hr].receive(r):s==="S"?(this.ta(),this.Ni[Vr].receive(r),n.settle()):s==="X"&&this.end())}ta(){this.write(Ai("K")).catch(()=>{})}l(){const e=v()-this.Gt;e>Pe.timing.silent?this.end(!0):e>Pe.timing.quiet&&this.ta()}},O1=pd.timing,fd=ld(t=>new pd(t)),md={bytes:606032,path:"/firmware/can-bridge-atoms3-lite-6ed4bc3c.bin",sha256:"6ed4bc3ca8647527f22ae34be01e5115d6f4f3e45e3073e33814dcf7539d9050"},zs={start:36864,end:57344};var tg=[{bytes:501856,md5:"fd8d8373178ececea86417eacce2545d"},{bytes:506192,md5:"81a2998226a38b71526dfc95585efe69"},{bytes:544608,md5:"3e07aaecd5d47fd68e8b10fe68c7bd69"},{bytes:540496,md5:"692aaf2517391b275a60f7daa7fd2034"},{bytes:540496,md5:"1f6169b45eb9e8e4dae763b76bef335b"}],eg=t=>Array.from(t,e=>e.toString(16).padStart(2,"0")).join(""),ig=async(t,e=md)=>{const i=eg(new Uint8Array(await crypto.subtle.digest("SHA-256",t)));if(t.length!==e.bytes||i!==e.sha256)throw new m("firmwareDamaged",`REV_7201 Wrong firmware file: ${t.length} bytes, ${i}`)},rg=async(t=md)=>{let e;try{const i=await fetch(t.path,{cache:"no-cache"});if(!i.ok)throw new Error(`Status ${i.status}`);e=new Uint8Array(await i.arrayBuffer())}catch(i){throw new m("firmwareMissing",`REV_7202 Loading the firmware failed: ${i}`)}return await ig(e,t),e},sg="ESP32-S3",ng="8MB",jo=115200,ag={close:5e3,prepare:3e4,write:12e4},og=t=>{if(!ud(t)){const{usbProductId:e,usbVendorId:i}=t.getInfo();throw new m("installOtherDevice",`REV_7203 Not an ESP32-S3: ${tr(i,e)}`)}},lg=async t=>{const e=t.chip.CHIP_NAME;if(e!==sg)throw new m("installOtherBoard",`REV_7204 The chip is ${e}`);const{flags:i,flashCryptCnt:r,parsedFlags:s}=await t.getSecurityInfo();if(t.secureDownloadMode||s.SECURE_BOOT_EN||r)throw new m("installOtherBoard",`REV_7205 The chip is locked: ${i} ${r}`);const n=t.chip,a=await n.getFlashCap(t),o=await n.getPkgVersion(t),l=await n.getPsramCap(t);if(a!==1||o||l)throw new m("installOtherBoard",`REV_7211 Another board: ${a}, ${o}, ${l}`)},hg=async(t,e)=>{for(const{bytes:i,md5:r}of e)if(await t.flashMd5sum(65536,i)===r)return!0;return!1},cg=t=>[{address:0,data:t.subarray(0,zs.start)},{address:zs.end,data:t.subarray(zs.end)}],dg=async({esptool:t,firmware:e,log:i,onProgress:r,onStep:s,port:n,programs:a=tg,timing:o=ag})=>{og(n);const l=new t.Transport(n),h=new t.ESPLoader({baudrate:jo,romBaudrate:jo,terminal:{clean(){},write:i,writeLine:i},transport:l});let c=!1,d=!1,p=!1,f=!1;const g=(y,N)=>q(y,N,()=>new Error("It took too long")),w=(y,N)=>g(N,o.close).catch(S=>i(`${y} failed: ${S}`)),k=()=>w("Restarting",h.after("hard_reset",!1)),b=()=>{if(d)throw new Error("Given up already")},T=l.connect.bind(l);l.connect=async(...y)=>{b(),p=!0,await T(...y),p=!1,d&&(await l.disconnect(),b())};const M=async()=>{await h.detectChip(),b(),c=!0,s("checking"),await lg(h),await h.runStub();const y=await h.detectFlashSize();if(y!==ng)throw new m("installOtherBoard",`REV_7208 The size of the flash is ${y}`);return hg(h,a)};try{s("connecting");const y=await g(M(),o.prepare),N=y?cg(e):[{address:0,data:e}],S=N.reduce((x,{data:V})=>x+V.length,0);return s("writing"),f=!0,await g(h.writeFlash({compress:!0,eraseAll:!1,fileArray:N,flashFreq:"keep",flashMode:"keep",flashSize:"keep",reportProgress:(x,V,P)=>{const C=x?N[0].data.length:0,H=V/P*N[x].data.length;d||r((C+H)/S)}}),o.write),s("restarting"),await k(),y}catch(y){throw d=!0,i(`Installing failed: ${y}`),f?new m("installIncomplete",`REV_7209 ${y}`):(c&&await k(),y instanceof m?y:p?new m("installInUse",`REV_7206 ${y}`):/Unexpected chip/i.test(`${y}`)?new m("installOtherBoard",`REV_7215 ${y}`):new m("installConnect",`REV_7207 ${y}`))}finally{d=!0,await w("Closing the port",l.disconnect())}},gd=async t=>{try{return await navigator.bluetooth.requestDevice(t)}catch(e){if($t(e)!=="NotFoundError")throw e;if(/not available|disabled|denied|permission/i.test(`${e}`))throw new m("bluetoothUnavailable",`REV_1002 ${e}`);return null}},wd=(t,e)=>new m(od(t)?"cableLost":t?.name==="Revvia CAN Bridge"?"bridgeUnreachable":"bluetoothUnreachable",e),Qr=async t=>{await t.stopNotifications?.().catch(()=>{}),await t.startNotifications()},vd=async(t,e,i,r)=>{try{await r()}catch(s){if(i()||$t(s)!=="NetworkError"||t.name!=="Revvia CAN Bridge"||(t.gatt.disconnect(),await rt(e),i()))throw s;await r()}},bd=(t,e)=>t instanceof m?t:$t(t)==="SecurityError"?new m("blocked",`REV_1003 ${t}`):wd(e,`REV_1004 ${t}`),ug=3,Ri=()=>v()*1e3,vr=()=>[Ri(),performance.now()*1e3],pg=15e5,zo=5e-4,Ks=()=>new m("notListening","REV_6202 The adapter does not confirm that it only listens"),fg=()=>gd({filters:[{name:Dc}],optionalServices:[cs]}),yd=class{constructor(t=fg,e="Bluetooth adapter"){this._i=t,this.Bl=e,this.timing={answer:5e3,connect:2e4,drain:1e4,measure:1e4,pairing:6e4,retry:1e3,settings:5e3,silence:1e3},this.I=new AbortController,this.Me=null,this.B=null,this.Ze=null,this.Mi={busErrors:0,lostEarly:0},this.g=null,this.te=null,this.pe=!1,this.G=null,this.ea=0,this.xs=!1,this.ee=null,this.qt=new hm,this.At=Promise.resolve(),this.Pe=null,this.C=0,this.vt=null,this.jt=null,this.Es=!0,this.As=!1,this.fe=null,this.ia=null}async finish(){const t=this.ee,e=!t||await this.Vl(t);await this.stop(),e||this.Hl(t.sink),this.Pe=null}async start(t,e){const i=this.C+=1,r=()=>i!==this.C;this.Ze=null,this.te=null,this.pe=!1,this.vt=null,this.jt=null,this.fe=null,this.qt.reset();try{return this.g??=await this._i(),await Or(),r()||!this.g?null:(ca("recording",this.g),this.xs=!0,await vd(this.g,this.timing.retry,r,()=>this.xr(t,e,r,!1)),r()?null:this.Wl(this.ia))}catch(s){if(r())return null;const n=bd(s,this.g);throw await this.stop(),this.g=null,n}}async stop(){if(this.C+=1,this.ee=null,!this.xs)return;const t=this.g?.gatt;t?.connected&&this.B&&await q(this.b(tt.stop()),this.timing.answer,()=>new Error("REV_6215 The adapter did not stop")).then(()=>qr(!1),()=>{}),this.I.abort(),this.B=null,t?.disconnect(),this.xs=!1,da("recording",this.g)}supported(){return"bluetooth"in navigator}Gl(t,e,{signal:i,sink:r}){const s=()=>{r.lost(null,null),r.failed(new m("adapterChanged","REV_6217 The settings of the adapter changed"))};t.bitRate!==e||t.filtered||t.mtuTooSmall?s():t.running?(this.Ze=null,t.streaming||this.ql({signal:i,sink:r})):this.Ze===null?(this.Ze=v(),r.lost(null,null)):v()-this.Ze>this.timing.settings&&s()}jl(t,e){if(t.maySend)throw Ks();if(!t.running||t.filtered||t.mtuTooSmall||t.bitRate!==e)throw new m("adapterSettings","REV_6203 The adapter did not take the settings")}async xr(t,e,i,r){const s=this.g;this.I.abort();const n=this.I=new AbortController,{signal:a}=n;this.At=Promise.resolve();const o=()=>{if(i()||a.aborted)throw new Error("REV_6204 Disconnected while connecting")},{command:l,frames:h,status:c}=await q(this.st(s),this.timing.connect,()=>new Error("REV_6205 Connecting took too long"));let d=!1;s.addEventListener("gattserverdisconnected",()=>{n.abort(),this.ee=null,d&&!i()&&this.Rr(t,e,i)},{signal:a}),o();const{asked:p,status:f}=await this.Cr(c);if(f.inUse)throw new m("bridgeInUse","REV_6218 Another program uses the adapter");if(f.maySend&&await Kc("recording"))throw Ks();const g=this.zl(f,p);if(g){const{newest:b}=this.qt;b>(this.te??0)&&(this.te=b),this.qt.restart(),this.ra(e,g==="certain")}qr(!0),this.ti(f,vr()),await this.zt(l,a,b=>this.Me?.(b)),this.B=l;const w=await this.Kl();o(),f.maySend&&await this.b(tt.onlyListen()).catch(()=>{}),f.bitRate!==t&&await this.b(tt.bitRate(t)),f.filtered&&await this.b(tt.recordAllIds());const k=await this.Pi(c,t,o);r||(this.Mi=k,this.te=k.time,this.qt.reset(w.memory)),this.jt=null,await this.zt(c,a,b=>this.Yl(b,t,e)),await this.zt(h,a,b=>this.Rs(b,e)),await this.sa(r),o(),d=!0,this.Ze=null,this.ee={signal:a,sink:e},this.Cs(a)}async Pi(t,e,i){const r=v()+this.timing.settings;for(;;){const s=v()>r,n=Ni(await this.ie(()=>t.readValue()));i();try{if(!n)throw new Error("REV_6206 The status is empty");return this.jl(n,e),n}catch(a){if(s)throw a}await rt(this.timing.retry/4),i()}}Wl({features:t,firmware:e}){const i=t===null?"":`, features 0x${t.toString(16)}`;return`${this.Bl}, firmware ${e}${i}`}ie(t){const e=this.At.then(()=>q(t(),this.timing.pairing,()=>new Error("REV_6216 Bluetooth did not answer")));return this.At=e.catch(()=>{}),e}async Vl({signal:t}){const e=Ri(),i=v()+this.timing.drain;let r=v(),s=!1;for(this.G=null,this.Pe=e,this.b(tt.version()).then(()=>r=v(),()=>s=!0);!t.aborted;){const n=this.G,a=v(),o=a-Math.max(r,this.ea)>this.timing.silence;if(n&&(this.qt.newest>=n.time||o&&this.V(n)===0))return!0;if(s||a>i)return!1;await rt(20)}return!0}zl(t,e){if(!this.vt)return null;const{begin:i,received:r,status:s}=this.vt,n=e.filter((a,o)=>{const l=zo*Math.max(0,a-r[o]);return t.time<a-i[o]-l-pg});return t.time<s.time||t.stored<s.stored||t.busErrors<s.busErrors||t.lostEarly<s.lostEarly||n.length===e.length?"certain":n.length?"possible":null}async zt(t,e,i){t.addEventListener("characteristicvaluechanged",()=>{t.value&&i(t.value)},{signal:e}),await this.ie(()=>Qr(t))}async Cs(t){for(;!t.aborted;){try{await this.b(tt.version())}catch{}await rt(this.timing.measure)}}ti(t,e){const i=this.vt,r=e.map((s,n)=>{const a=s-t.time;if(!i)return a;const o=zo*Math.max(0,s-i.received[n]);return Math.min(a,i.begin[n]+o)});this.vt={begin:r,received:e,status:t}}ra(t,e){e&&(this.Mi={busErrors:0,lostEarly:0},this.te=null),this.vt=null,this.fe=e?0:null,t.restarted(e)}async st(t){const e=await(await t.gatt.connect()).getPrimaryService(cs).catch(i=>{throw i?.name==="NotFoundError"?new m("notRecordingAdapter","REV_6207 The service is missing"):i});return{command:await e.getCharacteristic(Wr),frames:await e.getCharacteristic(Hr),status:await e.getCharacteristic(Vr)}}async Cr(t){const e=v()+this.timing.pairing;for(;;){let i=vr(),r=null;try{r=await q(this.ie(()=>(i=vr(),t.readValue())),Math.max(0,e-v()),()=>new Error("REV_6208 Reading took too long"))}catch{}const s=r&&Ni(r);if(s)return{asked:i,status:s};if(r&&r.byteLength)throw new m("adapterFormat","REV_6209 Unknown format of the status");if(!t.service.device.gatt.connected||v()>e)throw new m("notPaired","REV_6210 Reading was refused");await rt(this.timing.retry)}}async Kl(){const t=Hc(await this.b(tt.version()));if(!t)throw new m("adapterFormat","REV_6211 Unknown format of the frames");return this.ia=t,this.Es=!!((t.features??2)&2),t}Rs(t,e){const i=Ri(),r=Wc(t);if(!r){e.damaged();return}const s=this.qt.next===null,{confirmed:n,known:a,missing:o,restarted:l}=this.qt.add(r.sequence,r.frames.map(c=>c.time));this.ea=v(),l?this.ra(e,!0):n&&(this.te=null);const h=r.frames.slice(a).filter(({time:c})=>c>=(this.te??0));h.length&&(o?e.lost(o,h[0].time):(s&&this.pe&&this.te!==null&&r.sequence>0&&h.length===r.frames.length||s&&!this.pe&&r.sequence>(this.fe??1/0))&&e.lost(null,h[0].time),e.frames(h,i))}Yl(t,e,i){const r=Ri(),s=Ni(t);if(!s){i.damaged();return}s.stored<(this.vt?.status.stored??0)&&i.lost(null,null),this.ti(s,vr()),i.clock(s.time,r,this.jt??void 0),this.Pe!==null&&(this.jt??0)>=this.Pe&&(this.G??=s),this.jt=null,s.streaming&&this.fe===null&&this.qt.next===null&&!this.pe&&(this.fe=s.stored,this.te=s.time);const{busErrors:n,lostEarly:a}=s,o=(c,d)=>c<d?c:c-d,l=o(n,this.Mi.busErrors),h=o(a,this.Mi.lostEarly);this.Mi={busErrors:n,lostEarly:a},l&&i.busErrors(l),h&&i.lost(h,s.time),s.maySend?i.failed(Ks()):this.ee&&this.Gl(s,e,this.ee)}async Rr(t,e,i){for(this.B=null,this.fe??=this.vt?.status.stored??null,e.interrupted();!i();){try{await this.xr(t,e,i,!0),e.resumed();return}catch(r){if(i())return;if(r instanceof m&&r.id==="notListening"){e.failed(r);return}}this.I.abort(),this.B=null,this.g.gatt.disconnect(),await rt(this.timing.retry)}}Hl(t){const e=this.G,{newest:i,next:r}=this.qt;if(e&&(i>=e.time||r===e.stored))return;const s=e&&!(r===null&&this.pe);t.lost(s&&this.V(e)||null,null)}async ql({signal:t,sink:e}){if(!this.As){this.As=!0,e.interrupted();try{await this.sa(!0),e.resumed()}catch{t.aborted||this.g.gatt.disconnect()}this.As=!1}}async sa(t){if(this.pe=t&&this.Es,this.pe){if((await this.b(tt.start(!0),ug)).getUint8(1)===0){this.fe??=0;return}this.pe=!1,this.Es=!1}await this.b(tt.start(!1))}V({stored:t}){const{next:e}=this.qt,i=e??this.fe??t;return t<i?null:t-i}b(t,e=0){lm(t);const i=this.B;return this.ie(async()=>{if(!i)throw new Error("REV_6212 Not connected");const r=Ri();let s=o=>{};const n=new Promise(o=>{s=l=>{l.byteLength>1&&l.getUint8(0)===(t[0]|128)&&(this.jt=r,o(l))}});this.Me=s;const a=await q(i.writeValueWithResponse(t).then(()=>n),this.timing.answer,()=>new Error("REV_6213 The adapter did not answer")).finally(()=>{this.Me===s&&(this.Me=null)});if(![0,e].includes(a.getUint8(1)))throw new m("adapterSettings",`REV_6214 Command ${t[0]} failed with ${a.getUint8(1)}`);return a})}},mg=1e3,gg=5e6,wg=1e4,kd=5e-4,Td=6e7,vg=(t,e,i)=>(e.x-t.x)*(i.y-t.y)-(e.y-t.y)*(i.x-t.x),bg=t=>{const e=t[0];if(t[t.length-1].x-e.x<Td)return 0;const i=[];for(const l of t){for(;i.length>1&&vg(i[i.length-2],i[i.length-1],l)<=0;)i.pop();i.push(l)}const r=t.reduce((l,{x:h})=>l+h,0)/t.length,s=Math.max(1,i.findIndex(({x:l})=>l>=r)),[n,a]=[i[s-1],i[s]],o=(a.y-n.y)/(a.x-n.x);return Math.min(kd,Math.max(-5e-4,o))},$n=class{constructor(){this.Le=[],this.Os=[],this.Is=gg}add(t,e,i=null){this.na(this.Le,{x:t,y:e-t},-1),i!==null&&this.na(this.Os,{x:t,y:i-t},1)}relation(){if(!this.Le.length)return null;const t=bg(this.Le),e=({x:a,y:o})=>o-t*a,i=this.Le.reduce((a,o)=>Math.min(a,e(o)),1/0);if(!this.Os.length)return{accuracy:null,drift:t,offset:i};const r=this.Os.reduce((a,o)=>Math.max(a,e(o)),-1/0),s=this.Le[this.Le.length-1].x-this.Le[0].x,n=s<Td?kd*s:0;return{accuracy:Math.abs(i-r)/2+1e3+n,drift:t,offset:(i+r)/2}}$e(t,e){if(t.length<=wg)return;this.Is*=2;const i=t.filter((r,s)=>{const n=t[s^1];return!n||(r.y-n.y)*e>0||r.y===n.y&&s<(s^1)});t.splice(0,t.length,...i)}na(t,e,i){const r=t[t.length-1],s=t[t.length-2];s&&e.x<=s.x||(!r||e.x>=r.x-r.x%this.Is+this.Is?(t.push(e),this.$e(t,i)):(e.y-r.y)*i>0&&(t[t.length-1]=e))}},yg=(t,e)=>Math.round(e+t.offset+t.drift*e),Mt=(function(t){return t[t.OK=0]="OK",t[t.UNKNOWN_COMMAND=1]="UNKNOWN_COMMAND",t[t.WRONG_LENGTH=2]="WRONG_LENGTH",t[t.WRONG_VALUE=3]="WRONG_VALUE",t[t.BUSY=4]="BUSY",t[t.NOT_ALLOWED=6]="NOT_ALLOWED",t[t.NOT_SENT=14]="NOT_SENT",t[t.BUS_FAILED=16]="BUS_FAILED",t[t.IN_USE=17]="IN_USE",t})({}),Ys=(t,e)=>Array.from({length:e},(i,r)=>Math.floor(t/256**r)%256),Xs=t=>t>=me,Qs={allowSending:()=>[6,1],filter:t=>[[8,0],...t.map(({first:e,last:i})=>[9,Xs(e)?1:0,...Ys(e%me,4),...Ys(i%me,4)]),[10,t.length]],send:t=>[20,...t.flatMap(({data:e,id:i,pause:r})=>[r,(Xs(i)?128:0)|e.length,...Ys(i%me,Xs(i)?4:2),...e])]},kg=12,Oe=20,Tg=.1,Sg=5,xg=[Mt.BUSY,Mt.IN_USE,Mt.NOT_ALLOWED,Mt.UNKNOWN_COMMAND,Mt.WRONG_LENGTH,Mt.WRONG_VALUE],Ko=()=>new m("bridgeInUse","REV_6334 Another program uses it"),Eg=class ht{static{this.timing={answer:6e3,late:500,afterLate:100,leave:1e3,operation:5e3,retry:1e3,packets:5e3,pairing:6e4,unpaired:3e3,traffic:250,vehicle:6e4,silence:2500}}constructor(e,i,r,s){this.B=e,this.Xl=i,this.Li=r,this.q=s,this.hint=new j(null),this.packets=new nt,this.I=new AbortController,this.Rt=new Map,this.aa=null,this.Ns=!1,this.oa=Promise.resolve(),this.ha=!1,this.ei=null,this._t=null,this.ca=Promise.resolve(),this.re=Promise.resolve(),this.Or=!1,this._s=null,this.Ms=!1,e.addEventListener("characteristicvaluechanged",()=>{const{value:n}=e;n&&n.byteLength>1&&this.Rt.get(n.getUint8(0)&127)?.(n)},{signal:this.I.signal}),i.addEventListener("characteristicvaluechanged",()=>this.Z(i.value),{signal:this.I.signal})}static async open(e,i){const r=await e.getPrimaryService(cs);return new ht(await r.getCharacteristic(Wr),await r.getCharacteristic(Hr),await r.getCharacteristic(Vr),i)}get signal(){return this.I.signal}close(){this.I.abort(new m("disconnected","REV_6310 Disconnected")),this.hint.next(null)}async leave(){const e=!this.I.signal.aborted;if(this.close(),!(!e||!this.ha))try{await q((async()=>{await this.re;for(const i of[tt.onlyListen(),tt.stop()])await this.B.writeValueWithResponse(i);qr(!1)})(),ht.timing.leave,()=>new Error("REV_6336 It did not end in time"))}catch(i){this.q(`${i}`)}}async start(e,i){const r=await this.Ql(),{detecting:s,inUse:n,maySend:a,streaming:o}=r,l=o&&await Kc("settings");if(n||l&&a)throw Ko();if(l)throw new m("bridgeRecords","REV_6331 It is recording");this.ha=!0,qr(!0),await this.ie(()=>Qr(this.B));const h=Hc(await this.F([...tt.version()]).answer);if(!h)throw new m("adapterFormat","REV_6311 Unknown version");if(this.q(`Revvia CAN Bridge ${h.firmware}, features ${h.features}`),!((h.features??0)&16))throw new m("bridgeTooOld","REV_6312 It can not send frames");a&&await this.Ht(tt.onlyListen()),(s||r.bitRate!==e)&&await this.Ht(tt.bitRate(e)),this._s=i,await this.da(),await this.ie(()=>Qr(this.Xl)),await this.Ht(tt.start(!1)),await this.Ps(e),this.Or||await this.ua(!0)}hearAll(e){this.Ms=e,this._s&&this.Jl()}async checkSend(e){if(this.Ns)throw new m("bridgeBusFailed","REV_6330 Too many bus errors");try{await this.F([...tt.version(),...Array(Math.min(e,Oe)*kg).fill(0)]).answer}catch(i){throw this.signal.throwIfAborted(),this.q(`${i}`),new m("bridgeSmallPackets","REV_6335 A write does not fit")}}send(e,i=()=>!0){const r=this.pa(e.slice(0,Oe));if(e.length<=Oe)return r;let s=0;const n=(async()=>{let a=v();for(let o=Oe,l=r;;o+=Oe){await l.written;const h=await l.reached;s+=h;const c=h===Oe;if(v()>a+ht.timing.late&&await rt(ht.timing.afterLate),o>=e.length||!c||!i())return;a=v(),l=this.pa(e.slice(o,o+Oe))}})();return{reached:n.then(()=>s,()=>s),written:n}}pa(e){if(this.Ns)return{reached:Promise.resolve(0),written:Promise.resolve()};const{answer:i,written:r}=this.F(Qs.send(e));return{reached:i.then(s=>{const n=s.getUint8(1),a=s.byteLength>2;return n!==Mt.OK&&this.q(`The adapter did not send: ${n}`),n===Mt.BUS_FAILED&&this.Zl(),xg.includes(n)||n===Mt.BUS_FAILED&&!a?0:a?Math.min(s.getUint8(2)+1,e.length):e.length},s=>(this.q(`${s}`),e.length)),written:r}}Z(e){const i=v()*1e3,r=Wc(e);if(!r){this.q("CAN Bridge: damaged frames");return}const{frames:s,sequence:n}=r,a=n-(this._t??n)>>>0;this._t=n+s.length>>>0,this.packets.next({frames:s,lost:a<2**31?a:0,received:i})}async Jl(){for(let e=Sg;e>0;e-=1)try{return await this.da()}catch(i){if(this.I.signal.aborted)return;this.q(`CAN Bridge, filter: ${i}`),await rt(ht.timing.retry)}}da(){const e=this.oa.then(async()=>{for(;this.ei!==this.Ms;){const i=this.Ms;this.ei=null;for(const r of i?[tt.recordAllIds()]:Qs.filter(this._s))await this.Ht(r);this.ei=i}});return this.oa=e.catch(()=>{}),e}Zl(){this.Ns=!0,this.hint.next("busFailed"),this.Ht(tt.onlyListen()).catch(e=>this.q(`${e}`))}async Ht(e){const i=await this.F([...e]).answer,r=i.getUint8(1);if(r===Mt.IN_USE)throw Ko();if(r!==Mt.OK)throw new m("adapterSettings",`REV_6316 Command ${i.getUint8(0)&127} failed with ${r}`)}async Ps(e){const i=v();let r=null;try{for(;;){const s=Ni(await this.Cr()),n=v();if(s?.mtuTooSmall){if(n>i+ht.timing.packets)throw new m("bridgeSmallPackets","REV_6323 The MTU is too small")}else if(s?.running&&s.bitRate===e){r??=s,await this.th(s,n)&&(r=s);const a=s.received-r.received,o=s.busErrors-r.busErrors;if(a>=(n>i+ht.timing.silence?3:50)){if(o<=a*Tg)return;r=s}}if(n>i+ht.timing.silence&&this.hint.next("vehicle"),n>i+ht.timing.vehicle)throw new m("bridgeSilent","REV_6320 No traffic");await rt(ht.timing.traffic)}}finally{this.hint.next(null)}}async ua(e){await this.Ht(e?Qs.allowSending():tt.onlyListen()),this.Or=e}async th(e,i){const r=this.aa??={changed:i,failing:null,status:e},s=e.received-r.status.received,n=e.busErrors-r.status.busErrors;r.status=e,(s||n)&&(r.changed=i),n>s?r.failing??=i:s&&(r.failing=null);const a=this.Or?r.failing:r.changed;return a===null||i<=a+ht.timing.silence?!1:(this.aa=null,await this.ua(!this.Or),!0)}F(e){const{signal:i}=this.I,[r]=e,s=new Promise(o=>this.Rt.set(r,o)),n=this.ie(()=>this.B.writeValueWithResponse(Uint8Array.from(e))),a=n.then(()=>q(Ht(i,s),ht.timing.answer,()=>new Error(`REV_6315 No answer to command ${r}`))).finally(()=>this.Rt.delete(r));return a.catch(()=>{}),n.catch(()=>{}),{answer:a,written:n}}ie(e,i=ht.timing.operation){const{signal:r}=this.I,s=this.ca.then(()=>{r.throwIfAborted();const n=e();return this.re=n.catch(()=>{}),q(Ht(r,n),i,()=>new Error("REV_6328 An operation did not end"))});return this.ca=s.catch(()=>{}),s}async Ql(){const e=v()+ht.timing.pairing,i=setTimeout(()=>this.hint.next("pair"),ht.timing.unpaired);try{return await this.eh(e)}catch(r){throw this.I.signal.aborted?new m("notPaired","REV_6329 Disconnected before pairing"):r}finally{clearTimeout(i),this.hint.next(null)}}async eh(e){for(;;){const i=await this.Cr(Math.max(0,e-v())).catch(()=>null);this.I.signal.throwIfAborted();const r=i&&Ni(i);if(r)return r;if(i?.byteLength)throw new m("adapterFormat","REV_6318 Unknown status");if(v()>e)throw new m("notPaired","REV_6319 Reading was refused");await rt(ht.timing.retry)}}Cr(e){return this.ie(()=>this.Li.readValue(),e)}},ze=class{constructor(){this.H=new nt,this.Ir=v()}events(){return this.H.asObservable()}event(t){this.log(t),this.H.next(t)}log(t){const e=((v()-this.Ir)/1e3).toFixed(3);console.log(`${e} ${t}`)}},_i=[{usbProductId:4478,usbVendorId:5840}],Ag=[..._i,{usbProductId:24772,usbVendorId:44368}],Sd=(t,{usbProductId:e,usbVendorId:i})=>t.some(r=>r.usbProductId===e&&r.usbVendorId===i),Yo=t=>Sd(_i,t),xd=t=>Sd(Ag,t),B={AUTO_RETRY_OFF:"A0",AUTO_RETRY_ON:"A1",CLOSE:"C",OPEN_NORMAL:"O",OPEN_SILENT:"OS",REPORTS:"MFED",SILENT:"M1",VERSION:"V"},Js=(t,e)=>t.toString(16).toUpperCase().padStart(e,"0"),ka={125:"S4",250:"S5",500:"S6",1e3:"S8"},Ta=t=>ka[t],Sa="?".repeat(160),Rg=[Sa,...Object.values(B),...Object.values(ka)],Cg=class{constructor(){this.se=null,this.Ls=!1,this.ii=null}confirmNormal(t){this.se=Ta(t)??null}confirmSilent(){this.Ls=!0}bytes(...t){for(const e of t){if(!Rg.includes(e)||e===B.OPEN_SILENT&&!this.Ls||e===B.OPEN_NORMAL&&(!this.se||this.se!==this.ii))throw new Error(`REV_6601 Refused to send ${e}`);Object.values(ka).includes(e)?this.ii=e:e===B.CLOSE?(this.se=null,this.Ls=!1,this.ii=null):e===B.OPEN_NORMAL&&(this.se=null)}return new TextEncoder().encode(t.map(e=>`${e}\r`).join(""))}},Og=({data:t,id:e})=>[e>=2147483648?`T${Js(e%me,8)}`:`t${Js(e,3)}`,t.length,...t.map(i=>Js(i,2))].join(""),Ig=">Operation Mode: Monitoring",Ng=/^(?:([tr])([0-7][\dA-F]{2})|([TR])([01][\dA-F]{7}))([\dA-F])((?:[\dA-F]{2})*)$/i,_g=/^E([\dA-F]{2})([\dA-F]{2})[\dA-F]{4}$/,Mg=[12,16,20,24,32,48,64],Pg=9,Xo=8,Lg=t=>{const e=Ng.exec(t);if(!e)return null;const[,i,r,s,n,a,o]=e,l=(i??s).toLowerCase()==="r",h=parseInt(a,16),c=o.length/2,d=Math.min(h,Xo);return!(c===d||h>Xo&&c===Mg[h-9])&&!(l&&!c)?null:{data:Uint8Array.from({length:l?0:d},(p,f)=>parseInt(o.slice(f*2,f*2+2),16)),dlc:h,id:(parseInt(r??n,16)|(s?me:0)|(l?$c:0))>>>0,time:0}},$g=t=>{const e=Lg(t);if(e)return{frame:e,kind:"frame",text:t};if(t===""||/^#.?$/.test(t))return{code:t.slice(1),kind:"answer",text:t};const i=_g.exec(t);return i?{busError:parseInt(i[1],16)>0,kind:"error",lost:(parseInt(i[2],16)&Pg)>0,text:t}:{kind:/^[+>]/.test(t)?"text":"damaged",text:t}},Dg=300,Fg=13,Ug=7,Ed=class{constructor(){this.Nr=!1,this.$i=""}add(t){const e=[];for(const i of t)i===Fg?e.push(this.Q()):i===Ug?((this.$i||this.Nr)&&(this.Q(),e.push({kind:"damaged",text:""})),e.push({code:"BEL",kind:"answer",text:""})):this.$i.length<Dg?this.$i+=String.fromCharCode(i):this.Nr=!0;return e}Q(){const{Nr:t,$i:e}=this;return this.Nr=!1,this.$i="",t?{kind:"damaged",text:e}:$g(e)}},Bg=/^(?:(\S*[0-9a-f]{7}(?:-dirty)?) \S*|(\S+) \S*(?:github|canable)\S*)$/i,Ci=t=>{const e=/^\+Board: .*\tSlcan: (\d{3,6})\t/.exec(t);if(e)return{kind:"silent",version:e[1]};const i=Bg.exec(t);return i?{kind:"first",version:i[1]??i[2]}:null},Vg=5,Hg=20,Wg=async t=>{if(t>Vg){await rt(t+1);return}const e=performance.now()+t;for(;performance.now()<e;);},Gg=class pe{static{this.timing={drain:50,frame:1,forget:100,silence:2500,traffic:100,unsent:1e3,vehicle:6e4}}constructor(e,i){this.g=e,this.q=i,this.hint=new j(null),this.packets=new nt,this.I=new AbortController,this.$s=0,this.Gt=0,this.re=Promise.resolve(),this.jt=0,this.Kt=null,this.Ds=e.signal;const r=e.messages.subscribe(s=>{s.kind==="frame"&&(this.Gt+=1,this.Pi(),this.fa(s.frame))});this.signal.addEventListener("abort",()=>r.unsubscribe())}get signal(){return this.I.signal}async checkSend(){}close(){clearTimeout(this.ma),this.I.abort(new m("disconnected","REV_6720 Disconnected")),this.hint.next(null)}hearAll(){}async leave(){if(this.close(),await this.re,this.Kt===null)return;let e=!1;const i=this.g.messages.subscribe(({kind:r})=>{e||=r==="frame"});await rt(pe.timing.drain),i.unsubscribe(),e||await this.wt().catch(r=>this.q(`${r}`))}async start(e){this.$s=e,await this.st(B.AUTO_RETRY_ON),await this.Ps()}send(e,i=()=>!0){let r=0;const s=this.re.then(async()=>{this.signal.throwIfAborted();const n=e.length>Hg?pe.timing.frame:0;for(const a of e){if(r&&!i())break;await Wg(Math.max(a.pause,n)),r+=1,this.ih(a),this.jt=v(),this.Kt??=this.jt,await this.B(Og(a))}this.ga()});return this.re=s.catch(n=>this.q(`${n}`)),{reached:this.re.then(()=>r),written:s}}async B(...e){this.Ds.throwIfAborted(),await this.g.command(...e)}ih({data:e,id:i}){this.fa({data:Uint8Array.from(e),dlc:e.length,id:i,isOwn:!0})}fa(e){const i=v()*1e3;this.packets.next({frames:[{...e,time:i}],lost:0,received:i})}async st(e){const i=Ta(this.$s);if(!i)throw new m("usbBitRate",`REV_6721 No command for ${this.$s} kbit/s`);this.Ds.throwIfAborted();const r=await this.g.reset();this.q(`CAN adapter: ${r}`),await this.B(i,"M0",e,B.OPEN_NORMAL)}async Ps(){const{silence:e,traffic:i,vehicle:r}=pe.timing,s=v();try{for(;this.Gt<50;){if(v()>s+r)throw new m("bridgeSilent","REV_6722 No traffic");if(v()>s+e){if(this.Gt>=3)return;this.hint.next("vehicle")}await rt(i),this.signal.throwIfAborted()}}finally{this.hint.next(null)}}Pi(){if(this.Kt!==null){const e=v()-pe.timing.drain;this.Kt=this.jt<=e?null:Math.max(this.Kt,e)}}async wt(){await this.st(B.AUTO_RETRY_OFF),await rt(pe.timing.forget),this.Ds.throwIfAborted(),await this.g.reset(),await this.B(B.AUTO_RETRY_ON),this.Kt=null}ga(){!this.signal.aborted&&this.Kt!==null&&(this.ma??=setTimeout(()=>this.rh(),this.Kt+pe.timing.unsent-v()))}rh(){if(this.ma=void 0,this.Kt===null||v()<this.Kt+pe.timing.unsent){this.ga();return}this.re=this.re.then(async()=>{this.signal.throwIfAborted(),await this.wt(),await this.st(B.AUTO_RETRY_ON)}).catch(e=>{this.q(`${e}`),this.signal.aborted||this.g.fail()})}},Qo=t=>t.map(e=>`${e}\r`).join(""),Ad=class Nr extends ya{constructor(...e){super(...e),this.messages=new nt,this.name="USB CAN adapter (slcan)",this.goodbye=Qo([B.CLOSE]),this.M=new AbortController}static{this.timing={answer:1e3,close:3e3,open:1e4,write:3e3}}get signal(){return this.M.signal}get timing(){return Nr.timing}async reset(){let e=n=>{};const i=new Promise(n=>e=n);let r="";const s=this.messages.subscribe(({kind:n,text:a})=>{Ci(a)?e(a):n!=="frame"&&(r=`unknown ${JSON.stringify(a)}`)});try{return await this.command(Sa,B.CLOSE,B.VERSION),await q(Ht(this.M.signal,i),Nr.timing.answer,()=>new m("cableOpen","REV_6711 It says no version"))}catch(n){if(r&&!this.M.signal.aborted)return r;throw n}finally{s.unsubscribe()}}async command(...e){const{signal:i}=this;try{await q(this.write(Qo(e)),Nr.timing.write,()=>new m("cableLost","REV_6713 It takes nothing"))}catch(r){throw i.aborted||this.fail(),r}}fail(){this.end(!0)}accepts(e){return xd(e.getInfo())}async begin(){await this.reset()}ended(){this.M.abort(new Error("REV_6712 The port was closed"))}opened(){const e=new Ed;return this.M=new AbortController,i=>e.add(i).forEach(r=>this.messages.next(r))}server(){return{getPrimaryService:async()=>{throw new DOMException("No services","NotFoundError")},getPrimaryServices:async()=>[]}}},Rd=ld(t=>new Ad(t)),xa=1023,qg=1022,jg=119,zg=12,Kg=136,Jo=131;var Cd=112,Yg=7,ci=[85,170,170],Od=[55,90],Ea=(function(t){return t[t.RESTART=2]="RESTART",t[t.SETTINGS=7]="SETTINGS",t[t.LIVE=9]="LIVE",t[t.READ=10]="READ",t})({}),Xg=(t,e)=>t[0]===e&&ci.every((i,r)=>t[r+1]===i),bs=(t,e)=>Array.from({length:t.length/8},(i,r)=>({data:t.slice(r*8,r*8+8),id:xa,pause:e[Math.min(r,e.length-1)]})),Qg=()=>bs([10,...ci,0,0,0,0],[0]),Jg=()=>bs([2,...ci,0,170,0,0],[0]),Id=(t,{bytes:e,weakFlux:i})=>{const r=[0,...t,i,170,e[3],e[2],e[1],e[0]];return bs([9,...ci,...r,r.reduce((s,n)=>s^n,220)],[0])},Zg=(t,e)=>Id([170,0,0,t],e),tw=({bits:t,throttle:e},i)=>Id([85,e>>8,e&255,t],i),ew=(t,{bytes:e})=>{const i=[...t];i.splice(Cd,e.length,...e);const r=vs(i),s=bs([7,...ci,0,170,0,0,...Od,0,0,...i,r&255,r>>8,0,0,0],[0,3,1]),n=s.slice(1).some(({data:a})=>ci.every((o,l)=>a[l+1]===o));return t.length===jg&&t.some(a=>a)&&!n?s:null},iw=t=>{const e=t.slice(zg,Jo);return t.length===Kg&&Od.every((i,r)=>t[8+r]===i)&&e.some(i=>i)&&vs(e)===(t[Jo]|t[132]<<8)?e:null},rw=t=>t.slice(Yg),sw=t=>{const e=t.slice(Cd,116),i=e[0]|e[1]<<8,r=e[2]|e[3]<<8;return i>=5&&i<=3e3&&r>=300&&r<=6e3?{bytes:e,weakFlux:t[67]}:null},Dn=me+270930001,nw=4,aw=3e3,ow=class{constructor(){this.G=null}receive({data:t,id:e},i){const r=t[nw];e===Dn&&t.length===8&&r<=100&&(this.G={time:i,value:r})}value(t){return this.G&&t-this.G.time<=aw?this.G.value:null}},Nd=[0,1,2,3,4,5,6,7,8,9,11,12,13,14,15,16,17,18,19,20,21,22,23,24,27,31],lw=[1,2,3,7,13,14,18,19,20,21,22,24,31],hw=t=>lw.includes(t),_d=t=>Array.from({length:32},(e,i)=>i).filter(e=>t>>>e&1),cw=0,Fi=t=>_d(t).filter(e=>e!==cw),dw=class{constructor(){this.ri=new Map}add(t,e){const i=Fi(t);this.end();for(const r of i){const s=this.ri.get(r)?.first??e;this.ri.set(r,{active:!0,bit:r,first:s,last:e})}}clear(){this.ri.clear()}end(){for(const[t,e]of this.ri)e.active&&this.ri.set(t,{...e,active:!1})}records(){return[...this.ri.values()].sort((t,e)=>+e.active-+t.active||e.last-t.last||t.bit-e.bit)}},uw=[{id:"reverse",bit:4},{id:"park",bit:8},{id:"brake",bit:16},{id:"lock",bit:32},{id:"sideStand",bit:64},{id:"regen",bit:128}],Jr=t=>uw.filter(({bit:e})=>t&e).map(({id:e})=>e),pw=["throttleLowProtect","throttleStart","throttleEnd","throttleHighProtect"],fw=.3,mw=.3,gw=.2,ww=.3,vw=.25,bw=.15,yw=.05,Fn=.1,kw=.2,Zo=.6,Tw=1,Sw=.3,xw=2,Ew=20,Aw=40,Rw=.47,Cw=t=>t.filter(e=>e.trim()).map(e=>ws(e,3)),tl=t=>t.length>0&&Math.max(...t)-Math.min(...t)>Sw,Aa=({closed:t,open:e,supply:i})=>({closedMax:Math.max(...t),closedMin:Math.min(...t),openMax:Math.max(...e),openMin:Math.min(...e),top:(i??0)-bw}),Md=t=>{const{closedMax:e,closedMin:i,openMax:r,openMin:s,top:n}=Aa(t),a=Math.max(vw,i-fw);return{throttleLowProtect:a,throttleStart:Math.max(e+mw,a+Rw),throttleEnd:s-gw,throttleHighProtect:Math.min(n,r+ww)}},Ow=t=>{const{closed:e,open:i,supply:r}=t;if(e.length<xw||!i.length||r===null)return"missing";if([...e,...i].some(h=>h<0||h>5.5)||r<3||r>5.5)return"voltage";const{closedMax:s,closedMin:n,openMax:a,openMin:o}=Aa(t);if(s>=o)return"swapped";const l=Md(t);return n-l.throttleLowProtect<Fn?"lowClosed":l.throttleHighProtect-a<Fn?"highOpen":l.throttleEnd-l.throttleStart<Tw?"range":null},Iw=(t,e,i)=>{const{closedMax:r,closedMin:s,openMax:n,openMin:a,top:o}=Aa(i),[l,h]={throttleLowProtect:[s-e,"faults"],throttleStart:[e-r,"creeps"],throttleEnd:[a-e,"never"],throttleHighProtect:[e-n,"faults"]}[t],c=t==="throttleStart";return l<=0?h:t==="throttleLowProtect"&&e<.2||t==="throttleHighProtect"&&e>o+yw?"unnoticed":l<(c?kw:Fn)?"tight":l>Zo&&c?"late":l>Zo&&t==="throttleEnd"?"early":"fits"},Pd=(t,e)=>e-t>=Ew,Ld=(t,e)=>e-t>=Aw,Nw=(t,e)=>{const{parse:i,show:r}=us.throttle,s=Md(t),n=pw.map(d=>{const p=e?L(e,A[d]):null,f=i(s[d]),g=p===null?null:Number(r(p));return{field:d,now:g,raw:p,suggested:Number(r(f)),suggestedRaw:f,verdict:g===null?null:Iw(d,g,t)}}),[a,o,l]=n,h=d=>d.raw===null||d.verdict!=="fits"?d.suggestedRaw:d.raw,c=d=>{d.verdict==="fits"&&(d.verdict="close")};for(let d=0;d<2;d+=1)Pd(h(a),h(o))||[a,o].forEach(c),Ld(h(o),h(l))||[o,l].forEach(c);return n.map(({field:d,now:p,suggested:f,verdict:g})=>({field:d,now:p,suggested:f,verdict:g}))},Ra=[{current:10,rpm:350,throttle:5},{current:15,rpm:700,throttle:10},{current:30,rpm:1400,throttle:20},{current:45,rpm:2e3,throttle:30}],_w=5e3;var Ca=2;var Oa=85,Mw=64,ni=10,Ia=11,Na=13,Zr=128,$d=7,Pw=7,Lw=0,_a=102,Dd=103,Ma=104,$w=105,ts=(t,e)=>t[e]*256+t[e+1],Dw=t=>{if(!Tt(t))return{id:"unread"};const[e,i,r,s]=[Ma,_a,Dd,$w].map(o=>t[o]);if(e<5||!Pd(e,i)||!Ld(i,r)||s<=r)return{id:"throttle"};const n=ts(t,13),a=ts(t,15);return n<500||n>4e3||a<10||a>1e3?{id:"calibration"}:null},Fw=t=>Math.round((t[Ma]+t[_a])*Zr/2),Fd=(t,e)=>{const i=t[_a]*Zr;return e>0?Math.floor(i+(t[Dd]*Zr-i)*e/100):Fw(t)},el=({rpm:t,second:e},i)=>Math.abs(t)>i.rpm?{id:"speed",values:{limit:i.rpm,rpm:t}}:Math.abs(e)>i.current?{id:"current",values:{current:e,limit:i.current}}:null,Pa=t=>ma(t,yt.BATTERY),Uw=({gear:t})=>t===2?2:1,Ud=t=>[1,2].includes(t&-65),Bw=(t,e,i,r)=>{const s=Pa(t),n=Fd(t,r);return s[ni]=Oa,s[Ia]=n>>8,s[12]=n&255,s[Na]=e|(i==="reverse"?Mw:0),s},Vw=(t,e,i)=>{const r=Pa(e);if(st(t)===st(r))return!0;const s=t[Ia]*256+t[12],n=t[Na],a=Uint8Array.from(t);return a.set(r.slice(ni,14),ni),st(a)===st(r)&&t[ni]===Oa&&Ud(n)&&s>e[Ma]*Zr&&s<=Fd(e,i.throttle)},Hw=t=>{const e=t[Na],i=Uint8Array.from(t);return i.set([170,0,0,yt.BATTERY],ni),t[ni]===Oa&&Ud(e)&&ga(i)?{bits:e,throttle:t[Ia]*256+t[12]}:null},Bd=class extends m{constructor(t){super("unanswered",t)}},Vd=Symbol("remote"),Hd=class{#t;#e;constructor(t,e,i){if(t!==Vd)throw new Error("REV_4801 Not approved");this.#t=e,this.#e=i}static take(t,e){const i=t.#t;if(t.#t=null,!i)throw new Error("REV_4802 It was sent already");if(t.#e!==null&&e-t.#e>100)throw new Error("REV_4803 It is too late for this throttle");return i}},Un=({status:t})=>t===Pw,_r=({flags:t,rpm:e,status:i})=>Jr(t).some(r=>r==="brake"||r==="regen")&&i===Lw&&Math.abs(e)<=Ca,Ww=(t,e)=>{const i=Fi(e.faults);if(i.some(n=>n!==$d)||Un(e))return{faults:i,id:"fault"};if(Math.abs(e.rpm)>Ca)return{id:"moving",values:{rpm:e.rpm}};if(_r(e))return{id:"brake"};const[r,s]=[ts(t,11)/10,ts(t,2)/10];return e.first<=r||e.first>=s?{id:"battery",values:{voltage:e.first}}:null},br=["taking","ready","running"],Gw=class{constructor(t,e,i){this.me=t,this._r=e,this.changesGear=!1,this.live=null,this.mayTurn=!1,this.percent=0,this.phase="watching",this.reason=null,this.wa=-1/0,this.Mr="forward",this.Fs=1,this.va=!0,this.Us=-1/0,this.ba=null,this.Pr=null,this.Di=0,this.Fi=[],this.ya=!1,this.Pt=i,this.ka=i,this.si=i,this.Ta=i,this.Bs=this.Sa(e);const r=Dw(t);r&&this.stop(r,i)}get isStanding(){return this.Di>=3}answer(t,e){if(this.live=t,this.Pt=e,this.Di=Math.abs(t.rpm)<=Ca?this.Di+1:0,this.phase==="watching"){const i=Ww(this.me,t);i?this.stop(i,e):this.isStanding&&(this.Fs=Uw(t),this.changesGear=this.Fs!==t.gear,this.ya=Jr(t.flags).includes("park"),this.ht("taking",e))}else if(br.includes(this.phase)){_r(t)&&(this.wa=e);const i=this.nt(t);i&&this.stop(i,e)}else this.phase==="coasting"&&this.isStanding&&this.ht("done",e)}changeLimits(t){return this.Sa(t),this.phase!=="ready"?!1:(this.Bs=t,!0)}press(t,e){return this.phase==="running"&&t!==this.Mr&&this.stop({id:"otherButton"},e),this.phase!=="ready"||t!==this.Mr&&!this.isStanding||el(this.live,this.Bs)?!1:(this._r=this.Bs,this.Mr=t,this.ht("running",e),!0)}release(t){this.phase==="running"&&this.ht("ready",t)}sent(t){this.Us=t,this.si=Math.max(this.si,t+100)}stop(t,e){br.includes(this.phase)?(this.reason=t,this.Fi=["released",...new Array(5).fill("local")],this.ht("stopping",e)):this.phase==="watching"&&(this.reason=t,this.ht("done",e))}tick(t,e){const i=Math.max(t-this.ka,e-(this.ba??e));this.ka=t,this.ba=e;const r=this.Pr?Math.max(t-this.Pr.now,e-this.Pr.wall):0;if(this.sh(t,i,r),this.phase==="done"||t<this.si)return null;if(this.Us=t,this.Pr={now:t,wall:e},this.si=t+200,this.phase==="stopping"){this.Fi[0]==="released"&&r>420&&this.Fi.shift();const s=this.Fi.shift();return this.si=t+100,this.Fi.length||(this.Di=0,this.ht("coasting",t)),this.ni(s==="released",0,t)}return this.ni(br.includes(this.phase),this.percent,t)}sh(t,e,i){const r=t-this.Ta,s=t-this.Pt;if(br.includes(this.phase)||this.phase==="watching"){const n=this.phase!=="watching"&&i>420;if(e>400||n){const a=Math.round(Math.max(e,n?i:0));this.stop({id:"paused",values:{ms:a}},t)}else s>700&&this.stop({id:"answer"},t)}(this.phase==="stopping"||this.phase==="coasting")&&e>2e3?(this.mayTurn=!0,this.ht("done",t)):this.phase==="taking"?this.nh(t,r):this.phase==="ready"&&r>6e4?this.stop({id:"idle"},t):this.phase==="running"?this.percent=this._r.throttle*Math.min(1,r/_w):this.phase==="coasting"&&(r>2e4||s>3*700)&&(this.mayTurn=!0,this.ht("done",t))}Sa(t){if(!Ra.includes(t))throw new Error("REV_4805 Unknown limits");return t}ht(t,e){this.phase=t,this.Ta=e,this.percent=0,this.si=Math.max(e,this.Us+100)}nh(t,e){const i=this.live;e<1e3||(this.ya&&Jr(i.flags).includes("park")?this.stop({id:"notTaken"},t):!Un(i)&&t-this.wa>=1e3?this.ht("ready",t):e>2e3&&this.stop(_r(i)?{id:"brake"}:{faults:Fi(i.faults),id:"fault"},t))}ni(t,e,i){const r=t?Bw(this.me,this.Fs,this.Mr,e):Pa(this.me);if(!Vw(r,this.me,this._r))throw new Error(`REV_4804 Refused ${st(r)}`);return new Hd(Vd,r,e>0?i:null)}nt(t){const e=Fi(t.faults);if(e.some(i=>i!==$d))return{faults:e,id:"fault"};if(this.phase!=="taking"){if(_r(t))return{id:"brake"};if(this.va&&=e.length>0,Un(t)||e.length&&!this.va)return{faults:e,id:"fault"}}else if(this.Di===0)return{id:"moving",values:{rpm:t.rpm}};return el(t,this._r)}},qw=1,jw=2,ie=1024,ai=(t,e,i,r)=>{const s=[...i,...new Array(e-i.length).fill(r)],n=vs(s);return[e===1024?jw:qw,t,~t&255,...s,n&255,n>>8]},Wd=class{constructor(t){this.Vs=t,this.gt=[],this.Lt=()=>{}}add(t){t.length&&(this.gt.push(...t),this.Lt())}clear(){this.gt=[]}get isEmpty(){return!this.gt.length}async next(t){return this.gt.length||await Promise.race([new Promise(e=>this.Lt=e),this.Vs(t)]),this.gt.shift()??null}},Zs=8,Bn=56*ie,zw=255,Kw=3,Yw=10,He=t=>Array.from({length:Math.ceil(t.length/Zs)},(e,i)=>({data:Array.from({length:Zs},(r,s)=>t[i*Zs+s]??0),id:xa,pause:0})),Xw=He([6,85,170,170]),Qw=[...He([24]),...He([24])],Jw=ai(0,128,[170,Bn&255,Bn>>8,...Array(59).fill(0)],26),Gd=He([4]),Zw=He(ai(0,128,[],0)),tv=t=>{const e=t.bytes();return[He(Jw),...Array.from({length:Bn/ie},(i,r)=>He(ai(r+1,ie,[...e.slice(r*ie,(r+1)*ie)],zw))),Gd]},Ie={answer:3e3,quiet:300,noise:5e3,start:1e4,recover:3e4},ev=class{constructor(t,e,i){this.w=e,this.Lr=i,this.Rt=new Wd(e.pause),this.xa=tv(t)}async run(){const t=this.w.answers.subscribe(e=>this.Rt.add(Uint8Array.of(e)));try{await this.Mt();for(let e=1;;e+=1){const i=await this.ah();if(i!==null)return i;if(e===Yw)throw new m("firmwareStopped","REV_4822 It did not take the file");this.w.log("sending the file again"),await this.$r()}}finally{t.unsubscribe()}}async Mt(){this.Lr.started();const{reached:t,written:e}=this.w.send(Xw);if(await e,!await t)throw new m("firmwareNotSent","REV_4820 Nothing was sent");if(!await this.oh())throw new m("firmwareNoStart","REV_4821 It asks for no file")}async oh(){const t=v()+Ie.start;let e=!1;for(;;){const i=await this.Rt.next(Math.max(0,t-v()));if(i===null||i===67&&e)return i!==null;e||=i===6||i===67}}async ah(){this.Lr.progress(0);for(const[t,e]of this.xa.entries()){const i=await this.Ea(e);if(i!==6)return this.w.log(`part ${t}: answer ${i}`),null;this.Lr.progress((t+1)/(this.xa.length+1))}return this.ge()}async ge(){let t=await this.Ea(Zw);return t===6&&(await this.b(Gd),t=await this.Me()),t===null||t===68?(this.Lr.progress(1),t===68):(this.w.log(`the end: answer ${t}`),null)}async Ea(t){for(let e=1;;e+=1){this.Rt.clear(),await this.b(t,()=>this.Rt.isEmpty);const i=await this.Me();if(i===21&&e>1)return 6;if(i!==67||e===Kw)return i;if(!await this.Dr())return 69;this.w.log("sending a part again")}}async Dr(){const t=v()+Ie.noise;let e=!0;for(;;){const i=v(),r=await this.Rt.next(Ie.quiet),s=v();if(e&&=r!==24&&r!==69,r===null||s-i>=Ie.quiet||s>t)return e}}async b(t,e){const{reached:i,written:r}=this.w.send(t,e);await r,await i||await this.w.check()}async Me(){let t=!1;for(;;){const e=await this.Rt.next(Ie.answer);if(e!==67||t)return e;t=!0}}async $r(){this.Rt.clear(),await this.Aa(Ie.recover),await this.b(Qw),await this.Aa(Ie.start)}async Aa(t){if(!await this.lh(t))throw new m("firmwareStopped","REV_4823 It does not ask for the file any more");await this.Dr()}async lh(t){const e=v()+t;for(;;){const i=await this.Rt.next(Math.max(0,e-v()));if(i===67||i===null)return i===67}}},iv=(t,e,i)=>new ev(t,e,i).run(),il={first:Ea.LIVE,frames:3},rl={live:il,read:{first:Ea.SETTINGS,frames:17},remote:il},sl=({kind:t})=>t==="restart"||t==="write",nl=class Bt{static{this.timing={answer:1500,late:100,other:1500,quiet:800,remote:300,storing:3500,write:3e3}}constructor(e){this.b=e,this.X=null,this.Ra=-1/0,this.ai=new Map,this.At=Promise.resolve(),this.Ui=v()+Bt.timing.quiet,this.Fr=v()+Bt.timing.storing,this.V=null}async forget(){await this.At,this.X=null}get canWrite(){return!!this.X}ask(e){const i=JSON.stringify(e),r=this.ai.get(i);if(r)return r;let s=c=>{};const n=new Promise(c=>s=c),a=v(),o=this.At.then(()=>this.ne(e,s,a)).finally(()=>this.ai.delete(i)),l=Promise.race([n,o.then(()=>{})]),h={answer:o,written:l};return this.ai.set(i,h),this.At=o.catch(()=>{}),l.catch(()=>{}),h}alone(e){const i=this.At.then(async()=>{if(!await this.Ca(!0))return null;try{return await e()}finally{this.X=null,this.Ui=v()+Bt.timing.quiet}});return this.At=i.catch(()=>{}),i}receive({data:e,id:i,isOwn:r}){const s=this.V;if(i===1022)s&&e.length===8&&this.hh(s,[...e]);else if(i===1023){const n=s?.frames[s.seen]?.data;if(r&&n?.join()===e.join()){s.seen+=1,s.progress();return}this.Fr=v()+Bt.timing.storing,r||(this.Ra=v()+Bt.timing.other,s?.finish("otherAdapter"))}}hh(e,i){const{finish:r,frames:s,kind:n,received:a,seen:o}=e,l=o===s.length;if(n==="write")i[0]===170&&o>0?r("refused"):i[0]===85&&l&&r("ok");else if(n==="restart")l&&i[0]===Ea.RESTART&&i[1]===85&&r("ok");else if(l&&(a.length||Xg(i,rl[n].first))){const h=rl[n].frames*8;a.length<h&&(a.push(...i),e.progress()),a.length===h&&r("ok")}}ch(e){const i=this.X;switch(e.kind){case"live":return i&&Zg(e.value,i);case"read":return Qg();case"remote":return i&&tw(e,i);case"restart":return Jg();case"write":return i&&ew(e.settings,i)}}Oa({kind:e},i){const r=v();return e==="remote"&&(r<this.Ui||r>i+Bt.timing.late)}async Ca(e){for(;;){const i=e?Math.max(this.Ui,this.Fr):this.Ui;if(await rt(Math.max(0,i-v())),v()<this.Ra)return!1;if(!e||v()>=this.Fr)return!0}}async ne(e,i,r){if(this.Oa(e,r))return{data:[],result:"notSent"};if(!await this.Ca(sl(e)))return{data:[],result:"otherAdapter"};if(this.Oa(e,r))return{data:[],result:"notSent"};const s=this.ch(e);if(!s)return{data:[],result:"notSent"};let n={data:[],result:"notAnswered"};try{const{received:a,result:o}=await this.dh(e,s,i);n=this.uh(e,o,a)}finally{this.ph(e,s,n)}return n}async dh(e,i,r){const{answer:s,remote:n,write:a}=Bt.timing,o={live:s,read:s,restart:s,remote:n,write:a};let l,h=!1,c=f=>{};const d=new Promise(f=>c=f),p={finish:c,frames:i,kind:e.kind,progress:()=>{h&&(clearTimeout(l),l=setTimeout(()=>c(p.received.length?"damaged":"notAnswered"),o[e.kind]))},received:[],seen:0};this.V=p;try{const{reached:f,written:g}=this.b(i);r(g),await g;const w=Math.max(await f,p.seen);return w<i.length&&c(w?"incomplete":"notSent"),h=!0,p.progress(),{received:p.received,result:await d}}finally{clearTimeout(l),this.V=null}}uh(e,i,r){if(sl(e)&&i==="otherAdapter")return{data:[],result:"notAnswered"};if(i!=="ok")return{data:[],result:i};if(e.kind==="live"||e.kind==="remote")return{data:rw(r),result:i};if(e.kind==="read"){const s=iw(r);return s?{data:s,result:i}:{data:[],result:"damaged"}}return{data:[],result:i}}ph(e,i,{data:r,result:s}){const n=v();i.length>1&&s!=="ok"&&(this.Ui=n+Bt.timing.quiet),e.kind==="read"&&s==="ok"&&(this.X=sw(r)),e.kind==="write"&&(s!=="notSent"&&s!=="refused"&&(this.Fr=n+Bt.timing.storing),s==="ok"?this.X&&={...this.X,weakFlux:e.settings[67]}:s==="notAnswered"&&(this.X=null))}},rv=[{first:qg-Math.max(...[...Ji].map(Ln)),last:xa},{first:Dn,last:Dn}],sv=17,nv=129,tn=(t,e)=>st(t)===st(e),al=[13,89,66],ol=t=>new Bd(`REV_6337 Remote control: ${t}`),av=t=>{const e=[192,20,...t];return Uint8Array.of(...e,e.reduce((i,r)=>i^r,0),13)},ov=class{constructor(t,e,i){this.ot=t,this.Z=e,this.q=i,this.Ia=new ow,this.Na=new WeakSet,this.Hs=Ln("A"),this.Wt=[],this.Ws=!1,this.ne=new nl(r=>t.send(r.map(s=>({...s,id:s.id-this.Hs})))),t.packets.subscribe(({frames:r})=>r.forEach(s=>this.fh(s)))}get batteryLevel(){return this.Ia.value(v())}close(){this.ot.close()}hearAll(t){this.ot.hearAll(t)}get hint(){return this.ot.hint.asObservable()}leave(){return this.ot.leave()}get packets(){return this.ot.packets.pipe(jt(t=>this.Ws?{...t,frames:t.frames.filter(e=>!e.isOwn||e.id!==1023)}:t))}start(){return this.ot.start(250,rv)}async useChannel(t){await this.ne.forget(),this.Wt=[],this.Hs=Ln(t)}async checkWrite(){if(!this.ne.canWrite&&this.ot.hint.value!=="busFailed")throw new m("bridgeReadFirst","REV_6313 Nothing was read on this connection");await this.ot.checkSend(sv)}async send(t){const e=t.slice(2,22),i=Hw(e);tn(e,fa())?await this._a({kind:"read"},r=>{const s=Gm(r);for(let n=7;n>0;n-=1){const a=(n-1)*17;this.Bi([5,82,n,...s.slice(a,a+17)])}}):ga(e)?await this._a({kind:"live",value:e[13]},r=>this.Bi([...al,...r])):i?await this.lt(i):tn(e,Zc())?await this.Vi():await this.mh(e)}async updateFirmware(t,e){const{packets:i,signal:r}=this.ot;await this.ot.checkSend(nv);const s=await this.ne.alone(()=>(this.Ws=!0,iv(t,{answers:i.pipe(la(({frames:n})=>n),hs(n=>n.id===1022&&n.data.length>0),jt(n=>n.data[0])),check:()=>this.ot.checkSend(1),log:n=>this.q(`FIRMWARE ${n}`),pause:n=>Ht(r,rt(n)),send:(n,a)=>this.ot.send(n,a)},e).finally(()=>this.Ws=!1)));if(s===null)throw this.Gs("otherAdapter"),new m("firmwareNotSent","REV_6338 Another adapter");return s}async lt(t){const e={kind:"remote",...t},{data:i,result:r}=await q(this.ne.ask(e).answer,nl.timing.remote,()=>ol("too late"));if(this.ti(e,r),r!=="ok")throw ol(r);this.Bi([...al,...i])}async mh(t){const e=t[2],i=[...t.slice(3)],r=(e-1)*17,s=[...this.Wt.slice(0,r),...i];if(e<1||e>7||s.length!==r+17||!tn(t,td(s,e)))throw new m("bridgeUnsupported",`REV_6314 Not possible with this adapter: ${st(t)}`);this.Wt=e===7?[]:s,e===7&&await this.J(s)}async J(t){const e=await this.Ma({kind:"write",settings:qm(t)});if(e==="ok")this.Bi([13,80,78]);else{if(e==="refused")throw new m("bridgeRefused","REV_6324 Refused");if(e==="incomplete")throw new m("bridgeIncomplete","REV_6325 Incomplete");if(e!=="notAnswered")throw new m("bridgeNotSent",`REV_6326 Result ${e}`)}}async Vi(){const t=await this.Ma({kind:"restart"});if(t==="ok")this.Bi([13,254,239]);else if(t!=="notAnswered")throw new m("bridgeNotRestarted",`REV_6327 Result ${t}`)}async Ma(t){const{result:e}=await this.ne.ask(t).answer;return this.ti(t,e),e}async _a(t,e){const{answer:i,written:r}=this.ne.ask(t);return this.Na.has(i)||(this.Na.add(i),i.then(({data:s,result:n})=>{this.ti(t,n),n==="ok"&&e(s)}).catch(s=>this.q(`${t.kind}: ${s}`))),r}ti({kind:t},e){e!=="ok"&&this.q(`CAN, ${t}: ${e}`),e==="otherAdapter"?this.Gs("otherAdapter"):e==="ok"&&this.Gs(null)}Gs(t){this.ot.hint.getValue()!=="busFailed"&&!this.ot.signal.aborted&&this.ot.hint.next(t)}fh(t){const e=t.id+this.Hs;e===1022||e===1023?this.ne.receive({...t,id:e}):this.Ia.receive(t,v())}Bi(t){const e=[...t,...new Array(20-t.length).fill(0)];this.Z(av(e))}},ll=(function(t){return t.CLOSED="CLOSED",t.CONNECTED="CONNECTED",t.CONNECTING="CONNECTING",t.PENDING="PENDING",t.RECONNECTING="RECONNECTING",t})({}),hl=65504,lv=[65505],hv=[65505,65506],cv=[65280,65509,65520,"6e400001-b5a3-f393-e0a9-e50e24dcca9e"],La=t=>t.replace(/^0000([0-9a-f]{4})-0000-1000-8000-00805f9b34fb$/,"$1"),dv=t=>t.properties.notify||t.properties.indicate,uv=t=>t.properties.write||t.properties.writeWithoutResponse,pv=(t,e)=>{const{write:i,writeWithoutResponse:r}=t.properties;return i&&!r&&t.writeValueWithResponse?t.writeValueWithResponse(e):r&&!i&&t.writeValueWithoutResponse?t.writeValueWithoutResponse(e):t.writeValue(e)},en=t=>{const{properties:e}=t,i=["read","write","writeWithoutResponse","notify","indicate"].filter(r=>e[r]);return`${La(t.uuid)} (${i.join(", ")||"none"})`},cl=(t,e,i)=>e.map(r=>t.find(s=>La(s.uuid)===r.toString(16)&&i(s))).find(r=>r),dl=t=>t instanceof m&&["bridgeInUse","bridgeRecords","bridgeSilent"].includes(t.id),ys=class{constructor(){if(this.timing={connect:2e4,reconnect:3e4,retry:1e3,slept:1e3,wake:1e4},this.m=0,this.P=null,this.Pa=new j(null),this.$a=new nt,this.Ur=null,this.M=0,this.g=null,this.Hi=null,this.ei=!1,this.qs=null,this.h=u(ze),this.$t=new nt,this.Br=null,this.Z=new nt,this.oi=null,this.ae=Promise.resolve(),this.e=new j("CLOSED"),this.Vr=null,!this.supported()){this.h.event("Bluetooth not supported");return}}canPackets(){return this.$a.asObservable()}async connect(t=!1,e=null){if(this.e.getValue()!=="CLOSED")throw new m("alreadyConnected","REV_5970 Already using a Bluetooth device");const i=this.m+=1,r=()=>i!==this.m;this.e.next("PENDING");try{this.h.event(e?`Using USB: ${e.name}`:t?"Using the last Bluetooth device":"Requesting Bluetooth device");const s=e||t&&this.qs||await this.gh();return r()?!1:s?(await Or(),r()?!1:(ca("settings",s),this.g=s,this.oi=null,this.h.event(`Device selected: ${s.name}`),this.e.next("CONNECTING"),await vd(s,this.timing.retry,r,()=>this.Da(this.timing.connect,r)),this.qs=e?this.qs:s,this.e.next("CONNECTED"),!0)):(this.h.event("No Bluetooth device was chosen"),this.e.next("CLOSED"),!1)}catch(s){if(this.h.event(`Error connecting to Bluetooth device: ${s}`),r())return!1;const n=bd(s,this.g);throw this.disconnect(),n}}async disconnect(){if(this.e.getValue()==="CLOSED"){await Or();return}this.m+=1;const t=this.P,e=this.g,i=t?.leave();if(e){this.Wi();const r=()=>{this.h.event("Disconnecting from GATT server"),e.gatt.disconnect(),da("settings",e)};i?um(i.then(r)):r()}this.g=null,this.e.next("CLOSED"),await Or()}hearAll(t){this.ei=t,this.P?.hearAll(t)}hint(){return this.Pa.asObservable()}async prepareWrite(){await this.P?.checkWrite()}async updateFirmware(t,e){if(!this.P)throw new m("firmwareAdapter","REV_5971 No CAN frames");return this.P.updateFirmware(t,e)}get batteryLevel(){return this.P?.batteryLevel??null}get isBridge(){return!!this.P}async useChannel(t){await this.P?.useChannel(t)}lost(){return this.$t.asObservable()}ready(){return this.e.asObservable().pipe(jt(t=>t==="CONNECTED"))}receive(){return this.Z.asObservable()}restart(){return this.e.getValue()!=="CONNECTED"?!1:(this.h.event("Restarting the Bluetooth connection"),this.Wi(),this.g.gatt.disconnect(),this.Rr(),!0)}async sendBytes(t){const e=this.P;if(e){await e.send(Uint8Array.from(t)),this.oi=null;return}if(!this.Vr)throw new Error("REV_3159 Not connected to a device");const i=this.M;for(let r=0;r<t.length;r+=20){const s=t.slice(r,r+20);this.ae=this.ae.then(()=>this.b(s,i))}await this.ae,this.Fa(i),this.oi=null}state(){return this.e.asObservable()}supported(){return"bluetooth"in navigator}Fa(t){if(t!==this.M)throw new Error("REV_8291 Incomplete send - no longer connected")}async Da(t,e){let i=!1;if(await q(this.wh(()=>i||e()),t,()=>(i=!0,wd(this.g,"REV_1008 Connecting took too long"))),e())throw new Error("REV_4419 Disconnected while connecting");const r=this.P;r&&await this.vh(r,e),this.bh(e)}async wh(t){const e=this.g,i=e.gatt,r=()=>{if(t())throw this.g!==e&&i.disconnect(),new Error("REV_4418 Disconnected while connecting")};this.h.event("Connecting to GATT server");const s=await i.connect();r(),this.h.event("Getting service");let n;try{await this.yh(e,s);const l=await s.getPrimaryService(hl);this.h.event("Getting characteristics"),n=await l.getCharacteristics()}catch(l){if(this.h.event(`Could not reach the serial service: ${l}`),r(),$t(l)==="NotFoundError"){const h=await this.kh(e,s);if(r(),h){this.Wi(),this.P=h;return}}throw i.disconnect(),$t(l)==="NotFoundError"?new m("notAnAdapter","REV_1005 The device does not have the serial service"):l}const a=cl(n,lv,dv),o=cl(n,hv,uv);if(!a||!o)throw i.disconnect(),new m("adapterUnsupported",`REV_1006 This adapter is not supported yet, it can't ${a?"send":"receive"} in a known way: ${n.map(en).join(", ")}`);this.h.event("Starting notifications"),await Qr(a),r(),this.Wi(),this.Ur=a,this.Vr=o,this.ae=Promise.resolve(),this.Th()}async yh(t,e){const i=[`Adapter ${t.name}`];try{for(const r of await e.getPrimaryServices()){const s=await r.getCharacteristics();i.push(`Service ${La(r.uuid)}: ${s.map(en).join(", ")}`)}}catch(r){i.push(`Listing services failed: ${r}`)}i.forEach(r=>this.h.event(r))}Wi(){this.Ua(),this.Sh(),this.P?.close(),this.P=null,this.Ur=null,this.M+=1,this.Vr=null}async kh(t,e){try{const i=s=>this.h.event(s),r=t;return new ov(r instanceof Ad?new Gg(r,i):await Eg.open(e,i),s=>this.Z.next(s),i)}catch(i){return this.h.event(`Could not reach the CAN Bridge: ${i}`),null}}async vh(t,e){const i=this.g,r=()=>t.close();t.hint.subscribe(s=>this.Pa.next(s)),t.packets.subscribe(s=>this.$a.next({...s,source:t})),t.hearAll(this.ei),i.addEventListener("gattserverdisconnected",r),i.gatt.connected||r();try{await t.start()}finally{i.removeEventListener("gattserverdisconnected",r)}if(e())throw new Error("REV_4417 Disconnected while connecting")}async Rr(){const t=this.m,e=()=>t!==this.m,i=this.g;this.oi??=v()+this.timing.reconnect;const r=()=>this.oi-v();let s=!1,n=new Error("REV_1010 It dropped again");for(this.e.next("RECONNECTING");!e()&&r()>0;){try{await this.Da(r(),e),this.e.next("CONNECTED");return}catch(a){this.h.event(`Error reconnecting to Bluetooth device: ${a}`),n=a}if(dl(n))break;e()||(i.gatt.disconnect(),await rt(Math.max(0,Math.min(this.timing.retry,r())))),!e()&&!s&&r()<-this.timing.slept&&(s=!0,this.oi=v()+this.timing.wake)}e()||(this.disconnect(),this.$t.next(dl(n)?n:new m(od(i)?"cableLost":"bluetoothLost",`REV_1009 ${n}`)))}Ua(){this.Hi&&(this.h.event("Removing disconnect listener"),this.g?.removeEventListener("gattserverdisconnected",this.Hi),this.Hi=null)}Sh(){this.Br&&(this.h.event("Removing notifications listener"),this.Ur?.removeEventListener("characteristicvaluechanged",this.Br),this.Br=null)}gh(){return gd({acceptAllDevices:!0,optionalServices:[hl,cs,...cv]})}async b(t,e){this.Fa(e);const i=this.Vr;try{await pv(i,t)}catch(r){throw new Error(`REV_1007 Sending ${t.length} bytes to ${en(i)} failed: ${r}`)}}bh(t){this.Ua(),this.h.event("Setting up disconnect listener"),this.Hi=()=>{t()||(this.h.event("Bluetooth device disconnected, trying to reconnect"),this.Wi(),this.Rr())},this.g.addEventListener("gattserverdisconnected",this.Hi)}Th(){this.h.event("Setting up notifications listener");const t=e=>{const i=e.target.value;i&&this.Z.next(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))};this.Br=t,this.Ur.addEventListener("characteristicvaluechanged",t)}},qd=119,jd=[67,112,113,114,115,116,117,118],fv=[5,8,9,23],$a=t=>t.filter(e=>fv.includes(e)),yi=t=>L(t,A.brand)===15,zd=2.1,Da=t=>L(t,A.underVoltage)===zd,ks=t=>yi(t)||Da(t),Kd=(t,e)=>{if(ks(t)&&!(e&&z(e,t)))throw new m("writeFactory","REV_4732 Factory mode")},Ui=rd(Yt,qd),Ts=(t,e)=>t.flatMap((i,r)=>i===e[r]||jd.includes(r)||!ua(t,e,r)?[]:[r]),z=(t,e)=>t.length===e.length&&!Ts(t,e).length,er=(t,{bytes:e,desired:i,fields:r})=>Ss(i,t,{bytes:e,fields:r}),mv=(t,e,{bytes:i,fields:r})=>{const s=rd(r,qd);if(i.forEach(n=>s[n]|=~Ui[n]&255),!(Tt(t)&&Tt(e)&&t.every((n,a)=>!((n^e[a])&~s[a]))&&i.every(n=>(t[n]^e[n])&~Ui[n])&&sd(t,e).join()===[...r].join()))throw new Error("REV_4701 The bytes are not what was confirmed")},Yd=(t,{live:e,reads:[i,r]})=>{const{before:s,bytes:n,faults:a,fields:o}=t;if(!i||!r)throw new m("writeNoRead","REV_4702 No settings before writing");if(!z(i,r))throw new m("writeReadsDiffer","REV_4703 Two reads differ");if(!z(s,r))throw new m("writeChanged","REV_4704 Not the settings shown");if(!e)throw new m("writeNoLive","REV_4705 No live data");if(e.rpm!==0)throw new m("writeMotor",`REV_4706 Motor at ${e.rpm} RPM`);const l=$a(_d(e.faults)).find(c=>!a.includes(c));if(l!==void 0)throw new m("writeFault",`REV_4707 Fault ${l}`);if(o.includes("model")||!(o.length||n.length))throw new Error("REV_4708 Nothing that can be written");const h=er(r,t);return mv(r,h,t),Kd(h,t.factory),h},Fa=Symbol("approved"),Ua=class{#t;#e=1;constructor(t,e,i){if(t!==Fa||!Tt(e))throw new Error("REV_4709 Not approved");this.#t=Object.freeze(Om(e,i))}get isStarted(){return this.#e>1}static take(t){if(t.#e>7)throw new Error("REV_4710 Everything was sent");return t.#e+=1,td(t.#t,t.#e-1)}},gv=(t,e,{before:i,sent:r})=>{const s=Yd(t,e);if(i?.join()!==e.reads[1].join()||r.join()!==s.join())throw new m("writeNoBackup","REV_4711 The backup is not right");return new Ua(Fa,s,i)},ir=(t,e)=>e.some(i=>!Rt(t,i).bytes.some(r=>r!==101)),Ba=(t,e)=>{if(!e.length)return t;const i=[t,...e].find(jr),r=i&&!ke(e[0])&&!jr(e[0])?Rm(i,e[0]):e[0],{bytes:s,fields:n}=Rt(t,r),a=ir(t,e);return Ss(t,r,{bytes:s.filter(o=>a||o===101),fields:n})},wv=(t,e,{answers:i,bytes:r,live:s},n)=>{if(s&&s.rpm!==0)throw new m("writeMotor",`REV_4713 Motor at ${s.rpm} RPM`);if(s||i)throw new m("writeAnswers",`REV_4714 ${i} answers`);if(r)throw new m("writeNoise",`REV_4715 ${r} bytes, no answer`);if(Kd(t,n),ke(t))throw new Error("REV_4739 The CAN bus does not have everything");if(Ba(t,e).join()!==t.join())throw new Error("REV_4716 Unknown data that is not from this controller");return new Ua(Fa,t,null)},Rt=(t,e)=>({bytes:Ts(t,e).filter(i=>(t[i]^e[i])&~Ui[i]),fields:et(t,e)}),Ss=(t,e,{bytes:i,fields:r})=>r.reduce((s,n)=>Yr(t,s,A[n]),e).map((s,n)=>i.includes(n)?s&Ui[n]|t[n]&~Ui[n]:s),xs={busCurrentLimit:["batteryCurrent","higher"],sportCurrentLimit:["batteryCurrent","higher"],phaseCurrentMax:["phaseCurrent","higher"],phaseLimitCurrent:["phaseCurrent","higher"],phaseLimitTime:["phaseTime","higher"],startPhaseCurrent:["startPhaseCurrent","higher",t=>L(t,A.phaseCurrentMax)],fluxWeakening:["fluxWeakening","higher"],overvoltage:["overvoltage","higher"],underVoltage:["undervoltage","lower"],regenerativeBrakingEBS:["regeneration","higher"],reverseSpeedMax:["reverseSpeed","higher",()=>30],currentCalibration:["calibration","any"],voltageCalibration:["calibration","any"],weakFluxCalibration:["weakFlux","any"],hillDescentControlHDC:["speedLimitsOff","lower",()=>1],lowBrake:["brakeSwitch","any"],secureBoot:["secureBoot","lower"],throttleEnd:["throttleEnd","lower"],exchangeHallYellowBlue:["motorMatch","any"],exchangePhaseBlueGreen:["motorMatch","any"],hallShiftAngle:["motorMatch","any"],motorRotationReversed:["motorMatch","any"],throttleStart:["throttleStart","lower"],throttleLowProtect:["throttleProtect","lower"],throttleHighProtect:["throttleProtect","higher"],controllerTempLimit:["temperature","higher"],motorHighTemp:["temperature","higher"],motorMaxTemp:["temperature","higher"],motorOverTemp:["temperature","higher"]},vv={brand:[["brand","any"]],hillDescentControlHDC:[["speedLimitsOff","lower"],["hillDescent","higher"]],hillHoldControlHHC:[["hillHold","higher"]],phaseLimitTime:[["phaseTime","any"]],rateOfDecline:[["rateOfDecline","lower"]],sportModeTimeLimit:[["currentTimeOff","lower"]],startingTorque:[["startingTorque","higher"]],motorHighTemp:[],weakFluxCalibration:[]};var Xd=[62,63],bv=[["selfLearning","gets",[21]],["reversePort","gets",[30]],["limpHomePort","gets",[8,25,26,29,64,66]],["temperaturePort","loses",[37,51,52]],["safetyPort","any",[11,15,19,27,40,41,62]],["powerPort","any",[38,39]],["directionPort","any",[42,44,45]],["throttlePort","gets",Xd],["interlockPort","loses",[16,29,49,55,57,60,64,66,67]]],yv=120;var Va=(t,e,i)=>{const[,r,s]=/^port(.*)(Fud|Io|La|Program|Sw)$/.exec(i),n=A[`port${r}Program`],a=L(t,n),o=L(e,n),l=bv.filter(([,h,c])=>h!=="gets"&&c.includes(a)||h!=="loses"&&c.includes(o)).map(([h])=>h);return s==="Program"&&o>=yv&&o!==127&&l.push("canId"),s==="Io"&&L(e,A[i])&&l.push("outputPort"),l},Vn=(t,e)=>{const i=L(t,A[e]);return e==="phaseLimitTime"&&i===0?1/0:i},Ha=(t,e)=>{const[i,r,s]=xs[e]??[];if(i&&s){const n=Vn(t,e)-s(t);return(r==="lower"?-n:n)>0?[i]:[]}return e.endsWith("Program")&&Xd.includes(L(t,A[e]))?["throttlePort"]:[]},kv=(t,e)=>{if(e.startsWith("port"))return Va(t,t,e).filter(s=>s!=="temperaturePort"&&s!=="interlockPort");const[i,,r]=xs[e]??[];return i&&(!r||Ha(t,e).length)?[i]:[]},Hn=(t,e,i)=>{const r=Vn(t,i),s=Vn(e,i);if(r===s)return[];if(i.startsWith("port"))return Va(t,e,i);if(i==="phaseCurrentMax"&&s<r&&s<L(e,A.startPhaseCurrent))return["startPhaseCurrent"];const[n,a,o]=xs[i]??[];return!n||o&&!Ha(e,i).length?[]:a==="any"||a==="higher"==s>r?[n]:[]},Tv=(t,e)=>e==="any"||A[t].type==="number"?e:e==="higher"?"on":"off",Sv=["directionPort","interlockPort","limpHomePort","powerPort","reversePort","safetyPort"],xv=(t,e)=>{if(e.startsWith("port"))return Va(t,t,e).filter(s=>e.endsWith("Program")||e.endsWith("La")&&Sv.includes(s)).map(s=>({risk:s,when:"any"}));if(e==="brand"&&!yi(t))return[];const[i,r]=xs[e]??[];return(vv[e]??(i&&r?[[i,r]]:[])).map(([s,n])=>({risk:s,when:Tv(e,n)}))},ul="portPd15Program",Qd=t=>"ABCDEFGH"[127-t]??null,rr=t=>Qd(L(t,A.portPd15Program))??"A",Ev=t=>ms(t)?Ji[t[101]&7]:null,Av=t=>t.filter(e=>rr(e)==="A").map(e=>L(e,A.portPd15Program)).find(e=>ds[e])??127,pl=t=>t instanceof m?t:new m("sendFailed",`REV_4044 Sending failed: ${t}`),fl=()=>new m("sendStuck","REV_4043 Sending did not finish in time"),Rv=class{constructor(t,e,i=(r,s,n)=>n()){this.Ct=t,this.li=e,this.xh=i,this.I=new AbortController,this.At=Promise.resolve(),this.I.abort(new Error("REV_4041 Not connected"))}begin(){return this.end(),this.I=new AbortController,this.I.signal}end(){this.I.abort(new m("disconnected","REV_4042 Disconnected"))}exclusive(t,e=!1){const{signal:i}=this.I,r=()=>(i.throwIfAborted(),Ht(i,this.xh(e,i,async()=>(i.throwIfAborted(),t(this.Eh(i)))))),s=this.At.then(r);return this.At=s.catch(()=>{}),s}Eh(t){return{cancelFirmware:(e,i)=>this.De(t,i,()=>this.Ct.cancelFirmware(e)),pause:e=>this.Vs(t,e),quiet:e=>this.Dr(t,e),request:(e,i,r)=>this.Ah(t,e,i,r),sendAdapterChannel:(e,i)=>this.De(t,i,()=>this.Ct.sendAdapterChannel(e,this.li)),sendAdapterRestart:e=>this.De(t,e,()=>this.Ct.sendAdapterRestart(this.li)),sendFirmware:(e,i)=>this.De(t,i,()=>this.Ct.sendFirmware(e)),sendPage:(e,i)=>this.De(t,i,()=>this.Ct.sendPage(e,this.li)),sendRemote:(e,i)=>this.De(t,i,()=>this.Ct.sendRemote(e,this.li)),sendRestart:e=>this.De(t,e,()=>this.Ct.sendRestart(this.li)),updateFirmware:async(e,i)=>{if(!this.Ct.updateFirmware)throw new m("firmwareAdapter","REV_4045 No CAN frames");return Ht(t,this.Ct.updateFirmware(e,i))}}}async Vs(t,e){let i;try{await Ht(t,new Promise(r=>i=setTimeout(r,e)))}finally{clearTimeout(i)}}async Dr(t,e){let i=()=>{};const r=new Promise(o=>i=o),s=setTimeout(i,e*10);let n=setTimeout(i,e);const a=this.Ct.messages.subscribe(()=>{clearTimeout(n),n=setTimeout(i,e)});try{await Ht(t,r)}finally{clearTimeout(s),clearTimeout(n),a.unsubscribe()}}async Ah(t,e,i,r){t.throwIfAborted();let s=c=>{},n=c=>{},a=!1;const o=new Promise((c,d)=>{s=c,n=d}),l=this.Ct.messages.subscribe(c=>{r(c)&&s(!0)}),h=setTimeout(()=>a?s(!1):n(fl()),i);try{return this.li(e),this.Ct.send(e).then(()=>a=!0,c=>n(pl(c))),await Ht(t,o)}finally{clearTimeout(h),l.unsubscribe()}}async De(t,e,i){t.throwIfAborted();const r=i().catch(s=>{throw pl(s)});return Ht(t,q(r,e,fl))}},ml=4,Cv=26,Ov="votol.bin",Wn=t=>[...t].map(e=>e.charCodeAt(0)),Iv=[201,20,2,...Wn("BLOOD"),...new Array(14).fill(0),149,13],Nv=t=>{const e=[];for(let i=0,r=1;i<t.length+ie;i+=ie,r+=1)e.push(ai(r,ie,[...t.slice(i,i+ie)],Cv));return[Iv,ai(0,128,[...Wn(Ov),0,...Wn(`${t.length}`)],0),...e,[4],[4],ai(0,128,[],0)]},Gn=class{#t;#e=0;#i=!1;constructor(t){this.#t=Nv(t.bytes())}get count(){return this.#t.length}get isAtLastPiece(){return this.#e===this.#t.length-ml-1}get isCommitted(){return this.#e>=this.#t.length-ml}get isComplete(){return this.#e===this.#t.length}static take(t){if(t.isComplete||t.#i)throw new Error("REV_4805 Everything was sent");return t.#e+=1,Uint8Array.from(t.#t[t.#e-1])}static cancel(t){if(t.isCommitted||t.#i)throw new Error("REV_4806 Too late to cancel");return t.#i=!0,Uint8Array.of(24,24)}},_v=async(t,e,{committed:i,isCancelled:r,progress:s,timeout:n})=>{const a=new Wd(e.pause),o=e.raw.subscribe(g=>a.add(g));let l=!1,h=0;const c=async()=>{await e.cancel(t),await a.next(n)},d=async()=>{await e.send(t),h+=1,s(h/t.count)},p=async g=>{const w=performance.now()+n;let k;do k=await a.next(Math.max(0,w-performance.now()));while(k!==null&&(g===67?k!==67:k===67));return k},f=async g=>{const w=await p(g);if(w!==g)throw new m("firmwareRefused",`REV_4807 Part ${h} of ${t.count}, answer ${w}`)};try{if(await d(),await p(67)===null)throw new m("firmwareBusy","REV_4813 No answer");for(l=!0;!t.isComplete;){if(!t.isCommitted&&r())return await c(),!1;t.isAtLastPiece&&i(),await d(),await f(6),h===2&&await f(67)}return await f(68),!0}catch(g){throw l&&!t.isCommitted&&await c().catch(()=>{}),g}finally{o.unsubscribe()}},Mv=(function(t){return t.CLOSED="CLOSED",t.OPEN="OPEN",t})({}),Jd=class{constructor(){this.Hr=null,this.h=u(ze),this.oe=[],this.e=new j("CLOSED"),this.Ba=new nt,this.Wr=null}listen(){return this.Ba.asObservable()}open(t){if(this.Hr!==t&&this.e.getValue()==="OPEN")throw new Error("REV_1140 Interface already open");this.Wr?.unsubscribe(),this.Va(),this.Hr=t,this.Wr=new ye,this.Wr.add(t.receive().subscribe(e=>this.Rh(e))),this.Wr.add(t.ready().subscribe(e=>{this.Va(),this.e.next(e?"OPEN":"CLOSED")}))}async sendMessage(t){if(!ga(t))throw new Error(`REV_2549 Refused to send ${st(t)}`);await this.b(t)}async sendRemote(t,e){this.Gi();const i=Hd.take(t,performance.now());e(i.slice()),await this.b(i)}async sendPage(t,e){this.Gi();const i=Ua.take(t);e(i.slice()),await this.b(i)}async sendFirmware(t){await this.Gr().sendBytes(Gn.take(t))}async cancelFirmware(t){await this.Gr().sendBytes(Gn.cancel(t))}async sendAdapterRestart(t){this.Gr();const e=Im();t(e.slice()),await this.b(e)}async sendAdapterChannel(t,e){this.Gr();const i=Nm(t);e(i.slice()),await this.b(i)}async sendRestart(t){this.Gi();const e=Zc();t(e.slice()),await this.b(e)}state(){return this.e.asObservable()}Gr(){const t=this.Gi();if(!t.isBlueAdapter?.())throw new m("firmwareAdapter","REV_4808 Not the adapter");return t}Gi(){if(!this.Hr||this.e.getValue()!=="OPEN")throw new Error("REV_9082 Interface not open");return this.Hr}Ha(){const t=this.oe.indexOf(192),e=this.oe.splice(0,t<0?this.oe.length:t);e.length&&this.h.log(`Discarding bytes: ${st(e)}`)}Va(){this.oe.length=0}Ch(t){if(t[1]!==20)return"Length mismatch";if(t[23]!==13)return"End byte mismatch";let e=0;for(let i=0;i<22;i+=1)e^=t[i];return e!==t[22]?`Checksum ${st([e])} mismatch`:!1}Rh(t){for(this.oe.push(...t),this.Ha();this.oe.length>=24;){const e=this.oe.slice(0,24),i=this.Ch(e);i?(this.h.log(`Skipping only first byte - ${i}: ${st(e)}`),this.oe.shift()):(this.oe.splice(0,24),this.Ba.next(e.slice(2,22))),this.Ha()}}async b(t){const e=this.Gi();if(t.length!==20)throw new Error("REV_2548 Message must be 20 bytes");const i=new Uint8Array(24);i[0]=201,i[1]=20,i.set(t,2);let r=0;for(let s=0;s<22;s+=1)r^=i[s];i[22]=r,i[23]=13,await e.sendBytes(i)}},gl="controllerCapture",rn=5e3,Pv=5e3,Lv=2e3,$v=t=>t.slice(0,Lv).replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g,e=>`\\u${e.charCodeAt(0).toString(16).padStart(4,"0")}`),le=class{constructor(){this.Wa=0,this.bt=[],this.Ga=new nt,this.qa=!1,this.Ir=0;try{const t=localStorage.getItem(gl);this.bt=t?t.split(`
`):[]}catch{}}clear(){this.bt=[],this.E()}data(t,e){this.Ga.next({bytes:e,kind:t}),this.za(t,e),v()-this.Wa>Pv&&this.E()}messages(){return this.Ga.asObservable()}note(t){this.za("NOTE",t),this.E()}text(){return this.bt.join(`
`)}za(t,e){(!this.qa||!this.bt.length)&&(this.qa=!0,this.Ir=v(),this.bt.push(`# Revvia problem report, times in ms since ${new Date().toISOString()}`)),this.bt.push(`${v()-this.Ir} ${t} ${$v(e)}`),this.bt.length>rn&&this.Oh()}Oh(){let t=this.bt.length-rn*.8;this.bt=this.bt.filter(e=>t<=0||!/^\d+ [RT]X /.test(e)||!t--),this.bt.length>rn*.8&&(this.bt=this.bt.slice(-4e3))}E(){this.Wa=v();try{localStorage.setItem(gl,this.text())}catch{}}},sn=[..."AT+PIN"].map(t=>t.charCodeAt(0)),Dv=42,Fv=t=>t>=32&&t<127,Uv=class{constructor(){this.vt=0}hide(t){return t.map(e=>this.vt===sn.length&&Fv(e)?Dv:(e===sn[this.vt]?this.vt+=1:this.vt=e===sn[0]?1:0,e))}},wl={usbProductId:21976,usbVendorId:6790},qn=(function(t){return t.CLOSED="CLOSED",t.CONNECTED="CONNECTED",t.CLOSING="CLOSING",t.PENDING="PENDING",t})({}),sr=class{constructor(){this.timing={close:5e3,open:15e3},this.m=0,this.h=u(ze),this.$t=new nt,this.w=null,this.js=null,this.Ka=Promise.resolve(),this.Z=new nt,this.ae=Promise.resolve(),this.e=new j("CLOSED"),this.Fe=null,"usb"in navigator&&navigator.usb.addEventListener("disconnect",t=>{this.h.event("USB device unplugged"),this.w instanceof ri&&t.device===this.w.device&&this.Ue("REV_8516 USB device unplugged")}),"serial"in navigator&&(navigator.serial.addEventListener("connect",()=>{this.h.event("Serial port plugged in")}),navigator.serial.addEventListener("disconnect",t=>{this.h.event("Serial port unplugged"),this.w&&t.target===this.w&&this.Ue("REV_8516 Serial port unplugged")})),this.supported()||this.h.event("Serial not supported")}async connect(t=this.methods()[0]){if(this.e.getValue()!=="CLOSED")throw new m("alreadyConnected","REV_8514 Already using a serial port");const e=this.m+=1,i=()=>e!==this.m;this.e.next("PENDING");try{this.h.event(`Requesting serial port using ${t}`);const r=await this.Ih(t);if(i())return!1;if(!r)return this.h.event("No serial port was chosen"),this.e.next("CLOSED"),!1;if(ud(r))throw new m("bridgeNoUsb","REV_8522 The chip without our firmware for USB");const s=Xr(r)?fd(r):xd(r.getInfo())?Rd(r):null;return s?(this.e.next("CLOSED"),s):(this.h.event("Opening serial port"),await this.Nh(r),i()?(await r.close().catch(()=>{}),!1):(this.h.event("Serial port opened"),this.w=r,this.ae=Promise.resolve(),this._h(r),this.Ka=this.Mh(r,i),i()?!1:(this.e.next("CONNECTED"),!0)))}catch(r){if(this.h.event(`Error connecting to serial port: ${r}`),i())return!1;throw await this.disconnect(),r}}async disconnect(){const t=this.e.getValue();if(t==="CLOSED"||t==="CLOSING")return;const e=this.w;if(this.m+=1,this.w=null,e){this.e.next("CLOSING"),this.Fe&&(this.h.event("Releasing writer lock"),this.Fe.releaseLock(),this.Fe=null);try{await q(this.Ph(e),this.timing.close,()=>new Error("REV_8515 Closing took too long"))}catch(i){this.h.event(`Error closing serial port: ${i}`)}}this.e.next("CLOSED")}isBlueAdapter(){const t=this.w?.getInfo();return t?.usbProductId===wl.usbProductId&&t.usbVendorId===wl.usbVendorId}isClosing(){return this.e.getValue()==="CLOSING"}lost(){return this.$t.asObservable()}methods(){const t=[];return"serial"in navigator&&t.push("Web Serial"),"usb"in navigator&&t.push("WebUSB"),/Android/.test(navigator.userAgent)?t.reverse():t}ready(){return this.e.asObservable().pipe(jt(t=>t==="CONNECTED"))}receive(){return this.Z.asObservable()}async sendBytes(t){if(!this.w?.writable)throw new Error("REV_6127 Serial port is not open");return this.ae=this.ae.then(()=>this.b(t)),this.ae}state(){return this.e.asObservable()}supported(){return this.methods().length>0}async Ph(t){await this.js?.cancel().catch(()=>{}),await this.Ka,this.h.event("Closing serial port"),await t.close()}Ue(t){this.disconnect(),this.$t.next(new m("cableLost",t))}async Nh(t){const e=t.open({baudRate:115200});try{await q(e,this.timing.open,()=>new m("cableOpen","REV_8517 Opening took too long"))}catch(i){throw e.then(()=>t.close()).catch(()=>{}),i instanceof m?i:new m("cableOpen",`REV_8518 Opening the serial port failed: ${i}`)}}async Ih(t){try{return await this.Lh(t)}catch(e){if(e instanceof m)throw e;if($t(e)==="NotFoundError")return null;throw new m($t(e)==="SecurityError"?"blocked":"cableOpen",`REV_8519 Choosing a serial port failed: ${e}`)}}async Lh(t){if(t==="WebUSB")return ri.request(r=>this.h.event(r));const e=await navigator.serial.requestPort(),i=e.getInfo();return this.h.event(`Web Serial port chosen: ${tr(i.usbVendorId,i.usbProductId)}`),e}async b(t){if(!this.Fe)throw new Error("REV_8446 Writer is not available");await this.Fe.write(t)}async Mh(t,e){this.h.event("Setting up reader");const i=new Uv;let r=!1;for(;!e()&&t.readable&&!r;){const s=t.readable.getReader();this.js=s;try{for(;!e();){const{value:n,done:a}=await s.read();if(a){r=!0;break}this.Z.next(i.hide(n))}}catch(n){this.h.event(`Error reading from port: ${n}`)}finally{s.releaseLock(),this.js=null}}e()||this.Ue("REV_8520 Reading from the port stopped")}_h(t){if(this.h.event("Setting up writer"),!t.writable)throw new Error("REV_4072 Port is not writable");if(this.Fe){this.h.event("Writer already exists");return}this.Fe=t.writable.getWriter()}},yr=(t,e)=>{const{[e]:i,...r}=t;return r},ut=t=>{if(!t)return[];const{current:e,entries:i,original:r}=t,s=new Set(et(r,e));return Yt.filter(n=>s.has(n)||i[n]!==void 0)},Wa=({current:t,original:e},i,r)=>Um(t,A[i],r,e),jn=(t,e)=>{const i=t.entries[e];if(i===void 0)return null;try{return Wa(t,e,i),null}catch(r){return r}},Zd=t=>{const e=ut(t).filter(i=>t.entries[i]!==void 0);return{unfinished:e.filter(i=>!jn(t,i)),unusable:e.filter(i=>jn(t,i))}},nn=119,Bv=t=>{const e=[];if(t.split(`
`).forEach((i,r)=>{const s=i.trim();if(s&&(!/^-?\d{1,3}$/.test(s)||+s>255||+s<-128))throw new m("fileLine",`REV_7315 Line ${r+1} is not a number from -128 to 255`,{line:r+1});s&&e.push(+s&255)}),e.length!==nn)throw new m("fileCount",`REV_3229 Expected ${nn} numbers, but got ${e.length}`,{count:e.length,expected:nn});return Object.freeze(e)},tu=t=>t.map(e=>`${e}\r
`).join(""),Vv=t=>["controller","file","last"].find(e=>e!==t.view&&ut(t[e]).length>0)??null,Hv=119,Wv=4096,eu=({controller:t,file:e,last:i})=>[t,e,i].some(r=>ut(r).length>0),iu=({current:t,view:e})=>t&&e==="controller"?"/write":"/changes",J=class{constructor(){this.T=u(dt),this.qi=[],this.h=u(ze),this.e=new j({controller:null,current:!1,editsNews:null,file:null,fileError:null,last:null,view:null,viewed:null})}changes(){const{viewed:t}=this.snapshot();if(!t)return[];const{current:e,original:i}=t;return et(i,e).map(r=>({field:r,from:L(i,A[r]),to:L(e,A[r])}))}clearEditsNews(){this.t({editsNews:null})}clearEntry(t){const{current:e,entries:i}=this.hi();this.R(e,yr(i,t))}clearFileError(){this.t({fileError:null})}clearKeptEdits(){const{controller:t,last:e}=this.snapshot();this.t({controller:t&&{...t,kept:!1},last:e&&{...e,kept:!1}})}closeFile(t=!1){this.t({editsNews:t?this.snapshot().editsNews:this.Ya(),file:null,view:this.Xa()})}dropController(){const{controller:t,view:e}=this.snapshot();t&&this.t({controller:null,current:!1,last:t,view:e==="controller"?"last":e})}expire(){this.snapshot().current&&this.t({current:!1})}expectWritten(t){this.qi=t}load(t,e,i=!0,r=!1){if(!Tt(t))throw new Error(`REV_1793 Expected ${Hv} bytes`);const s=Object.freeze([...t]),n={original:s,current:s,entries:{},source:e},{controller:a,editsNews:o,last:l,view:h}=this.snapshot();if(e.file!==null){this.t({editsNews:this.Ya(),file:n,fileError:null,view:"file"});return}const c=a??l,d=ut(c),p=!!c&&(r||et(c.original,s).every(g=>this.qi.includes(g)));this.qi=[];const f=p&&{...n,current:this.$h(c,s),entries:c.entries};this.t({controller:f?{...f,kept:ut(f).length>0&&(!i||c.kept)}:n,current:!0,editsNews:d.length&&!p?{fields:d,id:"discarded"}:o,last:null,view:h==="file"?"file":"controller"})}async openFile(t){try{if(t.size>Wv)throw new m("fileSize",`REV_4031 The file has ${t.size} bytes`);const e=await t.text().catch(()=>{throw new m("fileRead","REV_4032 Reading failed")});this.load(Bv(e),{file:t.name,time:new Date})}catch(e){this.h.event(`Opening a file failed: ${e}`);const i=(r,s)=>this.T.get(r,s);this.t({fileError:`${t.name}: ${_t(e,i)} ${i("problem.fileUnchanged")}`})}}revert(t){const{current:e,entries:i,original:r}=this.hi();t?this.R(Yr(r,e,A[t]),yr(i,t)):this.R(r,{})}setEntry(t,e){const{current:i,entries:r}=this.hi(),s=A[t],n=zt(s,L(i,s)),a=yr(r,t);this.R(i,e===n.text?a:{...a,[t]:e})}setText(t,e){const i=this.hi();this.R(Wa(i,t,e),yr(i.entries,t))}show(t){this.snapshot()[t]&&this.t({view:t})}showVehicle(){const t=this.Xa();t&&this.t({view:t})}snapshot(){return this.e.getValue()}state(){return this.e.asObservable()}toIni(){return tu(this.hi().current)}R(t,e){const i=this.snapshot().view,r={...this.hi(),current:t,entries:e};this.t({[i]:{...r,kept:r.kept&&ut(r).length>0}})}$h(t,e){return ut(t).reduce((i,r)=>Yr(t.current,i,A[r]),e)}Ya(){const{editsNews:t,file:e}=this.snapshot(),i=ut(e);return i.length?{fields:i,id:"fileDiscarded"}:t}t(t){const e={...this.snapshot(),...t};this.e.next({...e,viewed:e.view&&e[e.view]})}Xa(){const{controller:t,last:e}=this.snapshot();return t?"controller":e&&"last"}hi(){const{viewed:t}=this.snapshot();if(!t)throw new Error("REV_4641 No loaded settings");return t}},vl="revvia-write",bl="revvia-send",Es=class{constructor(t=globalThis.navigator?.locks??null){this.Ot=t,this.timeout=1e4}get isSupported(){return!!this.Ot}async isOtherWriting(){return!!(await this.Ot?.query().catch(()=>null))?.held?.some(t=>t.name===vl)}async send(t,e,i,r=()=>{}){if(!this.Ot)return i();e.throwIfAborted();let s=!1;if(!t){const l=await this.Ot.request(bl,{ifAvailable:!0,mode:"shared"},async h=>h&&{result:await i()});if(l)return l.result;s=!0}const n=new AbortController,a=()=>n.abort(e.reason);e.addEventListener("abort",a);const o=setTimeout(()=>t&&n.abort(new m("writeTabBusy","REV_4724 No exclusive lock")),this.timeout);try{return await this.Ot.request(bl,{mode:t?"exclusive":"shared",signal:n.signal},()=>(s&&r(),i()))}finally{clearTimeout(o),e.removeEventListener("abort",a)}}async write(t){if(!this.Ot)return t();await this.Ot.request(vl,{ifAvailable:!0},async e=>{if(!e)throw new m("writeOtherTab","REV_4723 Another tab");await t()})}},oi=t=>t==="reading"||t==="noAnswer"||t==="searching"||t==="live"||t==="paused",ct=t=>oi(t)||t==="comparing"||t==="remote"||t==="restarting"||t==="updating"||t==="writing",Gv=()=>{const t=u(ys),e=u(Jd),i=u(sr);return{batteryLevel:()=>t.batteryLevel,cancelFirmware:r=>e.cancelFirmware(r),isBlueAdapter:()=>i.isBlueAdapter(),isBridge:()=>t.isBridge,close:()=>{t.disconnect(),i.disconnect()},events:u(ze).events(),lost:Po(t.lost(),i.lost()),messages:e.listen(),prepareWrite:()=>t.prepareWrite(),raw:Po(t.receive(),i.receive()),restart:()=>t.restart(),send:r=>e.sendMessage(r),sendAdapterChannel:(r,s)=>t.isBridge?t.useChannel(r):e.sendAdapterChannel(r,s),sendAdapterRestart:r=>e.sendAdapterRestart(r),sendFirmware:r=>e.sendFirmware(r),sendPage:(r,s)=>e.sendPage(r,s),sendRemote:(r,s)=>e.sendRemote(r,s),sendRestart:r=>e.sendRestart(r),state:pt([e.state(),t.state(),i.state()]).pipe(jt(([r,s,n])=>r===Mv.OPEN?"open":s===ll.RECONNECTING?"reconnecting":s!==ll.CLOSED||n===qn.PENDING||n===qn.CONNECTED?"connecting":"closed"),Pc()),updateFirmware:(r,s)=>t.updateFirmware(r,s)}},X=class{constructor(t=Gv(),e=u(J),i=u(Es)){this.M=t,this.i=e,this.timing={liveInterval:250,liveTimeout:1e3,settle:300,readTimeout:3e3,readAttempts:3,retryInterval:3e3,trust:2e3,writeTimeout:2e3,bridgeTimeout:15e3,remoteTimeout:1e3,channel:500,searchTimeout:1500},this.showAxes=!1,this.tt=null,this.X=null,this.k=u(le),this.T=u(dt),this.zs=!1,this.ji=!1,this.le=null,this.Pt=0,this.zi=null,this.ee=new nt,this.he=!1,this.Ki=!1,this.Li=new j({channel:null,connection:0,error:null,errorTime:null,state:"notConnected"}),this.Yt=!1,this.Lt=()=>{},this.ci=new Rv(t,r=>this.k.data("TX",st(r)),(r,s,n)=>i.send(r,s,n,()=>this.Dt())),t.events.subscribe(r=>this.k.note(r)),t.raw.subscribe(r=>this.k.data("RX",st(r))),t.state.subscribe(r=>this.Dh(r)),t.lost.subscribe(r=>this.j(r))}clearError(){this.t({error:null})}disconnect(){this.M.close()}live(){return this.ee.asObservable()}pause(){this.he=!0,this.snapshot().state==="live"&&this.t({state:"paused"}),this.Lt()}search(){return this.read(!0)}read(t=!1){if(!ct(this.snapshot().state)||this.le)return Promise.resolve();if(this.tt)this.tt.searches||=t;else{let e=()=>{};const i=new Promise(r=>e=r);this.tt={done:e,promise:i,searches:t},this.t({state:"reading"}),this.Lt()}return this.tt.promise}raw(){return this.M.raw}snapshot(){return this.Li.getValue()}startLive(){this.he=!1,this.Be()&&this.snapshot().state==="paused"?this.t({state:"live"}):this.snapshot().state!=="live"&&this.read(),this.Lt()}status(){return this.Li.asObservable()}settingsAreCurrent(){return this.Be()&&this.i.snapshot().current}get isBridge(){return!!this.M.isBridge?.()}get Yi(){return this.isBridge?this.timing.bridgeTimeout:this.timing.writeTimeout}async whileRemote(t){await this.qr("remote",e=>t({answers:this.M.messages.pipe(hs(Bo),jt(i=>Ei(i,yt.BATTERY))),read:()=>(this.ji=!0,this.Xi(e)),send:i=>e.sendRemote(i,this.isBridge?this.timing.writeTimeout:this.timing.remoteTimeout)}))}async whileRestarting(t){await this.qr("restarting",e=>{const i=this.Ks(e,()=>{});return t({followChannel:i.followChannel,live:i.live,pause:i.pause,read:i.read,sendAdapterRestart:async()=>{this.Dt(),await e.sendAdapterRestart(this.timing.writeTimeout)},sendRestart:async r=>{r?(this.Dt(),await e.sendRestart(this.Yi)):await i.sendRestart()}})})}async whileUpdating(t){if((this.snapshot().channel??"A")!=="A")throw new m("firmwareChannel","REV_4746 Another channel");await this.qr("updating",e=>{const i=this.Ks(e,()=>{});return t({cancel:r=>e.cancelFirmware(r,this.timing.writeTimeout),checkAwake:i.checkAwake,live:i.live,pause:i.pause,quiet:e.quiet,raw:i.raw,read:i.read,send:async r=>{this.Dt(),await e.sendFirmware(r,this.timing.writeTimeout)},updateOverCan:(r,s)=>(this.Dt(),e.updateFirmware(r,s))})})}async whileWriting(t,e="writing"){e==="writing"&&this.M.prepareWrite&&ct(this.snapshot().state)&&await this.M.prepareWrite(),await this.qr(e,(i,r)=>t(this.Ks(i,(s,n)=>{r(),this.he&&=!n,this.Ys(s,n)})))}async qr(t,e){if(this.le||!ct(this.snapshot().state))throw new m("writeOffline","REV_4720 Not connected");let i=!1;this.le=t,this.t({});try{await this.ci.exclusive(r=>e(r,()=>i=!0),!0)}catch(r){throw this.le&&r instanceof m&&["sendFailed","sendStuck"].includes(r.id)&&this.$r(r),r}finally{this.le&&(this.le=null,i&&this.Be()?this.t({state:this.he?"paused":"live"}):(this.t({state:"reading"}),this.read()))}}Dh(t){const e=ct(this.snapshot().state);if(this.le=null,this.ci.end(),this.X=null,this.tt?.done(),this.tt=null,this.i.dropController(),e&&this.k.note("Disconnected"),t==="closed")this.zi=null,this.zs=!1,this.he=!1,this.t({state:"notConnected"});else if(t==="open"){this.k.note("Connected"),this.Ki=!1,this.Yt=!1;const i=this.ci.begin();this.t({channel:this.isBridge?"A":null,error:null,state:"reading"}),this.read(),this.C(i)}else this.t({error:null,state:t})}Dt(){this.X=null,this.i.expire()}j(t){this.k.note(`FAILED ${t instanceof Error?t.message:t}`),this.t({error:_t(t,(e,i)=>this.T.get(e,i)),errorTime:new Date})}Be(){return!!this.X&&this.Qa()>=0}Fh(t){return!this.showAxes||this.Ki||t%2===0?yt.BATTERY:t%4===1?yt.AXIS_CURRENT:yt.AXIS_VOLTAGE}async Xi({quiet:t,request:e},i=this.timing.readTimeout){this.ji&&await t(this.timing.settle);const r=new Lm;if(this.ji=!0,await e(fa(),i,s=>r.add(s)),r.settings){this.zs=!0,this.ji=!1,this.Pt=v();const s=Ev(r.settings);s&&this.t({channel:s})}else this.k.note(`Reading failed: got pages ${r.seen.join(", ")||"none"}`);return r.settings}async Uh(t,e){for(let i=0;i<e;i+=1){const r=await this.ci.exclusive(s=>this.Xi(s));if(t.throwIfAborted(),r)return this.Ys(r),!0}return this.Dt(),!1}get Ja(){return this.isBridge||!!this.M.isBlueAdapter?.()}async jr(t,e){this.k.note(`Adapter: CAN channel ${e}`),this.Dt(),await t.sendAdapterChannel(e,this.Yi),this.t({channel:e}),this.isBridge||await t.pause(this.timing.channel)}async Bh(t,e){return!this.Ja||!t&&(this.zs||this.isBridge)?null:this.ci.exclusive(async i=>{if(this.Pt!==e)return null;const r=this.snapshot().channel;let s=["A"];t&&(this.t({state:"searching"}),s=[...Ji].filter(n=>n!==r));for(const n of s){await this.jr(i,n);const a=await this.Xi(i,this.timing.searchTimeout);if(a)return a}return t&&await this.jr(i,"A"),null})}async Vh(t,e){const i=this.snapshot().channel??"A",r=rr(e);if(!(!this.Ja||i===r)){await this.jr(t,r);for(let s=0;s<this.timing.readAttempts;s+=1)if(await this.Xi(t))return;await this.jr(t,i)}}zr(t,e){return new Promise(i=>{if(t.aborted){i();return}const r=setTimeout(()=>this.Lt(),e);this.Lt=()=>{clearTimeout(r),t.removeEventListener("abort",this.Lt),this.Lt=()=>{},i()},t.addEventListener("abort",this.Lt)})}async C(t){try{for(let e=0;!t.aborted;e+=1){const i=this.tt;i||!this.X||!this.he&&!this.Be()?await this.Hh(t,i):this.he?(this.t({state:"paused"}),this.Be()?await this.zr(t,this.Qa()+1):(this.i.expire(),await this.zr(t,6e4))):await this.Wh(t,e)}}catch(e){t.aborted||this.$r(e)}}async Wh(t,e){const i=v(),r=this.Fh(e),s=await this.ci.exclusive(async a=>(this.Yt&&(await a.quiet(this.timing.settle),this.Yt=!1),this.d(a,r)));if(t.throwIfAborted(),s==="untrusted")return;if(!s){this.Dt(),this.Ki=!0,this.Yt=!0,this.k.note("No answer to the request for live data"),this.tt||this.t({state:"noAnswer"});return}if(this.he)return;this.ee.next({...Ei(s,r),batteryLevel:this.M.batteryLevel?.()??null});const n=Math.max(0,v()-i);await this.zr(t,Math.max(0,this.timing.liveInterval-n))}async Hh(t,e){this.Be()||(this.i.expire(),this.snapshot().state==="live"&&this.t({state:"reading"}));const i=this.Pt;let r=await this.Uh(t,e?this.timing.readAttempts:1);if(!r&&e){const s=await this.Bh(e.searches,i);if(t.throwIfAborted(),s)this.Ys(s),r=!0;else if(this.Pt!==i)return}this.tt===e&&(this.tt=null,r?this.t({state:this.he?"paused":"live"}):this.t({state:"noAnswer"})),e?.done(),!r&&!this.tt&&await this.zr(t,this.timing.retryInterval)}async d(t,e){return this.X&&this.Be()?this.Za(t,e,this.X):"untrusted"}async Za({request:t},e,i){const r=v();let s=null;return await t(ma(i,e),this.Ki?this.timing.readTimeout:this.timing.liveTimeout,n=>(Bo(n)&&(s=n),!!s)),s&&(this.Pt=v(),this.Ki=this.Pt-r>this.timing.liveTimeout),s}$r(t){t instanceof m&&this.M.restart()?this.k.note(`FAILED ${t}`):(this.M.close(),this.j(t))}Qa(){return this.Pt+this.timing.trust-v()}t(t){const e=this.snapshot(),i={...e,...t,...this.le&&{state:this.le}};(i.channel!==e.channel||i.connection!==e.connection||i.error!==e.error||i.state!==e.state)&&this.Li.next(i)}Ys(t,e=!1){this.X=Object.freeze(t),this.k.note(`SETTINGS ${st(t)}`);const i=!!this.zi;(!this.zi||et(this.zi,t).length)&&this.t({connection:this.snapshot().connection+1}),this.zi=t,this.i.load(t,{file:null,time:new Date},i,e)}Ks(t,e){let i=v(),r=0;const s=(n=0)=>{if(v()-i>this.timing.trust+n)throw new m("writeSlept","REV_4721 Too much time passed")};return{checkAwake:s,followChannel:n=>this.Vh(t,n),finish:e,live:async()=>{const n=await this.d(t,yt.BATTERY);return i=v(),Array.isArray(n)?Ei(n,yt.BATTERY):null},messages:this.M.messages,pause:n=>t.pause(n),probe:async n=>{this.Dt();const a=await this.Za(t,yt.BATTERY,n);return i=v(),a&&Ei(a,yt.BATTERY)},raw:this.M.raw,read:async()=>{this.ji=!0;const n=await this.Xi(t);return n&&(this.X=Object.freeze(n),i=this.Pt),n},sendPage:async n=>{s(),this.Dt(),await t.sendPage(n,this.Yi),r+=1;const a=this.isBridge&&r===7;s(a?this.Yi:0),i=v()},sendRestart:async()=>{s(),this.Dt(),await t.sendRestart(this.Yi)}}}};var qv=1,jv=4e3,zv=8e3,Kv=2,Yv=63710088e-1,Xv=(t,e)=>{if(t.latitude===null||t.longitude===null||e.latitude===null||e.longitude===null)return null;const i=Math.PI/180,r=(e.latitude-t.latitude)*i/2,s=(e.longitude-t.longitude)*i/2,n=Math.sin(r)**2+Math.cos(t.latitude*i)*Math.cos(e.latitude*i)*Math.sin(s)**2;return 2*Yv*Math.asin(Math.min(1,Math.sqrt(n)))},Qv=(t,e)=>{const i=n=>Math.hypot(n.accuracy,e.accuracy),r=[...t].reverse().find(n=>{const a=e.time-n.time;return a>=jv&&a<=zv&&i(n)<=Kv*a/1e3}),s=r?Xv(r,e):null;return!r||s===null?null:s<=i(r)?0:s/((e.time-r.time)/1e3)},ru=(t,e)=>+t.toFixed(e),Ne=(t,e,i,r)=>typeof t=="number"&&t>=e&&t<=i?ru(t,r):null,Jv=({coords:t,timestamp:e},i,r)=>{const s=Ne(t.latitude,-90,90,7),n=Ne(t.longitude,-180,180,7),a=Ne(t.accuracy,0,1e7,1);if(s===null||n===null||a===null)return null;const o=Ne(t.speed,0,200,3),l={time:i,latitude:s,longitude:n,accuracy:a,altitude:Ne(t.altitude,-1e3,2e4,1),altitudeAccuracy:Ne(t.altitudeAccuracy,0,1e5,1),speed:o,derived:!1,heading:Ne(t.heading,0,360,1),measured:Number.isFinite(e)?Math.round(e):null};if(o!==null)return l;const h=Qv(r,l);return h===null?l:{...l,derived:!0,speed:ru(h,3)}},Bi=({accuracy:t,speed:e})=>t<=50?e:null,yl=t=>{const e=Bi(t);return e!==null&&e<qv?0:e},Vi=(function(t){return t.RESTART="restart",t.ASK="ask",t})({}),di=(function(t){return t.CELSIUS="C",t.FAHRENHEIT="F",t})({}),Zv=t=>/[-_]US\b/i.test(t)?"F":"C",As=(t,e)=>t==="°C"&&e==="F"?{convert:i=>i*9/5+32,unit:"°F"}:{convert:i=>i,unit:t},Hi=(function(t){return t.KMH="kmh",t.MPH="mph",t})({}),tb=t=>/[-_](US|GB|LR|MM|PR)\b/i.test(t)?"mph":"kmh",Dt={kmh:{distance:{factor:.001,unit:"km"},height:{factor:1,unit:"m"},speed:{factor:3.6,unit:"km/h"},weight:{factor:1,unit:"kg"}},mph:{distance:{factor:1/1609.344,unit:"mi"},height:{factor:1/.3048,unit:"ft"},speed:{factor:3600/1609.344,unit:"mph"},weight:{factor:1/.45359237,unit:"lb"}}},wt=(t,{factor:e,unit:i},r=0)=>kt(Pt(t*e,r),i),zn=(function(t){return t.DARK="DARK",t.LIGHT="LIGHT",t})({}),su=t=>{const{classList:e}=document.documentElement;e.toggle("dark",t==="DARK"),e.toggle("light",t==="LIGHT")},Z=class{constructor(t=globalThis.navigator?.language||""){this.captureBitRate=mt.number("captureBitRate"),this.captureSource=mt.string("captureSource"),this.weight=mt.number("rideWeight"),this.eo=mt.enum("afterWriting",Vi),this.ro=new Set,this.so=mt.list("captureGps",[!0,!1]),this.no=mt.string("captureOwnScript"),this.ao=mt.string("captureScript"),this.Kr=!1,this.oo=mt.list("gps",[!0,!1]),this.lo=mt.list("restartProof",[!0,!1]),this.ho=mt.enum("speedUnit",Hi),this.lightDarkMode=mt.enum("lightDarkMode",zn),this.co=mt.enum("temperatureUnit",di),this.yt=this.co.getItem()??Zv(t),this.Xs=this.so.getItem()??!1,this.readGps(),this.uo=this.no.getItem()??"",this.po=this.ao.getItem()??"",this.fo=this.eo.getItem()??Vi.RESTART,this.mo=this.lo.getItem()??!1,this.go=this.ho.getItem()??tb(t)}afterWriting(){return this.fo}agreeBitRate(t){this.ro.add(t),this.wo(t).setItem(!0)}captureGps(){return this.Xs}captureOwnScript(){return this.uo}captureScript(){return this.po}gps(){return this.Kr}hasAgreedBitRate(t){return this.ro.has(t)||!!this.wo(t).getItem()}needsProof(){return this.mo}readGps(){this.Kr=this.oo.getItem()??!1,this.Xs&&=this.Kr}setAfterWriting(t){this.fo=t,this.eo.setItem(t)}setCaptureGps(t){this.Xs=t,this.so.setItem(t)}setCaptureOwnScript(t){this.uo=t,this.no.setItem(t)}setCaptureScript(t){this.po=t,this.ao.setItem(t)}setGps(t){this.Kr=t,this.oo.setItem(t),t||this.setCaptureGps(!1)}setNeedsProof(t){this.mo=t,this.lo.setItem(t)}setSpeedUnit(t){this.go=t,this.ho.setItem(t)}setTemperatureUnit(t){this.yt=t,this.co.setItem(t)}speedUnit(){return this.go}temperatureUnit(){return this.yt}wo(t){return mt.list(`captureAgreed${t}`,[!0])}},ui=class{constructor(){this.timing={lost:4e3,tick:500},this.Xt=null,this.Ve=null,this.Yr=!1,this.vo=new nt,this.bo=0,this.a=u(Z),this.di=[],this.e=new j({fix:null,signal:"off",speed:null}),this.He=null,this.Ft=new Set,window.addEventListener("storage",({key:t})=>{(t==="gps"||t===null)&&(this.a.readGps(),this.t())}),this.d()}check(){this.wt(),this.t()}fixes(){return this.vo.asObservable()}release(t){this.Ft.delete(t),this.t()}setEnabled(t){this.a.setGps(t),this.He?.(),this.Ve=null,this.Yr=t,this.Xt=t?"given":null,this.t()}snapshot(){return this.e.getValue()}state(){return this.e.asObservable()}use(t){this.wt(),this.Ft.add(t),this.t()}async Gh(){this.Xt="checking";let t="prompt";try{({state:t}=await navigator.permissions.query({name:"geolocation"}))}catch{}this.Xt==="checking"&&(this.Xt=t==="prompt"?"missing":"given",this.Ve=t==="denied"?"denied":null,this.t())}wt(){this.Ft.size||(this.Xt=this.Yr?"given":null)}Z(t){if(t.timestamp===this.bo)return;this.bo=t.timestamp;const e=Jv(t,v(),this.di);this.Ve=null,e&&(this.di=[...this.di,e].slice(-20),this.vo.next(e)),this.d()}d(){const t=this.di[this.di.length-1]??null,e=this.qh(t),i=t&&(e==="good"||e==="weak")?Bi(t):null,r=this.snapshot();(t!==r.fix||e!==r.signal||i!==r.speed)&&this.e.next({fix:t,signal:e,speed:i})}qh(t){return navigator.geolocation?!this.a.gps()||this.Xt==="missing"?"off":this.Ve?this.Ve:this.Xt!=="given"?"checking":t?v()-t.time>this.timing.lost?"lost":t.accuracy<=20&&Bi(t)!==null?"good":"weak":"waiting":"unsupported"}Mt(){const{geolocation:t}=navigator;let e=!0;const i=n=>a=>{e&&n(a)},r=t.watchPosition(i(n=>this.Z(n)),i(({code:n})=>{n===1&&(this.Ve="denied",this.Yr=!1,this.d())}),{enableHighAccuracy:!0,maximumAge:0}),s=setInterval(()=>this.d(),this.timing.tick);this.He=()=>{e=!1,t.clearWatch(r),clearInterval(s),this.Ve=null,this.di=[],this.He=null}}t(){const t=this.a.gps()&&!!navigator.geolocation;t?!this.Ft.size&&this.He&&(this.He(),this.wt()):(this.He?.(),this.Xt=null,this.Yr=!1),t&&!this.Xt?this.Gh():this.Xt==="given"&&this.Ft.size&&!this.He&&this.Mt(),this.d()}},Ga=({isBridge:t,sourceKind:e})=>t?"bluetooth":e,nu=t=>Ga(t)!=="bluetooth",au=t=>t.kind==="mark",eb=["lost","lostUnknown","damaged","interrupted","background"],qa=t=>eb.filter(e=>t[e]>0),ou=({frames:t,live:e=0,positions:i=0})=>t*24+e*600+i*200,lu=["hills","positions"],nr=t=>new Map(t.flatMap(e=>e.kind==="settings"?[[e.connection,e.settings]]:[])),hu=[{id:"brakes",lines:["frontOn","frontOff","rearOn","rearOff"]},{id:"switches",lines:["lightOn","lightOff","leftOn","leftOff","rightOn","rightOff","hornOn","hornOff","standDown","standUp"]},{id:"gears",lines:["gearLow","gearMid","gearHigh","reverseOn","reverseOff"]}],kl="none";var ib=2e4,rb=(t,e)=>t==="own"?e.slice(0,ib).split(`
`).map(i=>({text:i.trim().slice(0,500)})).filter(i=>i.text):(hu.find(i=>i.id===t)?.lines??[]).map(i=>({id:i})),Tl=t=>t instanceof m?t:$t(t)==="QuotaExceededError"?new m("storageFull",`REV_6401 ${t}`):new m("storageFailed",`REV_6402 ${t}`),Ze=t=>new Promise((e,i)=>{t.onsuccess=()=>e(t.result),t.onerror=()=>i(t.error)}),sb=t=>new Promise((e,i)=>{t.oncomplete=()=>e(),t.onabort=()=>i(t.error)}),an=t=>IDBKeyRange.bound([t,0],[t,1/0]),on=50,cu=class{constructor(t,e,i){this.jh=t,this.Qi=e,this.Qs=i,this.Xr=null}async create(t){let e=0;return await this.R(i=>{const r=i.info.add(t);r.onsuccess=()=>e=r.result}),e}async events(t){const e=await this.Ji("readonly");return Ze(e.events.getAll(an(t)))}async forEachChunk(t,e){let i=0;for(;;){const r=(await this.Ji("readonly"))[this.Qi],s=IDBKeyRange.bound([t,i],[t,1/0],!0),[n,a]=await Promise.all([Ze(r.getAllKeys(s,on)),Ze(r.getAll(s,on))]);for(const o of a)await e(o);if(n.length<on)return;[,i]=n[n.length-1]}}async get(t){const e=await this.Ji("readonly");return await Ze(e.info.get(t))??null}hold(t){let e=()=>{};const i=new Promise(r=>e=r);return navigator.locks?.request(`${this.Qs}${t}`,()=>i).catch(()=>{}),e}async held(){const{held:t=[]}=await navigator.locks?.query()??{};return t.filter(({name:e})=>e?.startsWith(this.Qs)).map(({name:e})=>+e.slice(this.Qs.length))}async list(){const t=await this.Ji("readonly");return(await Ze(t.info.getAll())).reverse()}async remove(t,e=i=>!0){await this.R(i=>{const r=i.info.get(t);r.onsuccess=()=>{r.result&&e(r.result)&&(i.info.delete(t),i[this.Qi].delete(an(t)),i.events.delete(an(t)))}})}async protect(){await navigator.storage?.persist?.().catch(()=>!1)}async space(){const{quota:t,usage:e}=await navigator.storage?.estimate?.().catch(()=>null)??{};return t===void 0||e===void 0?null:Math.max(0,t-e)}async update(t,e,i=[]){let r=null;return await this.R(s=>{const n=s.info.get(t);n.onsuccess=()=>{r=n.result?e(n.result):null,r&&(s.info.put(r),i.forEach(a=>s.events.put(a,[t,a.n])))}}),r}async yo({chunk:t,count:e,events:i,info:r},s=!1){let n=!0;const a=o=>{o.info.put(r),t&&o[this.Qi].put(t,[r.id,e]);for(const l of i)o.events.put(l,[r.id,l.n]);o.info.transaction.commit()};return await this.R(o=>{if(!s){a(o);return}const l=o.info.getKey(r.id);l.onsuccess=()=>{n=l.result!==void 0,n&&a(o)}}),n}async R(t){try{const e=await this.Ji("readwrite"),i=sb(e.info.transaction);i.catch(()=>{}),t(e),await i}catch(e){throw Tl(e)}}st(){const t=indexedDB.open(this.jh,1);return t.onupgradeneeded=()=>{const e=t.result;e.createObjectStore("info",{autoIncrement:!0,keyPath:"id"}),e.createObjectStore(this.Qi),e.createObjectStore("events")},Ze(t).then(e=>{const i=()=>{e.close(),this.Xr=null};return e.onclose=i,e.onversionchange=i,e})}async Ji(t){try{this.Xr??=this.st();const e=["events",this.Qi,"info"],i=(await this.Xr).transaction(e,t);return Object.fromEntries(e.map(r=>[r,i.objectStore(r)]))}catch(e){throw this.Xr=null,Tl(e)}}},nb=300,ab="revvia-source-",du=class extends cu{constructor(){super("revvia-recordings","frames","revvia-recording-")}async append({events:t,frames:e,info:i}){await this.yo({chunk:e?.length?e:null,count:i.frames,events:t,info:i})}claim(t){const e=new AbortController,i=setTimeout(()=>e.abort(),nb);return new Promise(r=>{if(!navigator.locks){r(()=>{});return}navigator.locks.request(`${ab}${t}`,{signal:e.signal},()=>new Promise(s=>r(s))).catch(()=>r(null))}).finally(()=>clearTimeout(i))}},ob=50,lb=class{constructor(){this.we=new Br,this.L=[],this.ve=new WeakMap,this.Qr=!1,this.$t=0,this.Js=0}add(t,e,i){if(!this.Qr||!e.length)return;const r=v()-performance.now();Math.abs(r-this.Js)>ob&&(this.ve=new WeakMap),this.Js=r;const s=this.ve.get(t)??this.L.length;if(s>=1e3){this.$t+=e.length;return}this.ve.set(t,s),this.L[s]??=new $n,this.L[s].add(e[e.length-1].time,i),e.forEach(n=>this.we.add(n,s))}begin(){this.we=new Br,this.L=[],this.ve=new WeakMap,this.Qr=!0,this.$t=0,this.Js=v()-performance.now()}end(){this.Qr=!1}lose(t){this.Qr&&(this.$t+=t)}restart(t){this.ve.delete(t)}take(){const t=this.$t;return this.$t=0,{clocks:this.L.map(e=>e.relation()),frames:this.we.take(),lost:t}}},pi=[{id:"rpm",unit:"RPM",decimals:0,minRange:100,value:t=>t.rpm},{id:"power",unit:"kW",decimals:2,lowest:!0,minRange:.5,value:t=>t.voltage===null||t.current===null?null:t.voltage*t.current/1e3},{id:"current",unit:"A",decimals:1,lowest:!0,minRange:5,value:t=>t.current},{id:"voltage",unit:"V",decimals:1,lowest:!0,minRange:2,value:t=>t.voltage},{id:"controllerTemp",unit:"°C",decimals:0,minRange:10,value:t=>t.controllerTemp},{id:"motorTemp",unit:"°C",decimals:0,minRange:10,value:t=>t.motorTemp},{id:"batteryLevel",unit:"%",decimals:0,lowest:!0,max:100,minRange:10,note:"dashboard.batteryLevelNote",optional:!0,value:t=>t.batteryLevel??null}],uu=5e3,hb=6e4,Sl=t=>({count:0,highest:-1/0,lowest:1/0,since:t,sum:0}),xl=(t,e)=>{t.count+=1,t.sum+=e,t.highest=Math.max(t.highest,e),t.lowest=Math.min(t.lowest,e)},pu=(t,e,i)=>{const r=b=>t.kind===b?[t.first,t.second]:[null,null],[s,n]=r(yt.BATTERY),[a,o]=r(yt.AXIS_CURRENT),[l,h]=r(yt.AXIS_VOLTAGE),{rpm:c,controllerTemp:d,motorTemp:p,gear:f,flags:g,status:w,faults:k}=t;return{time:e,connection:i,voltage:s,current:n,qCurrentRaw:a,dCurrentRaw:o,qVoltageRaw:l,dVoltageRaw:h,rpm:c,controllerTemp:d,motorTemp:p,gear:f,flags:g,status:w,faults:k,batteryLevel:t.batteryLevel??null}},cb=class{constructor(t=hb){this.ko=t,this.samples=[],this.Zi=new Map}add(t){const e=this.samples[this.samples.length-1];e&&e.connection!==t.connection&&this.Zi.clear(),this.samples.push(t),this.samples.length>this.ko&&(this.samples=this.samples.slice(-this.ko*.9));for(const i of pi){const r=i.value(t);if(r!==null){const s=this.Zi.get(i.id)||Sl(t.time);xl(s,r),this.Zi.set(i.id,s)}}}clear(){this.samples=[],this.Zi.clear()}current(t){let e=null,i=-1/0,r=0,s=0;for(const{time:n,value:a}of this.To(t)){if(e===null&&(e=a,i=n-uu),n<=i)break;r+=a,s+=1}return e===null?null:{floating:r/s,last:e}}statistics(t,e=-1/0){let i=this.Zi.get(t.id);if(i&&i.since<e){const l=Sl(e);for(const{time:h,value:c}of this.To(t)){if(h<e)break;xl(l,c),l.since=h}i=l}if(!i?.count)return null;const{count:r,highest:s,lowest:n,since:a,sum:o}=i;return{average:o/r,highest:s,lowest:n,since:a}}toCsv(t){const e=Object.keys(this.samples[0]||{}),i=["controllerTemp","motorTemp"],{convert:r}=As("°C",t),s=(n,a)=>{const o=n[a];return o==null?"":a==="time"?new Date(o).toISOString():i.includes(a)?+r(o).toFixed(1):o};return[e.map(n=>i.includes(n)?`${n} (${t})`:n),...this.samples.map(n=>e.map(a=>s(n,a)))].map(n=>`${n.join(",")}\r
`).join("")}*To(t){const{samples:e}=this,i=e[e.length-1]?.connection;for(let r=e.length-1;r>=0;r-=1){const s=e[r];if(s.connection!==i)return;const n=t.value(s);n!==null&&(yield{time:s.time,value:n})}}},Ke=class{constructor(){this.We=null,this.ai=null,this.rt=u(je),this.Ft=new Set,document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&this.t()})}release(t){this.Ft.delete(t),this.We&&!this.Ft.size&&(this.We.release().catch(()=>{}),this.We=null,this.rt.popI18n("service.wakeLock.released"))}request(t){this.Ft.add(t),this.t()}async Kh(){const t=await window.navigator.wakeLock.request().catch(()=>null);if(t){if(!this.Ft.size){t.release().catch(()=>{});return}this.We=t,t.addEventListener("release",()=>{this.We===t&&(this.We=null)}),this.rt.popI18n("service.wakeLock.obtained")}}t(){this.Ft.size&&window.navigator.wakeLock&&!this.We&&(this.ai??=this.Kh().finally(()=>this.ai=null))}},Xt=class{constructor(t=u(X),e=u(Ke)){this.c=t,this.W=e,this.faults=new dw,this.history=new cb,this.latest=null,this.Zs=new j([]),this.tn=!1,this.So=!1,t.live().subscribe(i=>{const{connection:r}=t.snapshot();this.latest&&this.latest.connection!==r&&this.faults.clear(),this.tn=!0,this.latest=pu(i,v(),r),this.history.add(this.latest),this.faults.add(i.faults,this.latest.time),this.en()}),t.status().subscribe(({connection:i,state:r})=>{const s=!["notConnected","connecting","paused"].includes(r);(r!=="live"||this.latest&&this.latest.connection!==i)&&(this.tn=!1,this.faults.end(),this.en()),s!==this.So&&(this.So=s,s?this.W.request("live data"):this.W.release("live data"))})}activeFaults(){return this.Zs.asObservable()}clear(){this.clearFaults(),this.history.clear(),this.latest=null}clearFaults(){this.faults.clear(),this.en()}isLive(){return this.tn&&this.c.snapshot().state==="live"}en(){const t=this.faults.records().filter(e=>e.active).map(e=>e.bit).sort((e,i)=>e-i);t.join()!==this.Zs.getValue().join()&&this.Zs.next(t)}};var Oi={reach:null,zones:[]},El=t=>({reach:t+10,zones:[{from:t-10,level:"warning",to:t},{from:t,level:"danger",to:1/0}]}),fu=(t,e)=>{if(!e)return Oi;if(t==="controllerTemp"){const i=L(e,A.controllerTempLimit);return i>=51&&i<=199?El(i):Oi}if(t==="motorTemp"){const i=L(e,A.motorHighTemp);return i>0?El(i):Oi}if(t==="voltage"){const i=L(e,A.underVoltage),r=L(e,A.softUndervoltage),s=L(e,A.overvoltage),n=[];return i>0&&n.push({from:-1/0,level:"danger",to:i}),r>i&&n.push({from:i,level:"warning",to:r}),s>Math.max(i,r)&&n.push({from:s,level:"danger",to:1/0}),{reach:null,zones:n}}return Oi},db=(t,e)=>{const[i,...r]=e.map(s=>fu(t,s));return i&&r.every(s=>JSON.stringify(s)===JSON.stringify(i))?i:Oi},ub=3e3,pb=5e3,fb=36e5,mu=(t,e)=>{const i=t?e.time-t.time:0;return t?.connection===e.connection&&i>0&&i<=ub?i:null},mb=(t,e,i)=>{const r=i/fb;if(t*e>=0){const o=(t+e)/2*r;return{negative:Math.max(0,-o),positive:Math.max(0,o)}}const s=t/(t-e),n=Math.abs(t/2*s*r),a=Math.abs(e/2*(1-s)*r);return t>0?{negative:a,positive:n}:{negative:n,positive:a}},Kn=class{constructor(){this.distanceTime=0,this.energyTime=0,this.totals={distance:null,negative:null,positive:null},this.xo=null,this.Eo=null}addFix(t){const e=this.xo;this.xo=t;const i=e?t.time-e.time:0,r=e&&yl(e),s=yl(t);if(r===null||s===null||i<=0||i>pb)return null;const n=(r+s)/2*(i/1e3);return this.totals.distance=(this.totals.distance??0)+n,this.distanceTime+=i,n}addSample(t){if(t.voltage===null||t.current===null)return!1;const e=this.Eo,i=mu(e,t);if(this.Eo=t,i!==null){const{negative:r,positive:s}=mb(e.voltage*e.current,t.voltage*t.current,i);this.totals.negative=(this.totals.negative??0)+r,this.totals.positive=(this.totals.positive??0)+s,this.energyTime+=i}return!0}},gb=[{field:"controllerTempLimit",id:"controllerTemp"},{field:"motorHighTemp",id:"motorTemp"}],wb=(t,e)=>t.length?gb.map(({field:i,id:r})=>{const s=new Map([...e].map(([o,l])=>[o,L(l,A[i])||null])),n={highest:-1/0,id:r,limit:s.get(t[0].connection)??null,near:null,over:null};let a=null;for(const o of t){const l=mu(a,o),h=s.get(o.connection)??null;if(n.highest=Math.max(n.highest,o[r]),l!==null&&h!==null){const c=a[r];n.near??=0,n.over??=0,c>=h?n.over+=l:c>=h-10&&(n.near+=l)}a=o}return n}):[],vb=50,Al=2,bb=10,gu=6,yb=3,kb=2,Tb=500,Sb=.95,Rl=5e3,xb=6e4,Eb=12e4,Ab=9.80665,Rb=t=>[...t].sort((e,i)=>e-i)[Math.floor(t.length/2)],Cl=t=>t.reduce((e,i)=>e+i,0)/t.length,Cb=(t,e)=>{const i=[];let[r,s]=[t[0],t[0]],n=t[0],a=0;for(const o of t)r=Math.min(r,o),s=Math.max(s,o),a>=0&&s-o>=e?(a>0&&i.push(s-n),n=s,r=o,a=-1):a<=0&&o-r>=e&&(a<0&&i.push(r-n),n=r,s=o,a=1);return a&&i.push((a>0?s:r)-n),i},Ob=(t,e,i)=>{const r=t.map(({altitude:l},h)=>i[h]?l:null);let s=null,n=0,a=0;const o=l=>{a>xb&&r.fill(null,n,l)};return r.forEach((l,h)=>{l!==null&&l!==s?(o(h),s=l,n=h,a=0):h&&e[h]>e[h-1]&&(a+=t[h].time-t[h-1].time)}),o(r.length),r},Ol=t=>{const e=new Map;for(const{altitude:r,distance:s}of t){const n=Math.floor(s/vb),a=e.get(n)??[];a.push(r),e.set(n,a)}const i=[...e.values()].map(Cl);return i.map((r,s)=>Cl(i.slice(Math.max(0,s-Al),s+Al+1)))},Ib=(t,e,i)=>{const r=l=>l.reduce((h,c)=>h+c,0),s=l=>l.map(h=>h*e).filter(h=>h>0),n=s(Cb(t,gu*i)),a=s(t.slice(1).map((l,h)=>l-t[h])),o=yb*i*n.length;return n.length?{high:r(a)+o,low:r(n)-o}:null},Nb=(t,e,i,r)=>{const s=[],n=[];let a=0,o=-1/0,l=-1/0,h=0;if(Ob(t,e,i).forEach((g,w)=>{const{altitudeAccuracy:k,time:b}=t[w];g!==null&&(h=b-l>Rl?b:h,l=b,s.push({altitude:g,distance:e[w],isSettled:b-h>=Eb}),n.push(k??0),a+=b-o<=Rl?b-o:0),(g!==null||!i[w])&&(o=b)}),!s.length||s[s.length-1].distance-s[0].distance<Tb||a<Sb*r)return null;const c=Math.max(bb,Rb(n)),d=Ol(s),p=Ol(s.filter(g=>g.isSettled)),f=g=>{const[w,k]=[d,p].map(M=>Ib(M,g,c));if(!w||!k)return null;const b=Math.max(w.high,k.high),T=Math.min(w.low,k.low);return b<=T*kb?{high:b,low:T}:null};return{climb:f(1),descent:f(-1),threshold:gu*c}},_b=(t,e)=>t*Ab*e/3600,Il=5e3,Mb=2e3,Pb=1500,Lb=20/3.6,$b=1.04,Db=5,Fb=100,Ub=50,Nl=t=>Math.min(...t)>0&&Math.max(...t)<=Math.min(...t)*$b,_l=t=>t.reduce((e,i)=>e+i,0)/t.length,Ml=(t,e)=>{let i=-1/0;return t.filter(({time:r})=>{const s=r-i>=e;return i=s?r:i,s})},Bb=t=>{const e=Ml(t.fixes,Fb),i=Ml(t.samples,Ub),r=[];let s=0,n=0;for(let o=0;o<e.length;o+=1){const{accuracy:l,derived:h,speed:c,time:d}=e[o];if(c===null||h||l>20||c<Lb){n=o+1;continue}o>n&&d-e[o-1].time>Mb&&(n=o);const p=()=>e.slice(n,o+1).map(T=>T.speed);for(;!Nl(p());)n+=1;for(;d-e[n+1]?.time>=Il;)n+=1;const f=e[n].time;if(d-f<Il)continue;for(;s<i.length&&i[s].time<f;)s+=1;let g=s;for(;g<i.length&&i[g].time<=d;)g+=1;const w=i.slice(s,g),k=[f,...w.map(T=>T.time),d],b=w.map(T=>T.rpm);w.length&&Nl(b)&&w.every(T=>T.connection===w[0].connection)&&k.every((T,M)=>!M||T-k[M-1]<=Pb)&&(r.push(_l(b)/_l(p())),n=o+1)}if(r.length<Db)return null;r.sort((o,l)=>o-l);const a=o=>r[Math.round(o*(r.length-1))];return{high:a(.9),low:a(.1),middle:a(.5),stretches:r.length}},Vb=500,Hb=.95,ln=class{constructor(){this.er=0,this.Ao=[]}add(t,e){this.Ao.push([t,e])}at(t){const e=this.Ao;for(;this.er<e.length-1&&e[this.er+1][0]<=t;)this.er+=1;const i=e[this.er],r=e[this.er+1];return!i||t<=i[0]||!r?i?.[1]??0:i[1]+(r[1]-i[1])*(t-i[0])/(r[0]-i[0])}},Rs=t=>{const{events:e,fixes:i,info:r,samples:s}=t,n=new Kn,a={negative:new ln,positive:new ln,time:new ln};for(const w of s)n.addSample(w)&&(a.negative.add(w.time,n.totals.negative??0),a.positive.add(w.time,n.totals.positive??0),a.time.add(w.time,n.energyTime));const o={distance:0,negative:0,positive:0};let l={negative:0,positive:0,time:0};const h={calculated:0,measured:-1},c=[],d=i.map((w,k)=>{const b=n.addFix(w);c.push(b!==null);const T=Bi(w),M={negative:a.negative.at(w.time),positive:a.positive.at(w.time),time:a.time.at(w.time)},y=M.time-l.time;if(T!==null){const N=w.derived?"calculated":"measured";h[N]=Math.max(h[N],T)}return b!==null&&y>=Hb*(w.time-i[k-1].time)&&(o.distance+=b,o.negative+=M.negative-l.negative,o.positive+=M.positive-l.positive),l=M,n.totals.distance??0}),{distanceTime:p,energyTime:f,totals:g}=n;return{...g,distances:d,distanceTime:p,energyTime:f,heat:wb(s,nr(e)),highestSpeed:h.measured>=h.calculated?h.measured:null,hills:Nb(i,d,c,(r.ended??r.saved)-r.started),isKnown:c,perDistance:o.distance>=Vb?{distance:o.distance,negative:o.negative/o.distance,positive:o.positive/o.distance}:null,rpmPerSpeed:Bb(t)}},Wb=(t,e,{distances:i,isKnown:r})=>{let s=0;return t.map(n=>{for(;s<e.length-1&&e[s+1].time<=n;)s+=1;if(e[s]?.time===n)return i[s];if(!r[s+1]||n<e[s].time)return null;const a=(n-e[s].time)/(e[s+1].time-e[s].time);return i[s]+a*(i[s+1]-i[s])})},wu="revvia-ride",vu=1,Gb="https://revvia.github.io/docs/en/files/rides/";var qb=1e6,jb=5e6,zb=2e7,Kb=2e3,bu=1e5,hn=41024448e5,Pl=(t,e)=>({decimals:1,max:e,min:-e,name:t,optional:!0,property:t}),Vt=(t,e,i)=>({decimals:0,max:i,min:e,name:t,property:t}),kr=t=>({...Vt(`${t}Raw`,-32768,32767),optional:!0,tenths:t}),ja=[Vt("connection",0,1e6),Pl("voltage",3276.8),Pl("current",3276.8),kr("qCurrent"),kr("dCurrent"),kr("qVoltage"),kr("dVoltage"),Vt("rpm",-32768,32767),Vt("controllerTemp",-50,205),Vt("motorTemp",-50,205),Vt("gear",0,3),Vt("flags",0,255),Vt("status",0,255),Vt("faults",0,4294967295),{...Vt("batteryLevel",0,100),optional:!0}],za=[{decimals:7,max:90,min:-90,name:"latitude",optional:!0,property:"latitude"},{decimals:7,max:180,min:-180,name:"longitude",optional:!0,property:"longitude"},{decimals:1,max:360,min:0,name:"heading",optional:!0,property:"heading"}],Ka=[{decimals:1,max:21e3,min:-21e3,name:"elevation",optional:!0,property:"altitude"},{decimals:1,max:1e5,min:0,name:"elevationAccuracy",optional:!0,property:"altitudeAccuracy"}],Ya=[{decimals:1,max:1e7,min:0,name:"accuracy",property:"accuracy"},{decimals:3,max:200,min:0,name:"speed",optional:!0,property:"speed"}],Te=(t,e)=>+t.toFixed(e),yu=(t,{decimals:e,property:i,tenths:r})=>{const s=t[i]??null,n=(r&&t[r])??null;return s!==null?Te(s,e):n===null?null:Te(n*10,e)},ku=(t,e)=>e.flatMap(i=>{const r=yu(t,i);return r===null?[]:[`${i.name}=${r}`]}).join(" "),Yb=t=>ku(t,ja),Xb=(t,e)=>[ku(t,[...e?[...za,...Ka]:[],...Ya]),...t.derived?["calculated=1"]:[]].join(" "),cn=(t,e,i,r=[])=>({columns:["seconds",...e.map(s=>s.name),...r.map(s=>s.name)],rows:t.map(s=>[Te((s.time-i)/1e3,3),...e.map(n=>yu(s,n)),...r.map(n=>n.value(s))])}),Qb=t=>{const e=i=>!!i?.rows;return`{
${Object.entries(t).map(([i,r])=>{const s=e(r)?`{"columns": ${JSON.stringify(r.columns)}, "rows": [${r.rows.map(n=>`
${JSON.stringify(n)}`).join(",")}
]}`:JSON.stringify(r);return`${JSON.stringify(i)}: ${s}`}).join(`,
`)}
}
`},Jb=t=>{const e=Rs(t),{hills:i,perDistance:r,rpmPerSpeed:s}=e,n=(a,o)=>a==null?null:Te(a,o);return{distanceMeters:n(e.distance,0),distanceSeconds:n(e.distanceTime/1e3,0),highestMetersPerSecond:n(e.highestSpeed,2),positiveCurrentWh:n(e.positive,1),negativeCurrentWh:n(e.negative,1),energySeconds:n(e.energyTime/1e3,0),positiveCurrentWhPerKm:n(r&&r.positive*1e3,2),negativeCurrentWhPerKm:n(r&&r.negative*1e3,2),climbLowMeters:n(i?.climb?.low,0),climbHighMeters:n(i?.climb?.high,0),descentLowMeters:n(i?.descent?.low,0),descentHighMeters:n(i?.descent?.high,0),rpmPerKmh:n(s&&s.middle/3.6,3),rpmPerKmhLow:n(s&&s.low/3.6,3),rpmPerKmhHigh:n(s&&s.high/3.6,3)}},Zb=t=>{const e=t.find(i=>i.altitude!==null)?.altitude??0;return t.map(i=>({...i,altitude:i.altitude===null?null:Te(i.altitude-e,1),heading:null,latitude:null,longitude:null}))},Xa=t=>t.some(e=>e.latitude!==null),Cs=t=>t.some(e=>e.altitude!==null),ty=({fixes:t,info:e},i)=>{const r={hills:Cs(t),positions:Xa(t)};return e.imported&&!e.leftOut?null:lu.filter(s=>r[s]?!i[s]:e.leftOut?.includes(s))},ey=(t,e)=>{const{events:i,info:r,raw:s,samples:n}=t,{started:a}=r,o=e.positions&&Xa(t.fixes),l=e.hills&&Cs(t.fixes),h=Zb(t.fixes),c=f=>Te((f-a)/1e3,3),d=c(r.ended??r.saved),p=f=>Math.min(d,c(f));return Qb({format:wu,version:vu,description:Gb,app:r.app,started:new Date(a).toISOString(),seconds:d,cutOff:r.unfinished,note:r.note,weightKg:r.weight===null?null:Te(r.weight,2),positions:o,hills:l,leftOut:ty(t,e),elevationFrom:l?o?"sea level":"first value":null,summary:Jb({...t,fixes:l?h:h.map(f=>({...f,altitude:null}))}),settings:[...nr(i)].map(([f,g])=>({connection:f,bytes:g,values:Object.fromEntries(Yt.map(w=>[w,L(g,A[w])]))})),events:i.flatMap(({kind:f,time:g})=>f==="settings"||f==="lost"?[]:[{seconds:p(g),kind:f}]),controller:cn(n,ja,a),gps:cn(o?t.fixes:h,[...o?za:[],...l?Ka:[],...Ya],a,[{name:"calculated",value:f=>+f.derived},{name:"measured",value:({measured:f})=>f==null?null:c(f)}]),...s&&{messages:cn(s.messages,[],a,[{name:"kind",value:f=>f.isSent?"sent":"received"},{name:"bytes",value:f=>f.bytes}])},...s?.can&&{can:{clocks:s.can.clocks,count:s.can.count,lost:i.flatMap(f=>f.kind==="lost"?[{seconds:p(f.time),count:f.count}]:[]),packed:s.can.packed}}})},vt=t=>new m("rideFile",`REV_6501 Not valid in this file: ${t}`),Ue=t=>typeof t=="object"&&t!==null&&!Array.isArray(t),It=(t,e,i,r)=>{if(typeof t!="number"||!(t>=e&&t<=i))throw vt(r);return t},Mr=(t,e,i)=>{if(typeof t!="string")throw vt(i);return t.slice(0,e)},we=(t,e,i)=>{if(!Array.isArray(t)||t.length>e)throw vt(i);return t},Yn=(t,e,i,r,s,n=qb)=>{if(!Ue(t))throw vt(s);const a=we(t.columns,100,`${s} columns`),o=a.indexOf("seconds"),l=e.map(c=>{const{name:d,tenths:p}=c,f=!!p&&!a.includes(d),g=a.indexOf(f?p:d);if(g<0&&!c.optional)throw vt(`${s} without ${d}`);return{...c,factor:f?10:1,index:g}});let h=0;return we(t.rows,n,`${s} rows`).map((c,d)=>{const p=we(c,100,`${s} row ${d+1}`);h=It(p[o],h,r,`${s} row ${d+1}, seconds`);const f=Object.fromEntries(l.map(({decimals:g,factor:w,index:k,max:b,min:T,name:M,optional:y,property:N})=>{const S=p[k]??null,x=`${s} row ${d+1}, ${M}`;if(S===null&&y)return[N,null];const V=It(S,T/w,b/w,x),P=w===1?V:Te(V*w,g);if(!g&&!Number.isInteger(P))throw vt(x);return[N,P]}));return{cells:p,names:a,row:{...f,time:i+Math.round(h*1e3)}}})},iy=(t,e,i)=>{if(!Ue(t))throw vt("settings");const r=we(t.bytes,119,"settings");if(r.length!==119||r.some(s=>!Number.isInteger(s)||+s<0||+s>255))throw vt("settings");return{connection:It(t.connection,0,1e6,"connection"),kind:"settings",n:i,settings:r,time:e}},ry=(t,e,i)=>t===void 0?null:Yn(t,[],e,i,"messages",jb).map(({cells:r,names:s,row:n},a)=>{const o=`messages row ${a+1}`,l=Mr(r[s.indexOf("bytes")],2*Kb,o),h=r[s.indexOf("kind")];if(!/^([0-9a-f]{2})*$/.test(l)||h!=="sent"&&h!=="received")throw vt(o);return{bytes:l,isSent:h==="sent",time:n.time}}),sy=(t,e)=>{if(t===void 0)return null;if(!Ue(t)||typeof t.packed!="string")throw vt("can");return{can:{clocks:we(t.clocks,mg,"clocks").map(i=>{if(!Ue(i))throw vt("clocks");const r=(s,n)=>It(i[s],-n,n,`clocks, ${s}`);return{accuracy:i.accuracy===null?null:r("accuracy",Number.MAX_SAFE_INTEGER),drift:r("drift",1),offset:r("offset",Number.MAX_SAFE_INTEGER)}}),count:It(t.count,1,zb,"can count"),packed:t.packed},lost:we(t.lost,bu,"lost").map(i=>{if(!Ue(i))throw vt("lost");return{count:It(i.count,1,Number.MAX_SAFE_INTEGER,"lost"),seconds:It(i.seconds,0,e,"lost")}})}},ny=t=>["clock","hidden","shown"].includes(t),ay=t=>{let e;try{e=JSON.parse(t)}catch{throw vt("not JSON")}if(!Ue(e)||e.format!==wu)throw vt("format");if(e.version!==vu)throw new m("rideVersion","REV_6502 Another version");const i=Date.parse(Mr(e.started,40,"started"));It(i,0,hn,"started");const r=(hn-i)/1e3,s=It(e.seconds,0,r,"seconds"),n=Yn(e.controller,ja,i,s,"controller").map(S=>S.row),a=Yn(e.gps,[...za,...Ka,...Ya],i,s,"gps").map(({cells:S,names:x,row:V})=>{const P=S[x.indexOf("measured")]??null;return{...V,derived:S[x.indexOf("calculated")]===1,measured:P===null?null:i+Math.round(1e3*It(P,-41024448e5,hn,"measured"))}}),o=ry(e.messages,i,s),{can:l=null,lost:h=[]}=sy(e.can,r)??{},c=(o||l)&&{can:l,messages:o??[]},d=S=>i+Math.round(1e3*Math.min(S,s)),p=we(e.settings,1e3,"settings").map((S,x)=>iy(S,i,x+1)),f=we(e.events,bu,"events").map((S,x)=>{if(!Ue(S)||!ny(S.kind))throw vt("events");const V=It(S.seconds,0,r,"events");return{kind:S.kind,n:p.length+x+1,time:d(V)}}),g=h.map((S,x)=>({count:S.count,kind:"lost",n:p.length+f.length+x+1,time:d(S.seconds)})),w=S=>f.filter(x=>x.kind===S).length,k=i+Math.round(s*1e3),b={app:Mr(e.app,100,"app"),clockJumps:w("clock"),cutOffNews:!1,distance:null,ended:k,exported:!0,fixes:a.length,hidden:w("hidden"),id:0,imported:!0,...c&&{clocks:l?.clocks??[],frames:l?.count??0,messages:c.messages.length},...Array.isArray(e.leftOut)&&{leftOut:lu.filter(S=>e.leftOut.includes(S))},negative:null,note:Mr(e.note,500,"note"),positive:null,rows:n.length+a.length,saved:k,started:i,unfinished:e.cutOff===!0,weight:(e.weightKg??null)===null?null:It(e.weightKg,1,1e4,"weightKg")},T={events:[...p,...f,...g],fixes:a,info:b,...c&&{raw:c},samples:n},{distance:M,negative:y,positive:N}=Rs(T);return{...T,info:{...b,distance:M,negative:y,positive:N}}},oy=24576,ly=5e3*24,Tu=async(t,e,i)=>{const r=t.getReader();let s=new Uint8Array(e),n=0;try{for(;;){const{done:a,value:o}=await r.read();if(a)break;for(let l=0;l<o.length;){const h=o.subarray(l,l+e-n);s.set(h,n),n+=h.length,l+=h.length,n===e&&(await i(s),s=new Uint8Array(e),n=0)}}n&&await i(s.slice(0,n))}finally{r.cancel().catch(()=>{})}},hy=async t=>{const{readable:e,writable:i}=new CompressionStream("gzip"),r=i.getWriter(),s=[],n=async()=>{try{await t(a=>r.write(a.slice())),await r.close()}catch(a){throw await r.abort(a).catch(()=>{}),a}};return await Promise.all([n(),Tu(e,oy,a=>{s.push(btoa(String.fromCharCode(...a)))})]),s.join("")},Pr=t=>new m("rideFile",`REV_6509 Not valid in the CAN messages: ${t}`),cy=(t,e)=>{const i=new DataView(t.buffer,t.byteOffset,t.length);for(let r=0;r<t.length;r+=24){const s=i.getFloat64(r);if(!(s>=0&&s<=Number.MAX_SAFE_INTEGER)||i.getUint16(r+12)>=e||(i.getUint8(r+14)&-129)>15||i.getUint8(r+15)>8)throw Pr("a message")}},dy=async({clocks:t,count:e,packed:i},r)=>{let s=0;try{const n=Uint8Array.from(atob(i),o=>o.charCodeAt(0)),a=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"));await Tu(a,ly,async o=>{if(s+=o.length/24,s>e||!Number.isInteger(s))throw Pr("their number");cy(o,t.length),await r(o)})}catch(n){throw n instanceof m?n:Pr(`${n}`)}if(s!==e)throw Pr("their number")},uy=class extends cu{constructor(){super("revvia-rides","rows","revvia-ride-")}async append(t,e,i){if(!await this.yo({chunk:e.samples.length||e.fixes.length||e.messages?.length||e.frames?.length?e:null,count:t.rows+(t.messages??0)+(t.frames??0),events:i,info:t},t.imported))throw new m("rideOpening","REV_6508 It is gone")}},dn=5e3,Tr=()=>({fixes:[],messages:[],samples:[]}),es=({all:t})=>(t??[]).filter(e=>e.cutOffNews),Wi=({phase:t})=>t!=="idle",he=class{constructor(t=u(uy),e=u(X),i=u(Xt)){this.r=t,this.c=e,this.et=i,this.can=new lb,this.controls=new j(0),this.controlsWanted=new nt,this.timing={clockJump:1e3,paint:50,store:2e3,write:3e4},this.It=u(ys),this.ui=Tr(),this.be=0,this.Jr=new Kn,this.H=[],this.ye=new Set,this.N=u(ui),this.T=u(dt),this.pi=null,this.p=null,this.D=new Set,this.Nt=new j({all:null,held:[],space:null}),this.kt=1,this.a=u(Z),this.Qt=()=>{},this.k=u(le),this.i=u(J),this.e=new j({error:null,info:null,isOpening:!1,phase:"idle"}),this.ct=null,this.Tt=new ye,this.W=u(Ke),this.Jt=Promise.resolve(),this.s=(r,s)=>this.T.get(r,s),document.addEventListener("visibilitychange",()=>this.rn()),window.addEventListener("pagehide",()=>this.E())}clearError(){this.t({error:null})}async clearCutOff(){try{for(const{id:t}of es(this.listSnapshot()))await this.r.update(t,e=>({...e,cutOffNews:!1}))}catch(t){this.j(t)}await this.refresh()}list(){return this.Nt.asObservable()}listSnapshot(){return this.Nt.getValue()}async load(t,e=!1){try{const i=await this.r.get(t);if(!i)throw new m("recordingDeleted","REV_6503 It is gone");const r=await this.r.events(t),{messages:s,...n}=Tr();let a=0;const o=c=>this.r.forEachChunk(t,async d=>{d.fixes.forEach(p=>n.fixes.push(p)),d.samples.forEach(p=>n.samples.push(p)),c&&d.messages?.forEach(p=>s.push(p)),c&&d.frames?.length&&(a+=d.frames.length/24,await c(d.frames))});if(!e||i.messages===void 0)return await o(),{...n,events:r,info:i};const l=await hy(o),h=i.clocks??[];return{...n,events:r,info:i,raw:{can:a?{clocks:h,count:a,packed:l}:null,messages:s}}}catch(i){return this.j(i),null}}markExported(t){return this.R(t,{exported:!0})}async openFile(t){if(this.snapshot().isOpening)return null;this.t({error:null,isOpening:!0}),await new Promise(r=>setTimeout(r,this.timing.paint));let e=null,i=()=>{};try{if(t.size>2e8)throw new m("rideFileSize","REV_6504 Too big");const r=await t.text().catch(()=>{throw new m("fileRead","REV_6505 Reading failed")}),{events:s,info:n,...a}=ay(r),{id:o,...l}=n;e=await this.r.create({...l,ended:null}),this.pi=e,i=this.r.hold(e),await this.Yh({...n,id:e},s,a)}catch(r){e!==null&&await this.r.remove(e).catch(()=>{}),e=null,this.j(r)}return this.pi!==null&&(this.ye.add(this.pi),this.pi=null,i()),await this.refresh(),this.t({isOpening:!1}),e}async refresh(){try{let t=await this.r.list();const e=(await this.r.held()).filter(r=>!this.ye.has(r)),i=t.filter(({ended:r,id:s})=>r===null&&!e.includes(s)&&s!==this.pi&&s!==this.p?.id);for(const{id:r,imported:s}of i)s?await this.r.remove(r,n=>n.ended===null):await this.r.update(r,n=>n.ended===null?{...this.ke(n),cutOffNews:!0}:null);i.length&&(t=await this.r.list()),this.Nt.next({all:t.filter(r=>r.id!==this.pi).sort((r,s)=>s.started-r.started),held:e.filter(r=>r!==this.p?.id),space:await this.r.space()})}catch(t){this.j(t)}}async remove(t){try{const e=await this.r.held();t!==this.p?.id&&(!e.includes(t)||this.ye.has(t))&&await this.r.remove(t)}catch(e){this.j(e)}await this.refresh()}async setNote(t,e){await this.R(t,{exported:!1,note:e})}async setWeight(t,e){e===null?this.a.weight.reset():this.a.weight.setItem(e),await this.R(t,{exported:!1,weight:e})}snapshot(){return this.e.getValue()}async start(){if(Wi(this.snapshot()))return;this.t({error:null,phase:"starting"});const t=v(),e={app:ha("2027-01-02T15:51:59.680Z","f649ac84d0db5fdcb5655537d8c4323b70d3735e"),clockJumps:0,cutOffNews:!1,distance:null,ended:null,exported:!1,fixes:0,frames:0,hidden:0,imported:!1,messages:0,negative:null,note:"",positive:null,rows:0,saved:t,started:t,unfinished:!1,weight:this.a.weight.getItem()};try{this.r.protect();const r=await this.r.create(e);this.p={...e,id:r},this.Qt=this.r.hold(r)}catch(r){this.t({phase:"idle"}),this.j(r);return}this.be=v()-performance.now(),this.Jr=new Kn,this.ui=Tr(),this.H=[],this.D.clear(),this.kt=1,this.ct=this.p,this.Jt=Promise.resolve(),this.W.request("ride"),this.N.use("ride"),this.Tt=new ye,this.Tt.add(this.c.live().subscribe(()=>this.Xh(this.et.latest))),this.Tt.add(this.N.fixes().subscribe(r=>this.Qh(r))),this.Jh();const i=setInterval(()=>this.E(),this.timing.store);this.Tt.add(()=>clearInterval(i)),this.t({info:this.p,phase:"recording"}),es(this.listSnapshot()).length&&await this.clearCutOff()}state(){return this.e.asObservable()}async stop(){if(!this.p||this.snapshot().phase!=="recording")return null;const{id:t}=this.p;this.t({phase:"stopping"}),this.Tt.unsubscribe(),this.It.hearAll(!1),this.N.release("ride"),this.W.release("ride"),this.Ro(),this.p={...this.p,ended:v()},this.E(),this.can.end(),await q(this.Jt,this.timing.write,()=>(this.ct=this.ke(this.ct),new m("storageFailed","REV_6507 Storing took too long"))).catch(s=>this.j(s));const{frames:e,rows:i}=this.ct,r=!i&&!e;return this.ye.add(t),this.Qt(),this.p=null,r&&await this.r.remove(t).catch(()=>{}),await this.refresh(),this.t({info:null,phase:"idle"}),r?null:t}U(t){this.H.push({kind:t,n:this.kt,time:v()}),this.kt+=1}Qh(t){this.ui.fixes.push(t),this.Jr.addFix(t)}Xh(t){const{connection:e}=t;if(!this.D.has(e)){this.D.add(e);const i=this.i.snapshot().controller?.original;i&&(this.H.push({connection:e,kind:"settings",n:this.kt,settings:i,time:t.time}),this.kt+=1)}this.ui.samples.push(t),this.Jr.addSample(t)}Zh({bytes:t,kind:e}){this.ui.messages.push({bytes:t.replace(/ /g,""),isSent:e==="TX",time:v()})}async R(t,e){try{if(!await this.r.update(t,i=>({...i,...e})))throw new m("recordingDeleted","REV_6506 It is gone")}catch(i){this.j(i)}await this.refresh()}Ro(){const t=v()-performance.now();if(Math.abs(t-this.be)>this.timing.clockJump){const e=this.p;this.U("clock"),this.p={...e,clockJumps:e.clockJumps+1}}this.be=t}ke(t){return{...t,ended:t.saved,unfinished:!0}}j(t){this.t({error:_t(t,this.s)})}async Yh(t,e,{fixes:i,raw:r,samples:s}){const{can:n=null,messages:a=[]}=r??{},o=Math.max(1,i.length,a.length,s.length);let l=e,h={...t,ended:null,...r&&{frames:0,messages:0},rows:0};const c=async(d,p)=>{const{frames:f,messages:g}=d;h={...h,...r&&{frames:h.frames+(f?.length??0)/24,messages:h.messages+(g?.length??0)},rows:h.rows+d.fixes.length+d.samples.length};const w=l;l=[],await this.r.append(p?{...h,ended:t.ended}:h,d,w)};for(let d=0;d<o;d+=dn){const p=f=>f.slice(d,d+dn);await c({fixes:p(i),messages:p(a),samples:p(s)},!n&&d+dn>=o)}n&&(await dy(n,d=>c({fixes:[],frames:d,samples:[]},!1)),await c({fixes:[],samples:[]},!0))}Jh(){this.can.begin(),this.Tt.add(this.k.messages().subscribe(t=>this.Zh(t))),this.Tt.add(this.It.canPackets().subscribe(({frames:t,lost:e,received:i,source:r})=>{this.can.lose(e),this.can.add(r,t,i)})),this.It.hearAll(!0)}E(){if(!this.p)return;this.p.ended===null&&this.Ro();const{clocks:t,frames:e,lost:i}=this.can.take();i&&(this.H.push({count:i,kind:"lost",n:this.kt,time:v()}),this.kt+=1);const r={...this.ui,frames:e},s=this.H,{fixes:n,messages:a,samples:o}=r;this.ui=Tr(),this.H=[],this.p={...this.p,...this.Jr.totals,clocks:t,fixes:this.p.fixes+n.length,frames:this.p.frames+e.length/24,messages:this.p.messages+a.length,rows:this.p.rows+n.length+o.length,saved:v()};const l=this.p,h=l.ended!==null;this.Jt=this.Jt.then(async()=>{if(!this.ct?.unfinished)try{await this.r.append(l,r,s),this.ct=l}catch(c){this.ct=this.ke(this.ct),this.ir(c,h)}}),this.t({info:l})}ir(t,e){const{id:i}=this.ct;this.r.update(i,r=>this.ke(r)).catch(()=>{}).then(()=>e?null:this.stop()).then(()=>this.j(t))}t(t){this.e.next({...this.snapshot(),...t})}rn(){!this.p||this.p.ended!==null||(document.visibilityState==="hidden"?(this.p={...this.p,hidden:this.p.hidden+1},this.U("hidden"),this.E()):this.U("shown"))}},py=3,fy=65536,my=()=>Promise.reject(new m("serialNotSilent","REV_6619 There is nobody to ask")),gy=class{constructor(){this.timing={answer:1e3,check:1e4,close:3e3,drain:100,open:15e3},this.P=null,this.Y=Promise.resolve(),this.sn=null,this.Gt=0,this.rr=!1,this.A=null,this.nn=Promise.resolve(null),this.w=null,this.C=0,this.V=null,this.supported()&&(navigator.serial.addEventListener("disconnect",({target:t})=>{t&&t===this.w&&this.Ue("REV_6602 The adapter was unplugged")}),window.addEventListener("pagehide",()=>{const t=this.A;t?.closing.length&&this.J(t,...t.closing).catch(()=>{})}))}get isBridge(){return!!this.P}async finish(){await this.P?.finish(),this.A&&await new Promise(t=>setTimeout(t,this.timing.drain)),await this.stop()}async start(t,e,i=my){const r=this.C+=1,s=()=>r!==this.C;try{if(this.P)return await this.P.start(t,e);if(this.w??=await this._i(),s()||!this.w)return null;const n=this.w;if(Xr(n))return this.P=new yd(async()=>fd(n),"USB adapter"),await this.P.start(t,e);if(!Yo(n.getInfo()))throw new m("serialUnknown","REV_6603 This is another USB device");if(await this.Y,s())return null;const a=Rd(n);ca("recording",a),this.sn=a;const o=await this.st(n,s);if(!o)return null;const l=await this.tc(o);return l.kind==="silent"?await this.zt(o,t,e):await this.ec(o,t,e,i),s()?(await this.Ge(),null):(this.l(o,l),[`CAN adapter ${tr(_i[0].usbVendorId,_i[0].usbProductId)}, slcan protocol`,...l.kind==="silent"?[`CANable 2.5 software with version ${l.version}`,"sample point 75.0 %","it may not report every loss"]:[`first CANable 2 software ${l.version}`,"it does not only listen but confirms frames","sample point probably 88.2 %","it reports no losses and no errors"],"times from when frames arrived"].join(", "))}catch(n){if(s())return await this.Y,null;throw await this.Ge(),this.P=null,this.w=null,this.rr=!0,n instanceof m?n:new m("usbSetup",`REV_6604 ${n}`)}}async stop(){this.C+=1,await this.P?.stop(),await this.nn,await this.Ge()}supported(){return"serial"in navigator}F(t,e,i,r){const s=new Promise((n,a)=>{this.V={accept:i,done:o=>o?a(o):n()}});return s.catch(()=>{}),q(this.J(t,...e).then(()=>s),this.timing.answer,r).finally(()=>this.V=null)}async _i(){const t=this.rr?null:await this.D();if(t)return t;try{return await navigator.serial.requestPort({filters:[..._i,hd]})}catch(e){if($t(e)==="NotFoundError")return null;throw new m("blocked",`REV_6605 ${e}`)}}async D(){const t=(await Promise.resolve(navigator.serial.getPorts?.()).catch(()=>[]))?.filter(e=>(Yo(e.getInfo())||Xr(e))&&e.connected!==!1);return t?.length===1?t[0]:null}Ge(){const t=this.sn,e=this.A;return this.sn=null,e&&(this.A=null,this.V?.done(new Error("REV_6606 The port was closed")),this.Y=this.Ts(e)),this.Y.then(()=>da("recording",t)),this.Y}async B(t,e){await this.F(t,[e],i=>this.Co(e,i),()=>new Error(`REV_6607 No answer to ${e}`))}async tc(t){let e=null;return await this.F(t,[Sa,B.CLOSE,B.VERSION],({text:i})=>(e=Ci(i),!!e),()=>new m("serialUnknown","REV_6609 It did not say a version that is known")),e}Co(t,{kind:e,text:i}){if(e==="answer"&&i!=="#")throw new Error(`REV_6610 ${t} failed: "${i}"`);return e==="answer"}async zt(t,e,i){const r=this.ii(e);await this.B(t,B.REPORTS),await this.B(t,r),await this.B(t,B.SILENT),t.commands.confirmSilent(),t.sink=i,t.closing=[B.CLOSE],await this.F(t,[B.OPEN_SILENT],s=>{if(this.Co(B.OPEN_SILENT,s),s.text.startsWith(">")&&s.text!==">Operation Mode: Monitoring")throw new m("serialNotSilent",`REV_6612 It does not only listen: ${s.text}`);return s.text===Ig},()=>new m("serialNotSilent","REV_6613 It did not say that it only listens"))}Ue(t){const e=this.A;if(this.w=null,e){const i=new m("usbLost",t);this.V?.done(new m("usbUnplugged",t));const{sink:r}=e;e.sink=null,r?.failed(i)}}async st(t,e){const i=t.open({baudRate:115200,bufferSize:fy});this.nn=q(i,this.timing.open,()=>new Error("Opening took too long")).then(()=>null,n=>(i.then(()=>t.close()).catch(()=>{}),n));const r=await this.nn;if(r)throw new m("serialAccess",`REV_6614 Opening the port failed: ${r}`);if(e())return this.Y=t.close().catch(()=>{}),await this.Y,null;const s={closing:[],commands:new Cg,port:t,reader:null,reading:Promise.resolve(),sink:null,writer:t.writable.getWriter()};return s.writer.closed.catch(()=>{}),this.A=s,s.reading=this._(s),s}async ec(t,e,i,r){const s=this.ii(e);t.closing=[B.CLOSE];const n=await this.ic(r(e));t.closing=[B.CLOSE,B.AUTO_RETRY_ON],await this.F(t,[B.CLOSE,B.AUTO_RETRY_OFF,s,B.SILENT,B.VERSION],({text:a})=>Ci(a)?.kind==="first",()=>new Error("REV_6620 No answer before opening")),t.commands.confirmNormal(n),t.sink=i,await this.J(t,B.OPEN_NORMAL)}async _(t){const{port:e}=t,i=new Ed;let r="the port is closed";for(;this.A===t&&e.readable;){const s=e.readable.getReader();t.reader=s;try{for(;;){const{done:n,value:a}=await s.read();if(n)break;this.Z(t,i.add(a),v()*1e3)}break}catch(n){r=n,e.readable&&t.sink?.lost(null,null)}finally{t.reader=null,s.releaseLock()}}this.A===t&&this.Ue(`REV_6615 Reading failed: ${r}`)}Z(t,e,i){let r=[];const s=()=>{r.length&&(t.sink?.frames(r,i),r=[])};this.Gt=v();for(const n of e)if(!this.rc(n)){if(n.kind==="frame"){r.push({...n.frame,time:i});continue}Ci(n.text)||(s(),n.kind==="damaged"?t.sink?.damaged():n.kind==="error"&&(n.lost&&t.sink?.lost(null,null),n.busError&&t.sink?.busErrors(1)))}s()}async Ts({closing:t,port:e,reading:i,writer:r,...s}){const{close:n}=this.timing,a=o=>q(o,n,()=>new Error("Too long")).catch(()=>{});t.length&&await a(r.write(s.commands.bytes(...t)).then(()=>r.close())),r.releaseLock(),await a(s.reader?.cancel()??Promise.resolve()),await a(i),await a(e.close())}ii(t){const e=Ta(t);if(!e)throw new m("usbBitRate",`REV_6611 No command for ${t} kbit/s`);return e}rc(t){const e=this.V;if(!e)return!1;try{if(!e.accept(t))return!1;e.done()}catch(i){e.done(i)}return this.V=null,!0}ic(t){return new Promise((e,i)=>{this.V={accept:()=>!1,done:i},t.then(e,i)}).finally(()=>this.V=null)}async l(t,{kind:e}){const i=e==="silent";let r=0;for(;;){if(await new Promise(a=>setTimeout(a,this.timing.check)),this.A!==t||!t.sink)return;if(v()-this.Gt<this.timing.check){r=0;continue}let s="";try{await this.F(t,[i?B.SILENT:B.VERSION],a=>i?(s=a.kind==="answer"?a.code:"",a.kind==="answer"):!!Ci(a.text),()=>new Error("REV_6616 No answer")),r=0}catch{r+=1}const n=i&&!r&&s!=="4";if((n||r>=py)&&this.A===t){t.sink?.lost(null,null),this.Ue(n?"REV_6617 The adapter left the bus":"REV_6618 The adapter does not answer any more");return}}}async J({commands:t,writer:e},...i){await e.write(t.bytes(...i))}},Ll=[{productId:24687,vendorId:7504},{productId:8995,vendorId:4617},{productId:24687,vendorId:7378},{productId:4280,vendorId:5840},{productId:3888,vendorId:5840},{productId:51713,vendorId:4617}],_e=(function(t){return t[t.HOST_FORMAT=0]="HOST_FORMAT",t[t.BIT_TIMING=1]="BIT_TIMING",t[t.MODE=2]="MODE",t[t.LIMITS=4]="LIMITS",t[t.TIMESTAMP=6]="TIMESTAMP",t})({});var un=12,wy=8,vy=1,by=2,yy=4,ky=1,Ty=4294967295,Os=(...t)=>{const e=new DataView(new ArrayBuffer(t.length*4));return t.forEach((i,r)=>e.setUint32(r*4,i,!0)),e.buffer},Sy=()=>Os(48879),$l=()=>Os(0,0),xy=t=>Os(1,1|t&16),Ey=t=>{const e=i=>t.getUint32(i*4,!0);return{features:e(0),clock:e(1),tseg1Min:e(2),tseg1Max:e(3),tseg2Min:e(4),tseg2Max:e(5),sjwMax:e(6),brpMin:e(7),brpMax:e(8),brpInc:e(9)}},Ay=(t,e)=>{const i=e>8e5?.75:.875;let r=null;const s=n=>Math.abs(n.samplePoint-i);for(let n=t.brpMin;n<=t.brpMax;n+=t.brpInc||1){const a=t.clock/(n*e);if(a<1+t.tseg1Min+t.tseg2Min)break;if(!Number.isInteger(a))continue;const o=Math.min(Math.max(Math.round(a*(1-i)),t.tseg2Min,a-1-t.tseg1Max),t.tseg2Max),l=a-1-o;if(l>=t.tseg1Min&&l<=t.tseg1Max){const h={brp:n,samplePoint:(1+l)/a,sjw:Math.max(1,Math.min(t.sjwMax,o>>1)),tseg1:l,tseg2:o};(!r||s(h)<s(r))&&(r=h)}}return r},Ry=({brp:t,sjw:e,tseg1:i,tseg2:r})=>{const s=i>>1;return Os(s,i-s,r,e,t)},Cy=(t,e)=>{if(t.byteLength<un)return{kind:"damaged"};const i=t.getUint32(4,!0),r=t.getUint8(8),s=t.getUint8(10);if(t.getUint32(0,!0)!==Ty||t.getUint8(9)!==0||s&by)return{kind:"other"};const n=(i&1073741824)!==0?0:Math.min(r,wy),a=un+(e?12:n);if(r>15||t.byteLength<a)return{kind:"damaged"};const o=!!(s&vy);if(i&536870912){const l=!!(i&yy)&&n>1&&!!(t.getUint8(13)&ky);return{kind:"error",lost:o||l}}return(i&1073741823)>>>0>(i&2147483648?536870911:2047)?{kind:"damaged"}:{frame:{data:new Uint8Array(t.buffer,t.byteOffset+un,n),dlc:r,id:i,time:0},kind:"frame",lost:o,timestamp:e?t.getUint32(20,!0):null}},Dl=2**32,Oy=class{constructor(){this.G=null}add(t,e){const{G:i}=this,r=i?i.device+e-i.host:t,s=t+Math.round((r-t)/Dl)*Dl;return this.G={device:s,host:e},s}},Iy=30,Ny=3,_y=255,pn=()=>v()*1e3,My=class{constructor(){this.timing={answer:1e3,drain:100,measure:1e4},this.g=null,this.rr=!1,this.A=null,this.C=0,this.Yt=0,this.supported()&&navigator.usb.addEventListener("disconnect",({device:t})=>{t===this.g&&(this.g=null)})}async finish(){this.A&&await new Promise(t=>setTimeout(t,this.timing.drain)),await this.stop()}async start(t,e){const i=this.C+=1,r=()=>i!==this.C;try{if(this.g??=await this._i(),r()||!this.g)return null;const s=await this.st(this.g);this.A=s;const{features:n,timing:a}=await this.sc(s,t);return r()?(await this.Ge(),null):(await this.zt(s,n,a,e,r),[`CAN adapter ${tr(s.device.vendorId,s.device.productId)}, gs_usb protocol`,n&16?"times from the adapter":"times from when frames arrived",`sample point ${(a.samplePoint*100).toFixed(1)} %`,"it may not report every loss"].join(", "))}catch(s){const n=r();if(await this.Ge(),n)return null;throw this.g=null,this.rr=!0,s instanceof m?s:new m("usbSetup",`REV_6301 ${s}`)}}async stop(){this.C+=1,await this.Ge()}supported(){return"usb"in navigator}async _i(){const t=this.rr?null:await this.D();if(t)return t;try{return await navigator.usb.requestDevice({filters:Ll})}catch(e){if($t(e)==="NotFoundError")return null;throw new m("blocked",`REV_6302 ${e}`)}}async Ge(){const t=this.A;this.A=null,t&&(await this.J(t,_e.MODE,0,$l()).catch(()=>{}),await this.an(t.device.close()).catch(()=>{}))}async D(){const t=(await Promise.resolve(navigator.usb.getDevices?.()).catch(()=>[]))?.filter(e=>Ll.some(({productId:i,vendorId:r})=>e.productId===i&&e.vendorId===r));return t?.length===1?t[0]:null}async zt(t,e,i,r,s){const{device:n,input:a}=t;await this.J(t,_e.BIT_TIMING,0,Ry(i));const o=()=>{const d=n.transferIn(a.endpointNumber,a.packetSize);return d.catch(()=>{}),d},l=Array.from({length:Iy},o);await this.J(t,_e.MODE,0,xy(e));const h=!!(e&16),c=new Oy;this._(l,o,h,c,r).catch(d=>{s()||r.failed(new m("usbLost",`REV_6303 Reading failed: ${d}`))}),h&&this.Cs(t,c,r,s)}async Cs(t,e,i,r){let s=!1;for(this.Yt=0;!r();){try{const n=pn(),a=await this.F(t,_e.TIMESTAMP,0,4),o=pn();if(r())return;i.clock(e.add(a.getUint32(0,!0),o),o,n-1e3),s=!0,this.Yt=0}catch{if(!s||r())return;if(this.Yt+=1,this.Yt>=Ny){i.lost(null,null),i.failed(new m("usbLost","REV_6312 The adapter does not answer any more"));return}}await new Promise(n=>setTimeout(n,this.timing.measure))}}async st(t){await t.open().catch(e=>{throw new m("usbAccess",`REV_6304 Opening failed: ${e}`)});try{t.configuration||await t.selectConfiguration(1);const e=t.configuration?.interfaces.find(({alternates:[r]})=>r?.interfaceClass===_y&&r.endpoints.some(s=>s.direction==="in")),i=e?.alternates[0].endpoints.find(r=>r.direction==="in");if(!e||!i)throw new m("usbUnknown","REV_6305 There is no interface for CAN");return await t.claimInterface(e.interfaceNumber).catch(r=>{throw new m("usbBusy",`REV_6306 Claiming failed: ${r}`)}),{device:t,input:i,interfaceNumber:e.interfaceNumber}}catch(e){throw await t.close().catch(()=>{}),e}}async _(t,e,i,r,s){for(;;){const{data:n,status:a}=await t.shift(),o=pn();if(this.Yt=0,a!=="ok")throw new Error(a);if(t.push(e()),!n?.byteLength)continue;const l=Cy(n,i);if(l.kind==="damaged")s.damaged();else if(l.kind==="error")l.lost?s.lost(null,null):s.busErrors(1);else if(l.kind==="frame"){const{frame:h,lost:c,timestamp:d}=l,p=d===null?o:r.add(d,o);c&&s.lost(null,p),s.frames([{...h,time:p}],o)}}}async sc(t,e){await this.J(t,_e.HOST_FORMAT,1,Sy());const i=Ey(await this.F(t,_e.LIMITS,0,40));if(!(i.features&1))throw new m("usbNotSilent","REV_6307 The adapter has no listen-only mode");const r=Ay(i,e*1e3);if(!r)throw new m("usbBitRate",`REV_6308 No timing for ${e} kbit/s with ${JSON.stringify(i)}`);return await this.J(t,_e.MODE,0,$l()),{features:i.features,timing:r}}async F({device:t,interfaceNumber:e},i,r,s){const{data:n,status:a}=await this.an(t.controlTransferIn({index:e,recipient:"interface",request:i,requestType:"vendor",value:r},s));if(a!=="ok"||!n||n.byteLength<s)throw new Error(`REV_6309 Request ${i} failed: ${a}`);return n}an(t){return q(t,this.timing.answer,()=>new Error("REV_6311 The adapter did not answer"))}async J({device:t,interfaceNumber:e},i,r,s){const{status:n}=await this.an(t.controlTransferOut({index:e,recipient:"interface",request:i,requestType:"vendor",value:r},s));if(n!=="ok")throw new Error(`REV_6310 Request ${i} failed: ${n}`)}},Fl=()=>({background:0,damaged:0,frames:0,interrupted:0,live:0,lost:0,lostUnknown:0,positions:0}),Py={accuracy:null,drift:0,offset:0},Ly=1e8,$y=20,Ul="the recording ended because of a problem",Be=({phase:t})=>t!=="idle",fn=(t,e)=>({id:t,lines:rb(t,e),marks:[],next:0}),ki=class{constructor(t={bluetooth:new yd,usb:new My,usbSerial:new gy},e=u(du),i=u(X)){this.on=t,this.r=e,this.c=i,this.timing={maxFrames:8192,maxWaiting:30,quiet:3e3,space:6e4,stop:3e4,store:2e3,write:6e4,clockJump:50,tick:500},this.closedCutOff=[],this.Oo=()=>{},this.m=0,this.Zr=!1,this.Te=!1,this.we=new Br,this.sr=0,this.Y=new Set,this.L=[],this.be=0,this.nr=0,this.or=[],this.H=[],this.fi=null,this.N=u(ui),this.ln=!1,this.T=u(dt),this.p=null,this.hn=-1/0,this.ts=0,this.cn=0,this.is=0,this.ye=new Set,this.Nt=new j({all:null,error:null,held:[],space:null,unfinished:[]}),this.mi={count:0,known:0,unknown:0},this.kt=1,this.rs=1,this.a=u(Z),this.Qt=()=>{},this.dn=()=>{},this.k=u(le),this.f=u(he),this.ss=null,this.e=new j({busErrors:!1,error:null,failed:null,info:null,interrupted:!1,lastSet:null,lowSpace:!1,marks:[],phase:"idle",question:null,quiet:!1,rate:0,result:null,script:fn(this.a.captureScript()||"none",this.a.captureOwnScript())}),this.ct=null,this.Tt=new ye,this.St=Fl(),this.V=0,this.W=u(Ke),this.Jt=Promise.resolve(),this.s=(r,s)=>this.T.get(r,s),document.addEventListener("visibilitychange",()=>this.rn()),window.addEventListener("pagehide",()=>{this.Y.forEach(r=>r()),this.E()})}agree(t){const{question:e}=this.snapshot();e&&(e.bitRate===t&&this.a.agreeBitRate(t),this.Zr=!0,this.t({question:null}),this.Oo(t))}clearError(){this.t({error:null,failed:null})}chooseScript(t){this.a.setCaptureScript(t),this.t({script:fn(t,this.a.captureOwnScript())})}async keep(t){try{(await this.r.held()).includes(t)||await this.r.update(t,e=>e.ended===null?{...e,ended:e.saved,unfinished:!0}:null)}catch(e){this.t({error:this.nt(e)})}await this.refresh()}list(){return this.Nt.asObservable()}listSnapshot(){return this.Nt.getValue()}async mark(t="",e=v()){if(!this.p||this.snapshot().phase!=="recording")return;const i={kind:"mark",mark:this.rs,n:this.kt,text:t,time:e};this.kt+=1,this.rs+=1,this.H.push(i),this.t({marks:[...this.snapshot().marks,i]});const{id:r}=this.p;await this.E()&&this.p?.id===r&&this.snapshot().phase==="recording"&&(this.t({lastSet:i}),navigator.vibrate?.(50))}async markNext(t=v()){const{phase:e,script:i}=this.snapshot(),r=i.lines[i.next];e==="recording"&&(this.t({script:r?{...i,marks:[...i.marks,this.rs],next:i.next+1}:{...i,marks:[]}}),await this.mark(r?"text"in r?r.text:this.T.english(`capture.line.${r.id}`):"",t))}async markExported(t,e=!0){await this.R(t,i=>e||!i.positions?{...i,exported:!0,exportedPart:!1}:{...i,exportedPart:!i.exported})}async open(t){const e=this.Ne(t);if(!(!e||Be(this.snapshot())))try{const i=(await this.r.events(t)).filter(au);Be(this.snapshot())||this.t({info:e,marks:i,result:null})}catch(i){this.t({error:this.nt(i)})}}async refresh(){try{const t=await this.r.list(),e=(await this.r.held()).filter(r=>!this.ye.has(r)),i=e.filter(r=>r!==this.p?.id);this.Nt.next({all:t,error:null,held:i,space:await this.r.space(),unfinished:t.filter(({ended:r,id:s})=>r===null&&!e.includes(s))})}catch(t){this.Nt.next({...this.listSnapshot(),error:this.nt(t)})}}async remove(t){try{await this.Re(t)}catch(e){this.t({error:this.nt(e)})}await this.refresh()}async removeAll(t){let e;for(const i of t)try{await this.Re(i)}catch(r){e??=r}e&&this.t({error:this.nt(e)}),await this.refresh()}onClosing(t){return this.Y.add(t),()=>{this.Y.delete(t)}}async scriptBack(){const{phase:t,script:e}=this.snapshot(),[i]=e.marks.slice(-1);t!=="recording"||i===void 0||(this.t({script:{...e,marks:e.marks.slice(0,-1),next:e.next-1}}),i!==null&&await this.setUndone(i,!0))}scriptSkip(){const{phase:t,script:e}=this.snapshot();t==="recording"&&e.next<e.lines.length&&this.t({script:{...e,marks:[...e.marks,null],next:e.next+1}})}setGps(t){t&&!this.wantsGps()&&(this.ln=!this.a.gps()),this.a.setCaptureGps(t),t&&(!this.a.gps()||["denied","off"].includes(this.N.snapshot().signal))?this.N.setEnabled(!0):!t&&this.ln&&!Wi(this.f.snapshot())&&(this.N.setEnabled(!1),this.ln=!1),this.lr()}async setNote(t,e){await this.No(t,{text:e})}setOwnScript(t){this.a.setCaptureOwnScript(t);const{script:e}=this.snapshot(),{lines:i}=fn(e.id,t),r=Math.min(e.next,i.length);this.t({script:{...e,lines:i,marks:e.marks.slice(0,Math.max(0,e.marks.length-(e.next-r))),next:r}})}async setUndone(t,e){await this.No(t,{undone:e})}snapshot(){return this.e.getValue()}async start(t,e){if(Be(this.snapshot()))return;const i=this.m+=1,r=this.on[t];this.ss=r,this.nc(),this.t({error:null,failed:null,info:null,marks:[],phase:"connecting",result:null});try{if(t==="bluetooth"&&(await this.ac(t,i),i!==this.m))return;const s=await r.start(e,this.oc(i),n=>this.F(n,i));if(s===null||i!==this.m){i===this.m&&this.t({phase:"idle"});return}await this.lc(t,e,s,i)}catch(s){i===this.m&&(this.m+=1,this.t({question:null}),await r.stop(),this.t({error:this.nt(s),failed:"start",phase:"idle"}))}}state(){return this.e.asObservable()}async stop(){const{phase:t}=this.snapshot();t==="connecting"?(this.m+=1,this.t({phase:"stopping",question:null}),await this.$e(this.ss.stop(),this.timing.stop),this.t({phase:"idle"})):t==="recording"&&await this.ge(null)}supported(t){return this.on[t].supported()}wantsGps(){return this.a.captureGps()&&this.a.gps()}F(t,e){return e===this.m&&this.a.hasAgreedBitRate(t)?(this.Zr=!0,Promise.resolve(t)):new Promise(i=>{e===this.m&&(this.Oo=i,this.t({question:{bitRate:t}}))})}async lc(t,e,i,r){const s=v(),n={...this.St,app:ha("2027-01-02T15:51:59.680Z","f649ac84d0db5fdcb5655537d8c4323b70d3735e"),bitRate:e,...this.Zr&&{confirmsFrames:!0},ended:null,...this.on[t].isBridge&&{isBridge:!0},saved:s,segments:[],source:i,sourceKind:t,started:s};this.r.protect();const a=await this.r.create(n);if(r!==this.m){await this.r.remove(a);return}this.p={...n,id:a},this.Qt=this.r.hold(a),this.ts=s,this.cn=s,this.W.request("recording"),this.U("source",i),this.Tt=this.hc(),this.Tt.add(this.cc());const o=setInterval(()=>this.dc(),this.timing.tick);this.Tt.add(()=>clearInterval(o)),this.t({info:this.hr(),phase:"recording"}),this.E(),this.fi&&await this.ge(this.fi)}U(t,e="",i={}){this.H.push({time:v(),...i,kind:t,n:this.kt,text:e}),this.kt+=1}async R(t,e,i=[]){try{await this.r.update(t,e,i)||this.wt(t)}catch(r){this.t({error:this.nt(r)})}await this.refresh()}async No(t,e){const{info:i,marks:r}=this.snapshot(),s=r.find(a=>a.mark===t);if(!i||!s)return;const n={...s,...e};this.t({marks:r.map(a=>a===s?n:a)}),this.p?(this.H.push(n),this.E()):await this.R(i.id,a=>a.exported||a.exportedPart?{...a,exported:!1,exportedPart:!1}:a,[n])}async ac(t,e){const i=await this.r.claim(t);if(e!==this.m)i?.();else if(i)this.dn=i;else throw new m("adapterInUse","REV_6405 Another tab uses the adapter")}_o(t,e,i){const r=v()-performance.now();Math.abs(r-this.be)>this.timing.clockJump&&this.Mo(`this phone or computer slept, or its clock was set: ${Math.round(r-this.be)} ms`),this.be=r,this.L[this.L.length-1].add(t,e,i)}hr(){return{...this.p,...this.St,segments:this.L.map(t=>t.relation()??Py)}}Ne(t){return this.listSnapshot().all?.find(e=>e.id===t)}j(t){this.fi??=t,this.ge(t)}async ge(t){if(!this.p||this.snapshot().phase!=="recording")return;this.t({phase:"stopping"}),this.E(),await this.$e(t?this.ss.stop():this.ss.finish(),this.timing.stop)||(this.St.lostUnknown+=1,this.U("lost",this.un(0,1))),this.fi&&this.U("source",Ul),this.m+=1,this.Tt.unsubscribe(),this.N.release("recording"),this.p={...this.p,ended:v()},this.E();const e=await this.qi();this.ye.add(e.id),this.Qt(),this.W.release("recording"),this.p=null,await this.$e(this.refresh(),this.timing.quiet);const i=this.fi;this.t({error:i&&this.nt(i),failed:i&&"recording",info:e,interrupted:!1,phase:"idle",rate:0,result:i?"short":"stored"})}wt(t){!this.p&&this.snapshot().info?.id===t&&this.t({info:null,marks:[],result:null})}$e(t,e){return q(t,e,()=>new Error("Too long")).then(()=>!0,()=>!1)}hc(){const t=this.k.messages().subscribe(({bytes:i,kind:r})=>this.U(r==="TX"?"sent":"received",i));let e="";return t.add(this.c.status().subscribe(({state:i})=>{i!==e&&(e=i,this.U("controller",i))})),t.add(this.c.live().subscribe(i=>{const r=pu(i,v(),this.c.snapshot().connection);this.St.live+=1,this.U("live","",{sample:r,time:r.time})})),t}cc(){let t=!1;const e=this.N.fixes().subscribe(i=>{(this.wantsGps()||Wi(this.f.snapshot()))&&(this.St.positions+=1,this.U("gps","",{fix:i,time:i.time}))});return this.lr(),e.add(this.N.state().subscribe(({signal:i})=>{i==="off"&&this.wantsGps()&&!t&&(t=!0,this.N.setEnabled(!0))})),e}un(t,e){return t?`${t} frames${e?", maybe more":""}`:"an unknown number of frames"}Mo(t){this.L[this.L.length-1]?.relation()!==null&&this.L.push(new $n),this.f.can.restart(this),this.U("clock",t,{clock:this.L.length-1}),this.L.length>1e3&&this.j(new m("adapterFormat","REV_6406 The clock of the adapter starts over all the time"))}nt(t){return _t(t,this.s)}Rs(t,e){const i=v();this._o(t[t.length-1].time,e),this.f.can.add(this,t,e);for(const r of t)this.we.add(r,this.L.length-1);this.St.frames+=t.length,this.ts=i,(this.we.count>=this.timing.maxFrames||i-this.is>=this.timing.store)&&this.E()}async Re(t){(await this.r.held()).includes(t)&&!this.ye.has(t)||(await this.r.remove(t),await this.r.get(t)||this.wt(t))}nc(){this.Te=!1,this.we=new Br,this.sr=0,this.L=[new $n],this.f.can.restart(this),this.be=v()-performance.now(),this.Zr=!1,this.or=[],this.nr=0,this.H=[],this.fi=null,this.p=null,this.hn=-1/0,this.is=v(),this.mi={count:0,known:0,unknown:0},this.kt=1,this.rs=1,this.ct=null,this.St=Fl(),this.V=0,this.Jt=Promise.resolve(),this.t({busErrors:!1,interrupted:!1,lastSet:null,lowSpace:!1,question:null,quiet:!1,rate:0,script:{...this.snapshot().script,marks:[],next:0}})}async E(){if(!this.p||this.Te)return!1;this.sr&&(this.U("errors",`${this.sr} errors on the bus`),this.sr=0),this.nr&&(this.U("damaged",`${this.nr} messages`),this.nr=0);const{known:t,unknown:e}=this.mi;(t||e)&&this.U("lost",`${this.un(t,e)}, in several places before this`),this.mi={count:0,known:0,unknown:0};const i={events:this.H.splice(0),frames:this.we.take(),info:{...this.hr(),saved:v()}};this.is=v(),this.V+=1;let r=!1;const s=this.Jt.then(async()=>{if(!this.Te)try{await this.r.append(i),this.ct=i.info,this.V-=1,r=!0}catch(n){this.ir(n)}});return this.Jt=s,this.V>this.timing.maxWaiting&&this.ir(new m("storageFailed","REV_6403 Storing takes too long")),await s,r}oc(t){const e=i=>(...r)=>{t===this.m&&!this.Te&&i(...r)};return{busErrors:e(i=>{this.sr+=i,this.hn=v()}),clock:e((i,r,s)=>this._o(i,r,s)),damaged:e(()=>{this.St.damaged+=1,this.nr+=1}),failed:e(i=>this.j(i)),frames:e((i,r)=>this.Rs(i,r)),interrupted:e(()=>{this.St.interrupted+=1,this.U("interrupted"),this.t({info:this.p&&this.hr(),interrupted:!0}),this.E()}),lost:e((i,r)=>{const s=i===null;if(this.f.can.lose(i??1),this.St[s?"lostUnknown":"lost"]+=i??1,this.mi.count+=1,this.mi.count>$y){this.mi[s?"unknown":"known"]+=i??1;return}this.U("lost",this.un(i??0,s?1:0),r===null?{}:{device:{segment:this.L.length-1,time:r}})}),restarted:e(i=>{this.St.lostUnknown+=1,this.Mo(i?"the adapter started again":"the adapter started again, or the clock of this phone or computer was set")}),resumed:e(()=>{this.U("resumed"),this.ts=v(),this.t({interrupted:!1,quiet:!1})})}}ir(t){this.Te||(this.Te=!0,this.j(t))}dc(){const t=v();t-this.is>=this.timing.store&&this.E(),t-this.cn>=this.timing.space&&(this.cn=t,this.r.space().then(n=>this.t({lowSpace:n!==null&&n<Ly})));const{frames:e}=this.St;this.or.push({frames:e,time:t}),this.or=this.or.slice(-5);const[i]=this.or,r=(t-i.time)/1e3,s=t-this.ts>=this.timing.quiet;this.t({busErrors:s&&t-this.hn<this.timing.quiet,info:this.hr(),quiet:s,rate:r?Math.round((e-i.frames)/r):0})}t(t){t.phase==="idle"&&(this.dn(),this.dn=()=>{}),this.e.next({...this.snapshot(),...t})}lr(){this.p&&!this.Tt.closed&&this.wantsGps()?this.N.use("recording"):this.N.release("recording")}rn(){const{phase:t}=this.snapshot();document.visibilityState==="hidden"&&this.Y.forEach(e=>e()),!(!this.p||!["recording","stopping"].includes(t))&&(document.visibilityState==="hidden"?(this.St.background+=1,this.U("background"),this.t({info:this.hr()}),this.E()):this.U("foreground"))}async qi(){let t;do t=this.Jt,await this.$e(t,this.timing.write)||this.ir(new m("storageFailed","REV_6407 Storing the end takes too long"));while(!this.Te&&t!==this.Jt);if(!this.Te)return this.ct;this.U("source",Ul);const[e]=this.H.slice(-1),{marks:i}=this.snapshot(),r=n=>({...n,ended:n.saved,unfinished:!0});let s=r(this.ct??this.p);return await this.$e(this.r.update(s.id,r,[...i,e]).then(n=>s=n??s),this.timing.quiet),s}},xi={error:null,isCancelled:!1,isPaired:!1,progress:0,step:"idle"},Qa=({step:t})=>t!=="idle"&&t!=="done",Su=class{constructor(){this.loadEsptool=()=>Ct(()=>import("./esptool-BIPpvFzD.js"),__vite__mapDeps([12,13,14,15,16,17,18,19,20,21,22,23,24,25])),this.loadFirmware=()=>rg(),this.pn=!1,this.h=u(ze),this.u=u(ki),this.e=new j(xi)}clear(){Qa(this.e.getValue())||this.R(xi)}async install(){if(!this.pn){this.pn=!0;try{if(Be(this.u.snapshot()))throw new m("installRecording","REV_7212 A recording is running");fm();const t=await this.uc();if(!t){this.R({...xi,isCancelled:!0});return}this.R({...xi,step:"loading"});const[e,i]=await Promise.all([this.loadFirmware(),this.pc()]),r=await dg({esptool:i,firmware:e,log:s=>this.h.event(s.trim()),onProgress:s=>this.R({progress:s}),onStep:s=>this.R({step:s}),port:t});this.R({isPaired:r,progress:1,step:"done"})}catch(t){this.h.event(`Installing the firmware: ${t}`),this.R({...xi,error:t})}finally{this.pn=!1}}}state(){return this.e.asObservable()}supported(){return"serial"in navigator&&!/Android/.test(navigator.userAgent)}R(t){this.e.next({...this.e.getValue(),...t})}async uc(){try{return await navigator.serial.requestPort({filters:[cd]})}catch(t){if($t(t)==="NotFoundError")return null;throw new m("blocked",`REV_7213 ${t}`)}}async pc(){try{const t=await this.loadEsptool();return await t.loadChipProgram(),t}catch(t){throw new m("firmwareMissing",`REV_7214 ${t}`)}}},Dy="/adapter",Fy=["unplug","plug","hold","choose"],Uy=["press","base","light"],Bl=class extends ${constructor(){super(),this.after=[],this.before=Fy,this.cancelled=!1,this.done=!1,this.error="",this.percent=0,this.running=!1,this.status="",this.gi=u(Su),this.supported=this.gi.supported(),this.l(this.gi.state(),e=>this.d(e))}onDestroy(){super.onDestroy(),location.pathname!==Dy&&this.gi.clear()}start(){this.gi.install()}d(e){const i=Math.floor(e.progress*100),r=e.step==="writing"&&i===100?"verifying":e.step,s=this.running;this.after=[...Uy,e.isPaired?"paired":"pair","use"],this.cancelled=e.isCancelled,this.done=r==="done",this.error=e.error?_t(e.error,this.s):"",this.percent=i,this.running=Qa(e),this.status=this.running||this.done?this.text(`install.state.${r}`):"",this.running!==s?setTimeout(()=>Ot(this[Y]?.host)):(this.error||this.cancelled)&&setTimeout(()=>this[Y]?.host.querySelector('[role="alert"]')?.scrollIntoView({block:"nearest"}))}};Bl=I([O("app-adapter",{style:_`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 45rem;
            overflow-wrap: anywhere;
            padding: 0.5rem;
        }

        h2 {
            font-size: 1.2em;
            margin: 1.25rem 0 0.25rem;
        }

        p {
            margin: 0.25rem 0 0.5rem;
        }

        ol {
            margin: 0.25rem 0 0.5rem;
            padding-inline-start: 1.75rem;
        }

        li {
            margin: 0.4rem 0;
        }

        figure {
            margin: 0.75rem 0;
            max-width: 22rem;
        }

        img {
            display: block;
            height: auto;
            width: 100%;
        }

        progress {
            height: 1.5rem;
            width: 100%;
        }

        .notice {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            margin: 0.5rem 0;
            padding: 0.25rem 0.5rem;
        }

        .error {
            background-color: var(--danger-bg);
            border-inline-start-color: var(--danger);
        }

        .result {
            background-color: var(--ok-bg);
            margin: 0.5rem 0;
            padding: 0.25rem 0.5rem;
        }

        .result h2 {
            margin-top: 0.25rem;
        }

        .main {
            font-size: min(1.2em, 9vw);
            margin: 0.5rem 0;
            min-height: 60px;
        }
    `,template:R`
        <page-title id="install.title"></page-title>
        <p>{{text('install.board')}}</p>
        <adapter-link></adapter-link>
        <p class="notice">⚠ {{text('install.warning')}}</p>
        <p *if="!supported" class="notice">{{text('install.unsupported')}}</p>
        <p *if="error" class="notice error" role="alert">{{error}}</p>
        <p *if="cancelled" class="notice" role="alert">
            {{text('install.cancelled')}}
        </p>
        <p role="status">{{status}}</p>
        <div *if="running">
            <progress
                max="100"
                aria-label="{{text('install.title')}}"
                .value="percent"
            ></progress>
            <p aria-hidden="true">{{percent}} %</p>
            <p>{{text('install.keepConnected')}}</p>
        </div>
        <div *if="done" class="result">
            <h2>✓ {{text('install.done')}}</h2>
            <ol>
                <li *for="id of after track id">
                    {{text('install.after.' + id)}}
                </li>
            </ol>
            <docs-link page="guides/recording"></docs-link>
        </div>
        <div *if="!running">
            <h2>{{text('install.before')}}</h2>
            <p>{{text('install.replaces')}}</p>
            <figure>
                <img src="/adapter.jpg" alt="" width="720" height="540" />
                <figcaption>{{text('install.picture')}}</figcaption>
            </figure>
            <ol>
                <li *for="id of before track id">
                    {{text('install.step.' + id)}}
                </li>
            </ol>
            <button
                class="{{done ? '' : 'primary'}} main"
                .disabled="!supported"
                @click="start()"
            >
                {{text(done ? 'install.again' : 'install.start')}}
            </button>
            <docs-link *if="!done" page="guides/recording"></docs-link>
        </div>
    `})],Bl);var By=async()=>{const t=["bluetooth","serial","usb"].filter(s=>s in navigator),{model:e,platform:i,platformVersion:r}=await navigator.userAgentData?.getHighEntropyValues(["model","platformVersion"]).catch(()=>null)||{};return`Browser offers ${t.join(", ")||"no connections"}; ${i||"unknown system"} ${r||""} ${e||""}`.trim()},Vy=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,We=class{constructor(t=u(ys),e=u(sr),i=u(Jd),r=u(ze),s=u(dt)){this.It=t,this.Ut=e,this.Po=i,this.h=r,this.T=s,this.m=0,this.e=new j({cancelled:!1,error:null,waiting:!1,way:null}),this.nt=null,this.ns=null,this.serialSupported=e.supported()}get bluetoothApps(){return!this.bluetoothSupported&&Vy()}get bluetoothSupported(){return this.It.supported()}get supported(){return this.bluetoothSupported||this.serialSupported}cancel(){this.m+=1,this.clear(),this.t({waiting:!1}),this.It.disconnect(),this.Ut.disconnect()}clear(){this.t({cancelled:!1,error:null})}async connect(t,e=!1){const i=this.m+=1;this.t({cancelled:!1,error:null,waiting:!1,way:t}),this.h.event(`Connecting with ${t}, app ${"f649ac84d0db5fdcb5655537d8c4323b70d3735e".substr(0,7)}, ${navigator.userAgent}`),By().then(r=>this.h.event(r));try{const r=await this.st(t,e,i);return i===this.m&&this.t({cancelled:!r}),r}catch(r){return this.h.event(`Failed to connect with ${t}: ${r}`),i===this.m&&(this.nt=r instanceof m?r.id:null,this.t({error:_t(r,(s,n)=>this.T.get(s,n))})),!1}}otherSerialMethod(){const{error:t,way:e}=this.snapshot();return!t||!e||e==="bluetooth"||this.ns&&!["bridgeNoUsb","cableOpen"].includes(`${this.nt}`)?null:this.Ut.methods().find(i=>i!==e)??null}async reconnect(){const{way:t}=this.snapshot();return!!t&&this.connect(t,!0)}snapshot(){return this.e.getValue()}state(){return this.e.asObservable()}async st(t,e,i){if(t==="bluetooth")return this.Lo(e);if(this.Ut.isClosing()){if(this.t({waiting:!0}),await this.fc(),i!==this.m)return!1;this.t({waiting:!1})}const r=e?this.ns:null;this.ns=null;const s=r??await this.Ut.connect(t);return typeof s=="object"?(this.ns=s,i===this.m&&this.Lo(!1,s)):(s&&this.Po.open(this.Ut),s)}async Lo(t,e){const i=await this.It.connect(t,e);return i&&this.Po.open(this.It),i}fc(){return new Promise(t=>this.Ut.state().pipe(hs(e=>e!==qn.CLOSING),Mn()).subscribe(t))}t(t){this.e.next({...this.snapshot(),...t})}},Se=(t,e=Date.now())=>{const i=Pi(t);return i===Pi(e)?be(t):`${i} ${be(t)}`},mn=t=>{const e=s=>String(s).padStart(2,"0"),i=[t.getFullYear(),e(t.getMonth()+1),e(t.getDate())],r=[t.getHours(),t.getMinutes(),t.getSeconds()];return`${i.join("-")}T${r.map(e).join("-")}`},Hy=t=>`${new Date(t).toISOString().slice(0,19).replace(/:/g,"-")}Z`,ft=t=>{const e=Math.max(0,Math.floor(t/1e3)),i=[Math.floor(e/3600),Math.floor(e/60)%60,e%60];return(i[0]?i:i.slice(1)).map((r,s)=>s?String(r).padStart(2,"0"):r).join(":")},Wy=(t,e)=>{const i=Math.round(t/1e3);return i<120?e("time.seconds",{count:i}):e("time.minutes",{count:Math.round(i/60)})},Gy=Array.from({length:256},(t,e)=>e.toString(16).toUpperCase().padStart(2,"0")),qy={bluetooth:"confirmed by the adapter",usb:"but this adapter can not confirm it",usbSerial:"the software of the adapter says so"},jy=2e3,Sr=t=>{const e=String(Math.max(0,Math.round(t))).padStart(7,"0");return`(${e.slice(0,-6)}.${e.slice(-6)})`},zy=({data:t,dlc:e,id:i})=>{let r=`${(i&536870911).toString(16).toUpperCase().padStart(i&2147483648?8:3,"0")}#`;if(i&1073741824)r+=`R${Math.min(e,8)||""}`;else for(const s of t)r+=Gy[s];return e>8?`${r}_${e.toString(16).toUpperCase()}`:r},Ky=t=>t.slice(0,jy).replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g," ").trim(),Yy=(t,e)=>{const i=[t.undone?`${t.kind}-undone`:t.kind];return t.clock!==void 0&&i.push(String(t.clock+1)),t.mark!==void 0&&i.push(String(t.mark)),t.fix&&i.push(Xb(t.fix,e)),t.sample&&i.push(Yb(t.sample)),i.push(Ky(t.text)),i.filter(Boolean).join(" ")},Vl=t=>(t/1e6).toFixed(6),Xy=(t,e)=>[`# clock ${e+1}: time = adapter * ${(1+t.drift).toFixed(9)} + ${Vl(t.offset)}`,t.accuracy===null?"accuracy unknown, times can be too late":`accuracy about ${Vl(t.accuracy)} s`].join(", "),Qy=(t,e,i=t.frames,r=!0)=>{const s=[`${t.lost} counted`,`${t.lostUnknown} times an unknown number`,`${t.interrupted} interruptions`,`${t.damaged} damaged messages`,`${t.background} times in the background`],n=t.ended??t.saved;return["# Revvia CAN recording, format 1","# description: https://revvia.github.io/docs/en/files/recordings/",`# app: Revvia ${t.app}`,`# source: ${t.source}`,`# bit rate: ${t.bitRate} kbit/s`,t.confirmsFrames?"# listen-only: no, the adapter confirmed the frames of others":`# listen-only: yes, ${qy[Ga(t)]}`,"# ID filter: off",`# started: ${new Date(t.started).toISOString()}`,`# ended: ${new Date(n).toISOString()}${t.unfinished||t.ended===null?", cut off":""}`,`# frames: ${i}`,...i===t.frames?[]:[`# incomplete: ${t.frames} frames were recorded, but only ${i} could be read`],`# missing: ${s.join(", ")}`,`# marks: ${e}`,...t.live?[`# live data: ${t.live}`]:[],...t.positions?[`# gps: ${t.positions}${r?"":", positions and elevations were left out"}`]:[],...t.segments.map(Xy),""].join(`
`)},Jy=class{constructor(t,e,i=!0){this.mc=t,this._t=0;const r=e.map(s=>({clock:s.clock??null,text:Yy(s,i),time:s.device?this.$o(s.device.segment,s.device.time):s.time*1e3})).sort((s,n)=>s.time-n.time);this.H=r.filter(s=>s.clock===null),this.L=r.flatMap(s=>s.clock===null?[]:[{...s,clock:s.clock}])}add(t){const e=[];for(let i=0;i<t.length/24;i+=1){const r=nm(t,i),{segment:s}=r,n=this.$o(s,r.time);for(this.fn(n,e);this.L.length&&this.L[0].clock<=s;)e.push(`# ${Sr(n)} ${this.L.shift().text}
`);e.push(`${Sr(n)} can0 ${zy(r)}
`)}return e.join("")}end(){const t=[];for(const{text:e,time:i}of this.L.splice(0))this.fn(i,t),t.push(`# ${Sr(i)} ${e}
`);return this.fn(1/0,t),t.join("")}fn(t,e){for(;this._t<this.H.length&&this.H[this._t].time<=t;){const i=this.H[this._t];e.push(`# ${Sr(i.time)} ${i.text}
`),this._t+=1}}$o(t,e){const i=this.mc[t];return i?yg(i,e):e}},E=(t,e)=>({field:t,original:e}),Ja=[{id:"basic",groups:[{id:"battery",rows:[E("voltage","Page 1, Battery Voltage(V), 电池电压"),E("overvoltage","Page 1, Overvoltage(V), 过压"),E("softUndervoltage","Page 1, Soft undervoltage(V), 软欠压"),E("underVoltage","Page 1, Undervoltage(V), 欠压"),E("undervoltageVariation","Page 1, Undervoltage variation, 欠压回差"),E("voltageCalibration","Debug panel, vol cal, 电压标定值"),E("doubleVoltageDetection","Page 3, Double-voltage, 双模使能"),E("doubleVoltageDetectHigh","Page 3, Low/Hige, 低压/高压")]},{id:"current",rows:[E("busCurrentLimit","Page 1, Busbar current(A), 母线限流"),E("phaseCurrentMax","Page 1, Phase current, 相线限流值"),E("currentCalibration","Debug panel, cur cal, 电流标定值")]},{id:"throttle",rows:[E("throttleLowProtect","Page 1, low protect value, 低保护值"),E("throttleStart","Page 1, start voltage, 启始电压"),E("throttleEnd","Page 1, the end of the voltage, 结束电压"),E("throttleHighProtect","Page 1, high protect value, 高保护值")]},{id:"start",rows:[E("startingTorque","Page 1, start torque, 起始扭矩"),E("torqueSmoothingFactor","Page 1, combinative torque, 结合扭矩"),E("rateOfRise","Page 1, rate of rise, 上升斜率"),E("rateOfDecline","Page 1, rate of decline, 下降斜率"),E("softStart","Page 2, Soft start enabled, 软启动使能"),E("softStartGrade","Page 2, Soft start grade, 软启动级别"),E("secureBoot","Page 3, Secure boot, 安全启动使能")]},{id:"device",rows:[E("model","Page 1, Model, 产品型号"),E("brand","Page 1, brand, 厂家品牌"),E("softwareVersion","Page 1, SW, 软件版本"),E("hardwareVersion","Page 1, HW, 硬件版本")]}]},{id:"gears",groups:[{id:"gearSpeed",rows:[E("maxRpmGear1","Page 2, Low(%) left, 低速"),E("maxRpmGear2","Page 2, Mid(%) left, 中速"),E("maxRpmGear3","Page 2, Hige(%) left, 高速")]},{id:"gearCurrent",rows:[E("gear1AmpMax","Page 2, Low(%) right, 低速"),E("gear2AmpMax","Page 2, Mid(%) right, 中速")]},{id:"gearSelection",rows:[E("gearChangingSwitch","Page 2, Button/Switch 3 speed, 点动三速/拨动三速"),E("defaultGear","Page 2, Three speed default gear, 三速默认档位")]},{id:"sportMode",rows:[E("sportCurrentLimit","Page 2, Current-Limiting(A), 限流"),E("fluxWeakening","Page 2, Flux-Weakening Value left, 弱磁值"),E("sportModeTimeLimit","Page 2, Automatic logout enadlers, 自动退出使能"),E("sportModeDuration","Page 2, Logout time(S), 退出时间"),E("sportModeRecoveryTime","Page 2, Recovery time(S), 恢复时间")]},{id:"speedLimits",rows:[E("speedLimiter","Page 2, Speed limited enable, 限速使能"),E("speedLimit","Page 2, Speed ratio(%), 限速比例"),E("reverseSpeedMax","Page 3, Reversing the speed limit(%), 倒车限速"),E("cruiseControl","Page 3, Cruise, 巡航使能")]},{id:"hills",rows:[E("hillDescentControlHDC","Page 2, HDC Enable, 下坡电刹车辅助使能"),E("hillDescentControlSpeed","Page 2, HDC lowrst speed, 电刹车使能最低速度值"),E("hillHoldControlHHC","Page 2, HHC Enable, 坡道起步驻车辅助使能")]},{id:"walkAssist",rows:[E("movingVehicleBooster","Page 3, Moving venicle booster, 移车助力使能"),E("movingVehicleBoosterSpeed","Page 3, Moving venicle booster Speed ratio(%), 移车助力限速"),E("movingVehicleBoosterTorque","Page 3, Moving venicle booster torque, 移车助力扭矩值")]}]},{id:"motor",groups:[{id:"motorProfile",rows:[E("motorVType","Page 3, Motor type, 电机类型"),E("polePairs","Page 3, Pole pairs, 电机极对数"),E("hallShiftAngle","Page 3, Hall shift Angle, 霍尔相移角"),E("exchangeHallYellowBlue","Page 3, exchange hall wire color Yellow-Blue, 霍尔黄蓝对调"),E("exchangePhaseBlueGreen","Page 3, exchange phase wire color Blue-Green, 相线蓝绿对调"),E("motorRotationReversed","Page 3, positive inversion, 正反转")]},{id:"motorTuning",rows:[E("motorKP","Page 2, Hige Flux-Weakening Value left, 调整系数1"),E("fluxWeakeningKI","Page 2, Flux-Weakening Value right, 弱磁值"),E("weakFluxCalibration","Debug panel, weak flux, 弱磁系数值"),E("fluxCompensation","Page 2, Flux-Weakening compensation, 弱磁补偿系数"),E("overModulation","Page 2, Hige(%) right, 高速"),E("damping","Page 3, T.C.2, 温度保护系数2")]},{id:"phaseProtection",rows:[E("startPhaseCurrent","Page 2, Mid Flux-Weakening Value left, 调整系数1"),E("phaseLimitCurrent","Page 2, Hige Flux-Weakening Value right, 调整系数1"),E("phaseLimitTime","Page 2, Mid Flux-Weakening Value right, 调整系数1")]},{id:"temperature",rows:[E("motorHighTemp","Page 3, Initial temperature, 起始保护温度"),E("motorOverTemp","Page 3, Over-temperature, 过温保护温度"),E("motorMaxTemp","Page 3, Max temperature, 最高保护温度"),E("controllerTempLimit","Page 3, T.C.1, 温度保护系数1")]},{id:"braking",rows:[E("regenerativeBrakingEBS","Page 3, EBS ratio(%), EBS比例"),E("lowBrake","Page 3, Low beake, 低刹使能")]},{id:"speedometer",rows:[E("speedometerOutputOneLin","Page 3, Out-put, 输出选择"),E("speedometerAdjustment","Page 3, T.C.3, 温度保护系数3")]}]}],Za=t=>Di.map(e=>{const i=s=>L(t,s),r=i(A[`port${e}Program`]);return{channel:Qd(r),function:r,id:e,io:!!i(A[`port${e}Io`]),la:!!i(A[`port${e}La`]),mode:["F","U","D","U+D"][i(A[`port${e}Fud`])],name:e.toUpperCase(),sw:!!i(A[`port${e}Sw`])}}),Zy=t=>Za(t).find(e=>`port${e.id}Program`=="portPd15Program"&&e.channel),xu=({text:t,unit:e},i)=>{const{convert:r,unit:s}=As(e,i);return s===e?"":kt(r(+t).toFixed(0),s)},t0=["brand","model"],ar=(t,e,i)=>{const{option:r}=zt(A[t],e);if(t.endsWith("Program"))return ae(`${Xc(e)}: ${i(r||"ports.unknown")}`);if(r){const s=i(r);return ae(t0.includes(t)?`${s} (${e})`:s)}return`${i("controller.unknownValue")} (${e})`},Nt=(t,e,i,r)=>{const s=A[e],n=L(t,s);if(!ua(t,t,s.byte))return r("controller.unknownValue");if(s.type!=="number")return ar(e,n,r);const a=zt(s,n),o=xu(a,i),l=kt(a.text,a.unit);return o?ls(`${l} (${o})`):l},e0=t=>t.readOnly?"readOnly":t.type==="number"?"number":t.type==="boolean"&&!t.options?"switch":"choice",i0=t=>{const{min:e}=Zi(t);return e<0?"text":t.type==="number"&&(t.decimals||t.format)&&zt(t,e).text.includes(".")?"decimal":"numeric"},r0=({current:t,original:e},i,r)=>{const s=A[i],n=[...Object.keys(wa(s)??{}).map(Number),L(e,s),L(t,s)],a=h=>i.endsWith("Program")&&Yc(h),o=h=>({label:ar(i,h,r),value:String(h)}),l=[...new Set(n)];return{choices:l.filter(h=>!a(h)).map(o),unknownChoices:l.filter(a).map(o)}},s0=(t,e)=>{const{known:i,max:r,min:s}=Zi(t);if(!i||t.type!=="number")return"";const n=zt(t,r),a=e("edit.range",{max:n.text,min:zt(t,s).text});return n.unit?`${a} ${ae(n.unit)}`:a},Eu=(t,e,i)=>{const r=jn(t,e);if(!r)return"";const s=Gc(r,i);return["tooHigh","tooLow"].includes(r.id??"")&&!Zi(A[e]).known?`${s} ${i("edit.onlyFits")}`:s},Au=(t,e,{help:i,label:r,note:s="",original:n},a,o)=>{const l=A[e],{current:h,entries:c}=t,d=e0(l),p=zt(l,L(h,l)),f=Nt(h,e,a,o);return{careful:xv(h,e).map(({risk:g,when:w})=>({text:o(`risk.${g}`),title:o(`careful.${w}`)})),changed:c[e]!==void 0||et(t.original,h).includes(e),...d==="choice"?r0(t,e,o):{choices:[],unknownChoices:[]},converted:xu(p,a),error:Eu(t,e,o),help:i,id:e,keyboard:i0(l),kind:d,label:r,note:s,original:`${o("controller.original")} ${ls(n)}`,range:s0(l,o),raw:p.stored===null?"":`${o("controller.raw")} ${p.stored}`,still:o("edit.still",{value:f}),text:c[e]??p.text,unit:p.unit,value:f,was:o("edit.was",{value:Nt(t.original,e,a,o)})}},n0=(t,e,i,r)=>e.groups.map(({id:s,rows:n})=>({id:s,label:r(`group.${s}`),rows:n.filter(({field:a})=>!fe.includes(a)||jr(t.current)).map(({field:a,original:o})=>Au(t,a,{help:r(`fieldHelp.${a}`),label:r(`field.${a}`),original:o},i,r))})),Ru=t=>{const e=/^port(.*)(Fud|Io|La|Program|Sw)$/.exec(t);return e&&{part:e[2],port:e[1].toUpperCase()}},xe=(t,e)=>[...new Set(t.map(i=>Ru(i)?.port??e(`field.${i}`)))].join(", "),a0=t=>{const e=new Map(Za(t).map(i=>[i.id,i.function]));return[...Di.filter(i=>e.get(i)),...Di.filter(i=>!e.get(i))]},o0=(t,e,i)=>{const r=new Map(Za(t.current).map(n=>[n.id,n])),s=(n,a,o={})=>Au(t,`port${n}${a}`,{help:i(`portPartHelp.${a}`),label:i(`portPart.${a}`),original:i(`portPartOriginal.${a}`),...o},di.CELSIUS,i);return e.map(n=>{const a=r.get(n),o=Tm(a.function),l=bm(a.function),h=["Io","Sw","La","Fud"].map(c=>s(n,c,o===18&&(c==="Sw"||c==="La")?{help:i(`portFunctionHelp.${o}`)}:{}));return{changed:h.some(c=>c.changed),details:h,function:s(n,"Program",{help:[i("portPartHelp.Program"),o&&i(`portFunctionHelp.${o}`)].filter(Boolean).join(" "),label:a.name,note:l?i(`ports.nothing.${l}`):"",original:i("portPartOriginal.Program",{name:ds[a.function]||"?",number:Xc(a.function)})}),id:n,label:ar(`port${n}Program`,a.function,i),name:a.name,options:[i(a.io?"ports.output":"ports.input"),a.sw&&i("ports.momentary"),a.la&&i("ports.activeLevel"),i("ports.variant",{mode:a.mode})].filter(Boolean).join(", "),used:a.function!==0}})},or=(t,e)=>{const i=Ru(t);return i?`${i.port}: ${e(`portPart.${i.part}`)}`:e(`field.${t}`)},Ye=(t,e)=>e(t===1?"changes.one":"changes.many",{count:t}),l0=(t,e,i,r)=>{const s=Ye(t,r);return e?s:r(i?"changes.maybeInController":"changes.notInController",{changes:s})},to=(t,e)=>t.map(i=>e(`risk.${i}`)).join(`

`),eo=(t,e,i,r)=>{const{current:s,entries:n,original:a}=t,o=n[e],l=Nt(a,e,i,r),h=Nt(s,e,i,r),c=(d,p)=>l===h&&et(a,s).includes(e)?`${d} [${L(p,A[e])}]`:d;return{from:c(l,a),id:e,label:or(e,r),problem:o===void 0?"":`${r("changes.unused")} ${Eu(t,e,r)}`.trim(),risk:to(Hn(a,s,e),r),to:o??c(h,s)}},Cu=(t,e,i)=>[...Ja.map(({groups:r,id:s})=>({id:s,names:r.flatMap(n=>n.rows.map(a=>a.field))})),{id:"ports",names:t.filter(r=>r.startsWith("port"))}].map(({id:r,names:s})=>({id:r,label:i(`tab.${r}`),rows:s.filter(n=>t.includes(n)).map(e)})).filter(r=>r.rows.length),Is=(t,e,i)=>Cu(ut(t),r=>eo(t,r,e,i),i),h0=(t,e,i)=>Cu(Yt.filter(r=>!A[r].readOnly),r=>({from:"",id:r,label:or(r,i),problem:"",risk:to(kv(t,r),i),to:Nt(t,r,e,i)}),i),c0=(t,e,i,r,s,n)=>{const{from:a,label:o}=eo(t,i,s,n);return{action:n("edit.riskAction"),details:`${ae(a)} ${os()} ${ae(Nt(e,i,s,n))}`,note:n("edit.riskNote"),question:to(r,n),title:`⚠ ${o}`}},d0=(t,e,i,r)=>{const s=A[e],n=zt(s,L(t.current,s));return s.type==="number"&&ba(s,i)!==Number(n.text)?r("edit.rounded",{stored:kt(n.text,n.unit),typed:i.trim()}):""},io=(t,e)=>{const i=et(t.original,t.current).length,r=ut(t).length,{unfinished:s,unusable:n}=Zd(t),a=(l,h)=>h.length?` ${e(l,{fields:xe(h,e)})}`:"",o=Ye(i,e);return{changes:i<r?e("changes.some",{count:i,total:r}):o,count:i,total:r,without:a("file.unfinished",s)+a("file.without",n)}},u0=(t,e)=>{const{changes:i,count:r,without:s}=io(t,e);return`${r?e("file.changes",{changes:i}):""}${s}`.trim()},p0=(t,e)=>io(t,e).without.trim(),f0=(t,e,i)=>{const{changes:r,total:s}=io(e,i);return i(s?"file.savedChanges":"file.saved",{changes:r,name:t})},m0=(t,e,i)=>{const r=URL.createObjectURL(new Blob([e],{type:i})),s=document.createElement("a");s.href=r,s.download=t,s.click(),setTimeout(()=>URL.revokeObjectURL(r),1e4)},gn=()=>new Promise(t=>{const e=document.createElement("input");e.type="file",e.addEventListener("change",()=>{const i=e.files?.[0];i&&t(i)}),e.click()}),Qt=class{constructor(){this.k=u(le),this.et=u(Xt),this.T=u(dt),this.a=u(Z),this.mn=u(du),this.f=u(he),this.i=u(J),this.rt=u(je)}openFirmware(){return gn()}async openRide(){return this.f.openFile(await gn())}async openSettings(){await this.i.openFile(await gn())}saveHistory(){this.E("history","csv",this.et.history.toCsv(this.a.temperatureUnit()),"text/csv")}saveBackup(t,e,i="-backup"){this.E("settings","ini",tu(t),"application/octet-stream",void 0,i,mn(e))}saveNamed({name:t,settings:e,time:i}){const r=t.match(/[\p{L}\p{M}\p{N}]+/gu)??[];this.saveBackup(e,new Date(i),r.map(s=>`-${s}`).join(""))}async saveRecording(t,e,i=!0){const r=await this.Do(t),s=await this.mn.events(r.id),n=s.filter(au).length,a=new Jy(r.segments,s,i),o=[];let l=0;return await this.mn.forEachChunk(r.id,h=>{o.push(new Blob([a.add(h)])),l+=h.length/24,e(l/r.frames)}),await this.Do(t),o.unshift(new Blob([Qy(r,n,l,i)])),o.push(new Blob([a.end()])),this.E("can-recording","txt",new Blob(o),"text/plain",void 0,r.positions&&i?"-with-positions":"",mn(new Date(r.started))),l===r.frames}saveReport(){this.E("problem-report","txt",this.k.text(),"text/plain")}async saveRide(t,e){const i=await this.f.load(t,!0);i&&(this.E("ride","json",ey(i,e),"application/json",void 0,["hills","positions"].filter(r=>e[r]).map(r=>`-with-${r}`).join(""),Hy(i.info.started)),await this.f.markExported(t))}saveSettings(){const{current:t,original:e,source:i}=this.i.snapshot().viewed,r=i.file===null?"":"-copy";this.E("settings","ini",this.i.toIni(),"application/octet-stream",s=>f0(s,this.i.snapshot().viewed,(n,a)=>this.T.get(n,a)),et(e,t).length?"-changed":r)}E(t,e,i,r,s=o=>this.T.get("file.saved",{name:o}),n="",a=mn(new Date)){const o=`revvia-${t}-${a}${n}.${e}`;m0(o,i,r),this.rt.pop(s(o))}async Do(t){const e=await this.mn.get(t);if(!e)throw new m("recordingDeleted","REV_6404 The recording is gone");return e}},fi=(t,e)=>ae(e("capture.megabytes",{count:ef(t/1e6,t<1e7?1:0)})),is=t=>({date:Pi(t),time:xt(t)}),Xn=(t,e)=>qa(t).map(i=>e(`capture.warning.${i}`)),g0=(t,e)=>{const{background:i,damaged:r,interrupted:s,lost:n,lostUnknown:a}=t;return i||r||s||a||Ga(t)==="usbSerial"?n?e("capture.missingUnknown",{count:new Wt(n)}):e("capture.missingNotCounted"):`${new Wt(n)}`},Ou=t=>t.positions?[{label:"capture.saveWithout",withPositions:!1},{label:"capture.saveWith",withPositions:!0}]:[{label:"capture.save",withPositions:!1}],ro=t=>({duration:ft((t.ended??t.saved)-t.started),frames:new Wt(t.frames)}),w0=(t,e,i)=>e==="stored"&&!t.frames?i("capture.result.empty"):i(`capture.result.${e}`,ro(t)),v0=(t,e)=>[e("capture.deleteDetails",{...is(t.started),...ro(t)}),...t.exported?[]:[e(t.exportedPart?"capture.exportedPart":t.exported===void 0?"capture.notExported":"capture.changedSinceExport")]].join(". "),b0=(t,e)=>e("capture.deleteAllDetails",{count:new Wt(t.length),unsaved:new Wt(t.filter(i=>!i.exported).length)}),y0=(t,e,i)=>({deleteDetails:v0(t,i),details:i("capture.recordingDetails",{...ro(t),size:fi(ou(t),i)}),id:t.id,inOtherTab:e,saves:Ou(t),title:i("capture.recordingFrom",is(t.started)),warnings:[...t.unfinished||t.ended===null&&!e?[i("capture.cutOff")]:[],...Xn(t,i)]}),k0=(t,e,i)=>{const r=fi(t.reduce((s,n)=>s+ou(n),0),i);return e===null?i("capture.spaceUnknown",{used:r}):i("capture.space",{left:fi(e,i),used:r})},T0=(t,e,i)=>t.map(({mark:r,text:s,time:n,undone:a=!1})=>({id:r,note:s,time:i("capture.markTime",{passed:ft(n-e),time:xt(n)}),undone:a})),wn=["bluetooth","usbSerial","usb"],Hl=[125,250,500,1e3],S0=500,Wl=class extends ${constructor(){super(),this.bitRate="250",this.bitRates=Hl.map(a=>({id:`${a}`,label:this.text("capture.kbit",{count:a})})),this.deletable=[],this.error="",this.isDeleting=!1,this.isEmpty=!1,this.hasLines=!1,this.listError="",this.marks=[],this.marksTitle="",this.numbers=[],this.phase="idle",this.problems=[],this.progress="",this.question=null,this.recordings=[],this.result=null,this.saveError="",this.saving=0,this.source="bluetooth",this.sources=wn.map(a=>({id:a,label:this.text(`capture.source.${a}`)})),this.space="",this.bluetoothApps=u(We).bluetoothApps,this.supported=!1,this.unfinished=[],this.Bt=null,this.z=u(Ee),this.O=u(Qt),this.Fo=!1,this.gn=!1,this.a=u(Z),this.u=u(ki),this.Uo=null;const{captureBitRate:e,captureSource:i}=this.a,{info:r}=this.u.snapshot(),s=e.getItem()??r?.bitRate,n=i.getItem()??r?.sourceKind;s&&Hl.includes(s)&&(this.bitRate=`${s}`),this.chooseSource(wn.find(a=>a===n)??wn.find(a=>this.u.supported(a))??"bluetooth"),this.l(pt([this.u.state(),u(X).status()]),([a,{state:o}])=>this.d(a,ct(o))),this.l(pt([this.u.list(),this.u.state().pipe(jt(a=>Be(a)?a.info?.id??null:null),Pc())]),([a,o])=>this.gc(a,o)),this.u.refresh(),this.Fo=!0,this.Y=this.u.onClosing(()=>this.storeNote())}onDestroy(){this.storeNote(),super.onDestroy(),this.Y()}agree(){this.question&&this.u.agree(this.question.bitRate)}chooseBitRate(e){this.bitRate=e}chooseSource(e){this.source=e,this.supported=this.u.supported(e)}clearError(){this.u.clearError(),At()}async keep(e){await this.u.keep(e),this.wn()}leaveNote(){this.storeNote(),this.Bt=null}async open(e){await this.u.open(e),this.marksHeading?.focus()}async remove(e){await this.u.remove(e),this.wn()}async removeAll(){const e=this.deletable,i=()=>!this.saving&&!this.isDeleting;if(!await this.z.ask({action:this.text("capture.deleteAll"),details:b0(e,this.s),question:this.text("capture.deleteAllQuestion"),title:this.text("capture.deleteAll")},i)||!i())return;const{error:r,phase:s}=this;this.isDeleting=!0,await this.u.removeAll(e.map(n=>n.id)),this.isDeleting=!1,!this.Bt&&this.error===r&&this.phase===s&&this.wn()}async save(e,i){if(this.saving||this.isDeleting)return;this.storeNote(),this.saving=e,this.saveError="";const r=s=>{this.progress=this.text("capture.saving",{percent:Math.min(100,Math.floor(s*100))})};r(0);try{await this.O.saveRecording(e,r,i)||(this.saveError=this.text("capture.saveIncomplete")),await this.u.markExported(e,i)}catch(s){this.saveError=`${this.text("capture.saveFailed")} ${_t(s,this.s)}`}this.saving=0}setUndone(e,i){this.u.setUndone(e,i)}start(){const e=+this.bitRate;this.a.captureBitRate.setItem(e),this.a.captureSource.setItem(this.source),this.u.start(this.source,e)}stop(){this.u.stop()}storeNote(){if(clearTimeout(this.cr),this.cr=void 0,this.Bt&&!this.gn){this.gn=!0;const{mark:e,text:i}=this.Bt;this.u.setNote(e,i.trim())}}type(e,i){this.Bt={mark:e,text:i},this.gn=!1,this.cr??=setTimeout(()=>this.storeNote(),S0)}showNewest(){const e=this.marks[this.marks.length-1]?.id,i=document.querySelector(`#note-${e}`);i?.scrollIntoView({block:"center"}),i?.focus({preventScroll:!0})}wn(){this.listHeading?.focus()}d(e,i){const{info:r,marks:s,phase:n,question:a,result:o,script:l}=e,h=e.error??"",c=n!==this.phase||!!h&&h!==this.error||!!a&&!this.question;if(this.question=a&&{...a,text:this.text("capture.question",{count:a.bitRate})},this.error=h,this.hasLines=l.lines.length>0,this.phase=n,this.result=r&&o?{emptyHelp:r.confirmsFrames?"capture.emptyHelpSpeed":"capture.emptyHelp",hasPositions:!!r.positions,id:r.id,isEmpty:!r.frames,saves:r.frames||r.live||r.positions?Ou(r):[],title:w0(r,o,this.s),warnings:Xn(r,this.s)}:null,c&&this.Fo&&setTimeout(()=>{Ot(),this.question&&this.questionBox?.focus({preventScroll:!0})}),this.marksTitle=r&&(s.length||!o)?`${this.text("capture.marks")}: ${this.text("capture.recordingFrom",is(r.started))}`:"",s!==this.Uo){this.Uo=s;const d=this.Bt;this.marks=(r?T0(s,r.started,this.s):[]).map(p=>p.id===d?.mark?{...p,note:d.text}:p)}!r||n!=="recording"||(this.numbers=[{id:"time",value:ft(v()-r.started)},{id:"frames",value:`${new Wt(r.frames)}`},{id:"rate",value:`${new Wt(e.rate)}`},...qa(r).length?[{id:"missing",value:g0(r,this.s)}]:[],...i||r.live?[{id:"live",value:`${new Wt(r.live??0)}`}]:[],...r.positions?[{id:"positions",value:`${new Wt(r.positions)}`}]:[]],this.problems=this.wc(e))}wc(e){const i=e.info,r=Xn(e.interrupted?{...i,interrupted:0}:i,this.s);return e.lowSpace&&r.unshift(this.text("capture.lowSpace")),e.interrupted?r.unshift(this.text("capture.interrupted")):e.busErrors?r.unshift(this.text("capture.busErrors")):e.quiet&&r.unshift(this.text(i.frames?"capture.nothingNow":i.confirmsFrames?"capture.neverReceivedSpeed":"capture.neverReceived")),r}gc(e,i){const r=(e.all??[]).filter(n=>n.id!==i),s=e.unfinished.filter(n=>n.id!==i);this.deletable=r.filter(n=>!e.held.includes(n.id)),this.listError=e.error??"",this.isEmpty=!!e.all&&!r.length,this.recordings=r.map(n=>y0(n,e.held.includes(n.id),this.s)),this.space=r.length?k0(e.all??[],e.space,this.s):"",this.unfinished=s.map(n=>({id:n.id,isUsb:nu(n),text:this.text("capture.unfinished",{...is(n.started),end:xt(n.saved)})}))}};Wl=I([O("app-capture",{style:_`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 45rem;
            overflow-wrap: anywhere;
            padding: 0.5rem;
        }

        h2 {
            font-size: 1.2em;
            margin: 1.25rem 0 0.25rem;
        }

        h3 {
            font-size: 1em;
            margin: 0;
        }

        p {
            margin: 0.25rem 0 0.5rem;
        }

        .notice {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            margin: 0.5rem 0;
            padding: 0.25rem 0.5rem;
        }

        .error {
            background-color: var(--danger-bg);
            border-inline-start-color: var(--danger);
        }

        .main {
            font-size: min(1.2em, 9vw);
            margin: 0.5rem 0;
            min-height: 60px;
        }

        .numbers {
            display: grid;
            gap: 0.25rem 0.75rem;
            grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr));
            margin: 0.5rem 0;
        }

        dt {
            color: var(--muted);
        }

        dd {
            font-size: 1.3em;
            font-variant-numeric: tabular-nums;
            font-weight: bold;
            margin: 0;
        }

        .row {
            border-top: var(--table-border);
            padding: 0.5rem 0;
        }

        .result {
            background-color: var(--ok-bg);
            margin: 0.5rem 0;
            padding: 0.25rem 0.5rem;
        }

        .empty {
            background-color: var(--warning-bg);
        }

        .result h2 {
            margin-top: 0.25rem;
        }

        .buttons {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem 0.5rem;
        }

        .note {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            flex: 1 1 10rem;
            font: inherit;
            min-height: 44px;
            min-width: 0;
            padding: 0 0.4rem;
        }

        .note::placeholder {
            color: var(--muted);
        }

        .newest {
            margin-bottom: 0.5rem;
        }

        .undone {
            text-decoration: line-through;
        }
    `,template:R`
        <page-title id="capture.title"></page-title>
        <div *if="error" class="notice error">
            <span role="alert">{{error}}</span>
            <div>
                <button @click="clearError()">{{text('action.close')}}</button>
            </div>
        </div>
        <div *for="cut of unfinished track cut.id" class="notice">
            <p>{{cut.text}}</p>
            <p *if="cut.isUsb">⚠ {{text('capture.unfinishedUsb')}}</p>
            <button @click="keep(cut.id)">{{text('action.close')}}</button>
        </div>
        <div *if="result" class="result {{result.isEmpty ? 'empty' : ''}}">
            <h2>{{result.title}}</h2>
            <p *for="warning of result.warnings track warning">⚠ {{warning}}</p>
            <p *if="result.isEmpty">{{text(result.emptyHelp)}}</p>
            <p *if="result.hasPositions" class="notice">
                {{text('capture.positionsHelp')}}
            </p>
            <div class="buttons">
                <button
                    *for="choice of result.saves track choice.label"
                    class="{{choice.withPositions ? '' : 'primary'}}"
                    .disabled="saving || isDeleting"
                    @click="save(result.id, choice.withPositions)"
                >
                    {{text(choice.label)}}
                </button>
                <button .disabled="!supported" @click="start()">
                    {{text('capture.start')}}
                </button>
                <span *if="saving === result.id">{{progress}}</span>
            </div>
            <p *if="saveError" class="notice error" role="alert">
                {{saveError}}
            </p>
        </div>
        <div
            *if="question"
            #ref="questionBox"
            class="notice"
            role="alertdialog"
            aria-labelledby="capture-question"
            tabindex="-1"
        >
            <p id="capture-question">⚠ {{question.text}}</p>
            <div class="buttons">
                <button class="primary main" @click="agree()">
                    {{text('capture.continue')}}
                </button>
                <button @click="stop()">{{text('action.cancel')}}</button>
            </div>
        </div>
        <div *if="phase === 'connecting' && !question">
            <p role="status">{{text('capture.connecting')}}</p>
            <p *if="source === 'bluetooth'">
                {{text('capture.connectingHelp')}}
            </p>
            <button @click="stop()">{{text('action.cancel')}}</button>
        </div>
        <p *if="phase === 'stopping'" role="status">
            {{text('capture.stopping')}}
        </p>
        <div *if="phase === 'recording'">
            <dl class="numbers">
                <div *for="number of numbers track number.id">
                    <dt>{{text('capture.' + number.id)}}</dt>
                    <dd>{{number.value}}</dd>
                </div>
            </dl>
            <p *for="problem of problems track problem" class="notice">
                ⚠ {{problem}}
            </p>
            <button class="main" @click="stop()">
                {{text('capture.stop')}}
            </button>
            <capture-options></capture-options>
        </div>
        <div *if="marksTitle">
            <h2 #ref="marksHeading" tabindex="-1">{{marksTitle}}</h2>
            <p *if="!marks.length && phase === 'recording' && !hasLines">
                {{text('capture.marksHelp')}}
            </p>
            <button *if="marks.length" class="newest" @click="showNewest()">
                {{text('capture.markNote', {mark: marks[marks.length - 1].id})}}
                <span aria-hidden="true">&nbsp;↓</span>
            </button>
            <div
                *for="mark of marks track mark.id"
                class="row"
                role="group"
                aria-label="{{text('capture.markTitle', {mark: mark.id})}}"
            >
                <div class="{{mark.undone ? 'undone' : ''}}">
                    <b>{{text('capture.markTitle', {mark: mark.id})}}</b>
                    {{mark.time}}
                </div>
                <div class="buttons">
                    <span *if="mark.undone">{{text('capture.undone')}}</span>
                    <input
                        id="note-{{mark.id}}"
                        class="note"
                        type="text"
                        maxlength="500"
                        autocomplete="off"
                        aria-label="{{text('capture.markNote', {mark: mark.id})}}"
                        placeholder="{{text('capture.notePlaceholder')}}"
                        .value="mark.note"
                        @input="type(mark.id, $event.target.value)"
                        @change="storeNote()"
                        @blur="leaveNote()"
                    />
                    <button
                        aria-label="{{text(mark.undone ? 'capture.restoreMark' : 'capture.undoMark', {mark: mark.id})}}"
                        @click="setUndone(mark.id, !mark.undone)"
                    >
                        {{text(mark.undone ? 'capture.restore' :
                        'capture.undo')}}
                    </button>
                </div>
            </div>
        </div>
        <div *if="phase === 'idle'">
            <h2>{{text('capture.adapter')}}</h2>
            <choice-buttons
                label="{{text('capture.adapter')}}"
                .choices="sources"
                .selected="source"
                @choose="chooseSource($event.detail)"
            ></choice-buttons>
            <adapter-link></adapter-link>
            <p *if="!supported" class="notice">
                {{text('capture.unsupported.' + source)}}
            </p>
            <div *if="bluetoothApps && source === 'bluetooth'">
                {{text('connect.iphone')}}
                <docs-link page="guides/connecting"></docs-link>
            </div>
            <h2>{{text('capture.bitRate')}}</h2>
            <choice-buttons
                label="{{text('capture.bitRate')}}"
                .choices="bitRates"
                .selected="bitRate"
                @choose="chooseBitRate($event.detail)"
            ></choice-buttons>
            <capture-options></capture-options>
            <button
                class="primary main"
                .disabled="!supported"
                @click="start()"
            >
                {{text('capture.start')}}
            </button>
            <i18n-html id="capture.contentsHtml"></i18n-html>
            <a class="button" href="/adapter">{{text('install.title')}}</a>
            <docs-link page="guides/recording"></docs-link>
        </div>
        <h2 #ref="listHeading" tabindex="-1">{{text('capture.recordings')}}</h2>
        <p *if="listError" class="notice error" role="alert">{{listError}}</p>
        <p *if="saveError && !result" class="notice error" role="alert">
            {{saveError}}
        </p>
        <p *if="isEmpty">{{text('capture.noRecordings')}}</p>
        <p *if="space">{{space}}</p>
        <button
            *if="deletable.length"
            .disabled="saving || isDeleting"
            @click="removeAll()"
        >
            {{text('capture.deleteAll')}}
        </button>
        <p role="status">{{isDeleting ? text('capture.deletingAll') : ''}}</p>
        <div
            *for="item of recordings track item.id"
            class="row"
            role="group"
            aria-label="{{item.title}}"
        >
            <h3>{{item.title}}</h3>
            <div>{{item.details}}</div>
            <div *for="warning of item.warnings track warning">
                ⚠ {{warning}}
            </div>
            <div *if="item.saves.length > 1">
                {{text('capture.positionsHelp')}}
            </div>
            <div *if="item.inOtherTab">{{text('capture.inOtherTab')}}</div>
            <div *if="!item.inOtherTab" class="buttons">
                <button
                    *for="choice of item.saves track choice.label"
                    .disabled="saving || isDeleting"
                    @click="save(item.id, choice.withPositions)"
                >
                    {{text(choice.label)}}
                </button>
                <button
                    *if="phase === 'idle'"
                    .disabled="isDeleting"
                    @click="open(item.id)"
                >
                    {{text('capture.showMarks')}}
                </button>
                <confirm-button
                    label="capture.delete"
                    question="capture.deleteQuestion"
                    action="capture.delete"
                    .details="item.deleteDetails"
                    .disabled="saving || isDeleting"
                    @confirm="remove(item.id)"
                ></confirm-button>
                <span *if="saving === item.id">{{progress}}</span>
            </div>
        </div>
    `})],Wl);var Gl=(t,e,i)=>{const r=Qc(i);return JSON.stringify([i,L(t,A[i]),L(e,A[i]),r&&L(t,A[r])])},lr=class{constructor(){this.vn=new Set,this.se=new Map,this.as=null,this.z=u(Ee),this.T=u(dt),this.a=u(Z),this.i=u(J),this.s=(t,e)=>this.T.get(t,e)}async commit(t){const{viewed:e}=this.i.snapshot(),i=e?.entries[t];if(!e||i===void 0||this.vn.has(t))return"";let r;try{r=Wa(e,t,i)}catch(a){if(a instanceof m)return"";throw a}const s=r===e.current?[]:Hn(e.original,r,t),n=()=>this.i.snapshot().viewed?.entries[t]===i;if(s.length){this.vn.add(t);try{const a=await this.z.ask(c0(e,r,t,s,this.a.temperatureUnit(),this.s),n);if(!n())return"";if(!a)return this.i.clearEntry(t),null;for(const o of[t,...Am(t)])this.Pi(e.original,r,o,s)}finally{this.vn.delete(t)}}return this.i.setText(t,i),d0(this.i.snapshot().viewed,t,i,this.s)}async discardAll(){const t=ut(this.i.snapshot().viewed).length,e=t>0&&await this.z.ask({action:this.s("changes.discard"),question:this.s("changes.discardQuestion"),title:Ye(t,this.s)});return e&&this.i.revert(),e}enter(t,e){this.i.setEntry(t,e)}isConfirmed(t,e,i){const r=this.se.get(Gl(t,e,i));return Hn(t,e,i).every(s=>r?.has(s))}selectUsualChannel(t){this.i.showVehicle(),this.as=Av(t),this.i.setText(ul,`${this.as}`)}updateUsualChannel(t){const{viewed:e}=this.i.snapshot(),i=A[ul];e&&L(e.current,i)===this.as&&L(e.original,i)!==this.as&&this.selectUsualChannel(t)}undo(t){this.i.revert(t)}Pi(t,e,i,r){const s=Gl(t,e,i),n=this.se.get(s)??[];this.se.set(s,new Set([...n,...r]))}},x0=(t,e)=>{const i=Zy(t);return i?`${i.channel}: ${e("dangerous.canIdPort",{name:i.name})}`:e("dangerous.canIdNone")},Ns=(t,e)=>Nd.includes(t)?e(`fault.${t}`):e("fault.unknown",{bit:t}),_s=(t,e)=>{const{convert:i,unit:r}=As(t.unit,e);return s=>kt(Pt(i(s),t.decimals),r)},E0=(t,e)=>t.map(({active:i,bit:r,first:s,last:n})=>({active:i,bit:r,help:e(Nd.includes(r)?`faultHelp.${r}`:"faultHelp.unknown"),name:Ns(r,e),time:e(i?"faults.active":"faults.past",{first:xt(s),last:xt(n)}),warning:hw(r)?e("safety.wiring"):""})),A0=({flags:t,gear:e,status:i},r)=>[`${r("dashboard.gear")}: ${r(`gear.${e}`)}`,`${r("dashboard.status")}: ${i<8?r(`status.${i}`):i}`,...Jr(t).map(s=>r(`flag.${s}`))],R0=["qCurrent","dCurrent","qVoltage","dVoltage"],C0=(t,e)=>{const i=t.slice(-8).reverse();return R0.map(r=>{const s=`${r}Raw`,n=i.find(a=>a[s]!==null)?.[s];return{label:e(`metric.${r}`),value:n==null?"-":kt(Pt(n,0),"")}})},O0=(t,e,i,r,s,n)=>{const a=(o,l)=>{const h=t.statistics(e,l),c=d=>d===void 0?"-":s(d);return{average:c(h?.average),highest:c(h?.highest),label:n(o,{minutes:i,time:h?be(h.since):"-"}),lowest:c(h?.lowest)}};return[...i?[a("dashboard.lastMinutes",r)]:[],a("dashboard.since")]},Ms=({current:t,view:e,viewed:i},r)=>!e||!i?r("source.none"):r(e==="controller"&&!t?"source.expired":`source.${e}`,{name:i.source.file??"",time:be(i.source.time)}),ql=class extends ${constructor(){super(),this.arrow=os(),this.missing="",this.source="",this.tabs=[],this.dt=u(lr),this.O=u(Qt),this.yt=u(Z).temperatureUnit(),this.l(u(J).state(),e=>{this.missing=e.viewed?p0(e.viewed,this.s):"",this.source=Ms(e,this.s),this.tabs=e.viewed?Is(e.viewed,this.yt,this.s):[]})}save(){this.O.saveSettings()}undo(e){const{host:i}=this[Y],r=this.tabs.flatMap(n=>n.rows).findIndex(n=>n.id===e);this.dt.undo(e);const s=i.querySelectorAll(".undo");(s[Math.min(r,s.length-1)]??i.querySelector(".button"))?.focus()}};ql=I([O("app-changes",{style:_`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 45rem;
            padding: 0.5rem;
        }

        h2 {
            background-color: var(--heading-bg);
            font-size: 1.1em;
            margin: 0;
            padding: 0.25rem 0.5rem;
        }

        p {
            margin: 0.25rem 0 0.5rem;
            overflow-wrap: anywhere;
        }

        section {
            border: var(--table-border);
            margin-bottom: 1rem;
        }

        .save {
            margin-bottom: 0.5rem;
        }

        .row {
            align-items: center;
            border-top: var(--table-border);
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            padding: 0.25rem 0.5rem;
        }

        .text {
            /* With large text, the button goes below instead of cutting words. */
            flex: 1 1 11rem;
            min-width: 0;
            overflow-wrap: anywhere;
        }

        .risk {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            padding-inline-start: 0.4rem;
        }

        .reasons {
            white-space: pre-line;
        }

        .problem {
            background-color: var(--danger-bg);
            border-inline-start: 6px solid var(--danger);
            padding-inline-start: 0.4rem;
        }
    `,template:R`
        <page-title id="changes.title"></page-title>
        <p *if="!tabs.length">{{text('changes.none')}}</p>
        <div *if="tabs.length">
            <p>{{source}}</p>
            <p>{{text('changes.notWritten')}}</p>
            <p *if="missing">{{missing}}</p>
            <a class="button primary save" href="/write"
                >{{text('changes.write')}}</a
            >
            <button class="save" @click="save()">
                {{text('file.saveSettings')}}
            </button>
        </div>
        <section *for="tab of tabs track tab.id">
            <h2>{{tab.label}}</h2>
            <div *for="row of tab.rows track row.id" class="row">
                <div class="text">
                    <div>{{row.label}}</div>
                    <div>
                        <bdi>{{row.from}}</bdi>
                        <span aria-hidden="true">{{arrow}}</span
                        ><span class="visually-hidden"
                            >{{text('changes.to')}}</span
                        >
                        <b><bdi>{{row.to}}</bdi></b>
                    </div>
                    <div *if="row.problem" class="problem">{{row.problem}}</div>
                    <div *if="row.risk" class="risk">
                        <b>⚠ {{text('changes.dangerous')}}</b>
                        <span class="reasons">{{row.risk}}</span>
                    </div>
                </div>
                <button
                    class="undo"
                    aria-label="{{text('edit.undoField', {field: row.label})}}"
                    @click="undo(row.id)"
                >
                    {{text('edit.undo')}}
                </button>
            </div>
        </section>
        <a class="button" href="/controller">{{text('changes.back')}}</a>
    `})],ql);var I0=["voltageCalibration","currentCalibration","weakFluxCalibration"],N0={calibration:[],canDiffers:!1,left:{bytes:[],fields:[]},otherModel:!1,otherVersion:!1,plan:null,unknownModel:!1,unknownStays:!1,withCalibration:!1,withCan:!1},Gi=(t,e,i)=>et(t,e).some(r=>i.includes(r)),Iu=(t,e)=>Rt(t,e).bytes.filter(i=>i!==101),Nu=({viewed:t},e,{known:i,origin:r})=>{if(!t)return"noSettings";if(e&&i?.mayBeMixed)return"mixed";if(Object.keys(t.entries).length)return"unused";const s=r==="backup"||r==="wanted"||!!i&&!i.write.fields;return e&&!s&&Gi(e,t.current,["model"])?"otherModel":null},_0=(t,e,i)=>{const{controller:r,current:s,view:n,viewed:a}=t,o=r&&s?r.original:null,l=Nu(t,o,e);if(!o||!a||l)return{...N0,cannot:l==="noSettings"||o?l:"noController"};const h=a.current,c=n==="file",d=["backup","wanted"].includes(e.origin),p=i.withCalibration??d,f=i.withCan??d,g=et(o,h),w=g.filter(x=>!A[x].readOnly||c&&d&&x!=="model"),k=c?w.filter(x=>I0.includes(x)):[],b=p?w:w.filter(x=>!k.includes(x)),T=Ts(o,h).includes(101),M=Iu(o,h),y=d&&ir(h,e.had),N=[...y?M:[],...f&&T?[101]:[]],S=b.length+N.length>0;return{calibration:k,canDiffers:T,cannot:S?null:"noChanges",left:e.origin==="file"?{bytes:[],fields:g.filter(x=>A[x].readOnly)}:{bytes:[...y?[]:M,...T&&!f?[101]:[]],fields:g.filter(x=>!b.includes(x))},otherModel:Gi(o,h,["model"]),otherVersion:Gi(o,h,fe),plan:S?{before:o,bytes:N,desired:h,faults:i.faults,fields:b,isWhole:c}:null,unknownModel:!d&&c&&(ke(o)||ke(h)),unknownStays:!y&&M.length>0,withCalibration:p,withCan:f}},M0=(t,e)=>{const{viewed:i}=t,{had:r,known:s}=e,n=s?.now??null,a=s?.isUnread?null:n,o=i&&Ba(i.current,r),l=Nu(t,n,e)??(o&&ke(o)?"fromCan":null);if(!i||l)return{before:n,cannot:l,now:a,otherModel:!1,otherVersion:!1,settings:null,unknownDiffers:!1,unknownStays:!1};const h=i.current,c=r.length>0&&!ir(h,r);return{before:n,cannot:null,now:a,otherModel:!!n&&Gi(n,h,["model"]),otherVersion:!!n&&Gi(n,h,fe),settings:o,unknownDiffers:!!n&&!c&&Iu(n,h).length>0,unknownStays:c}},P0=t=>Yt.filter(e=>{const i=A[e],r=L(t,i),{known:s,max:n}=Zi(i);try{return va(i,r),i.type==="number"&&!s&&r===n}catch{return!0}}),L0=(t,e)=>Yt.filter(i=>i.endsWith("Program")&&e(L(t,A[i]))),Ve=t=>L0(t,e=>e===21),St=t=>Ve(t).length>0,Qn=t=>rr(t)!=="A",se=(t,e)=>!e?.isByHand&&![...t?[t.before,er(t.before,t)]:[],...e?[e.base,e.now,e.wanted]:[]].some(i=>i&&(ks(i)||St(i))),_u=["exchangeHallYellowBlue","exchangePhaseBlueGreen","hallShiftAngle","motorRotationReversed","polePairs"],$0=["weakFluxCalibration",...fe],D0=["busCurrentLimit","overvoltage","phaseCurrentMax","sportCurrentLimit"],rs={bytes:[],fields:[]},Ft=({isUnread:t,now:e,wanted:i})=>e&&!t?Rt(i,e):rs,gt=({bytes:t,fields:e})=>t.length+e.length>0,so=({now:t,wanted:e})=>ks(e)||!!t&&yi(t),no=t=>{const{fault:e,faultStays:i,isRestarted:r,write:s}=t;return!r&&!i&&(s.pages===7||e!==!1||!Ft(t).fields.length||so(t))},ce=t=>{const{base:e,fault:i,faultStays:r,isRestarted:s,isUnread:n,learned:a,now:o}=t;if(t.mayBeMixed)return"mixed";if(n||!o)return"unknown";const l=Ft(t);if(gt(l)){const h=no(t);return(h||i===!1)&&e&&z(e,o)?"old":h?"memory":i===!1&&!l.fields.length?"otherData":"partly"}return t.isUnproven&&!s&&!r?"unproven":i!==!1?i?r?"failed":"memory":"unchecked":a.length&&s?"learned":s?"kept":"stored"},oe=t=>{const e=ce(t);return["failed","memory","mixed","otherData","partly","unknown"].includes(e)||e==="old"&&t.fault!==!1},Mu=t=>(Ps(t)||Object.keys(t.portsBefore).length>0)&&Ft(t).fields.some(e=>_u.includes(e)),Pu=({base:t,wanted:e,write:{fields:i,pages:r}},s)=>r===7&&(!i||i.includes(s))&&(!t||L(t,A[s])!==L(e,A[s])),Lu=t=>{const{fields:e}=Ft(t);return e.length>0&&e.every(i=>D0.includes(i)&&Pu(t,i)&&L(t.now,A[i])<L(t.wanted,A[i]))},F0=t=>{const{faultStays:e,write:i}=t,r=Ft(t);return gt(r)&&!no(t)&&(e||so(t)||Lu(t)||i.pages===7&&r.fields.some(s=>i.repeated.includes(s)||$0.includes(s)&&Pu(t,s)))},Ps=t=>!!t.now&&St(t.now)||ce(t)!=="old"&&St(t.wanted),Gt=t=>{const e=ce(t);return t.isClosed?null:["failed","partly","unknown"].includes(e)?"problem":Ps(t)?"learning":e==="mixed"?"memory":e==="memory"||e==="otherData"?e:e==="unproven"||t.isRestarted&&e!=="unchecked"?null:e==="old"?"compareOld":"compare"},U0=["problem","memory","otherData","learning","compare","compareOld"],B0=t=>U0.map(e=>t.find(i=>Gt(i)===e)).find(Boolean)??null,ne=({isUnread:t,now:e},i)=>!!e&&!t&&z(e,i),V0=(t,e)=>!t.isUnread&&!!e&&!ne(t,e.original),H0=(t,{fault:e,isFirst:i,isRestart:r,settings:s})=>{const{base:n,isUnread:a,now:o,wanted:l}=t;if(i||!r||e!==!1||a||!o||!St(l)||!St(s))return[];const h=et(l,o),c=n&&et(n,s);return et(l,s).filter(d=>_u.includes(d)&&!h.includes(d)&&(!c||c.includes(d)))},jl=(t,e)=>{const{fault:i,isAnyway:r,isFirst:s,settings:n,time:a}=e,{base:o}=t,l=!s&&i!==!0&&!t.isUnread&&!!t.now&&!!o&&!gt(Rt(t.wanted,t.now))&&gt(Rt(t.wanted,n))&&z(o,n),h=e.isRestart||l,c=H0(t,e),d={...t,fault:i??(t.fault||null),faultStays:i!==!1&&(t.faultStays||h&&i===!0),isClosed:!1,isRestarted:h||t.isRestarted&&ne(t,n),isUnread:!1,learned:[...new Set([...t.learned,...c])],mayBeMixed:!!t.mayBeMixed&&!h,now:n,readTime:a,wanted:Ss(n,t.wanted,{bytes:[],fields:c})},p=!gt(Ft(d));return{...d,isByHand:!!t.isByHand&&!d.isRestarted,isUnproven:p&&!d.isRestarted&&(r||!!t.isUnproven&&ne(t,n)),base:ce(d)==="kept"?d.wanted:d.base,write:{...d.write,arrived:d.write.arrived||p&&!d.mayBeMixed}}},$u=(t,e,{desired:i,isWhole:r})=>{const s=Rt(t,e),n=Rt(i,e);return r?{bytes:s.bytes.filter(a=>!n.bytes.includes(a)),fields:s.fields.filter(a=>!n.fields.includes(a))}:rs},zl=(t,{before:e,had:i=[],hadFault:r=!1,id:s,left:n=rs,plan:a,settings:o,time:l})=>{const h=t&&ce(t),c=(t&&(h==="old"?t.base:t.wanted))??e,d=t&&(oe(t)||!t.now||h==="unproven"&&t.fault===!0)?t.base:t?.now??e,p=a&&c&&e?er(Ss(e,c,$u(c,e,a)),a):o,f=c?[...Ve(c),...Ve(p)]:[],g=Object.fromEntries(f.flatMap(w=>{const k=Ve(c).includes(w)?t?.portsBefore[w]:L(c,A[w]);return k===void 0?[]:[[w,k]]}));return{accepted:rs,base:d,fault:t?t.fault:r||null,faultStays:!1,id:t?.id??s,isByHand:!!t&&!se(null,t),isClosed:!1,isRestarted:!1,isUnproven:!1,isUnread:!0,learned:St(p)?t?.learned??[]:[],now:t?t.now:e,portsBefore:{...t&&Mu(t)&&t.portsBefore,...g},readTime:t?.readTime??l,wanted:p,write:{arrived:!1,confirmed:!1,fields:a&&[...a.fields],isBack:!!a?.isWhole&&!gt(n)&&i.some(w=>z(w,p)),left:n,pages:0,repeated:a&&t?.write.pages===7?a.fields.filter(w=>(t.write.fields?.includes(w)??!0)&&L(t.wanted,A[w])===L(p,A[w])):[],time:l}}},Du=t=>["otherData","partly"].includes(ce(t)),W0=t=>{if(!Du(t))return t;const{bytes:e,fields:i}=Ft(t),{accepted:r}=t;return{...t,accepted:{bytes:[...new Set([...r.bytes,...e])],fields:[...new Set([...r.fields,...i])]},base:t.now,isByHand:!t.isRestarted&&!se(null,t),wanted:t.now}},ii={doubt:null,id:null,others:[],wasOff:null},qi=({id:t,others:e},i)=>e.includes(i.id)||t!==null&&t!==i.id,Lr=(t,e,i,r)=>{const{doubt:s,id:n,others:a}=t;if(n!==null)return null;const o=!!r&&!!Fu(t,e,r);return e.find(l=>!a.includes(l.id)&&(Gt(l)||l.id===s||!!r&&!o&&!l.isRestarted&&!oe(l)&&!ne(l,r)||i&&(oe(l)||!(l.isClosed||o))))??null},Fu=({id:t,others:e},i,r)=>i.find(s=>t===null?!e.includes(s.id)&&!Gt(s)&&!oe(s)&&ne(s,r):s.id===t)??null,Uu=(t,e,i)=>[...e.filter(r=>r.id===t).flatMap(({base:r,now:s})=>[s,r]),...i.filter(r=>r.controller===t).map(r=>r.before)].filter(r=>r!==null),G0=(t,e,i,r)=>{const s=n=>n.some(a=>a&&z(a,t));return s(Uu(e,i,r))?"backup":i.some(n=>n.id===e&&s([n.wanted]))?"wanted":s([...i.flatMap(({base:n,now:a})=>[n,a]),...r.map(n=>n.before)])?"otherBackup":"file"},q0=class{constructor(t=v){this.bn=t,this.contact=ii,this.timing={gone:3e3,slept:3e4},this.wi=null,this.yn=!1,this.bi=null}answered(){const t=this.bn(),e=t-(this.bi??-1/0);this.bi=t,!(this.yn&&e<this.timing.slept)&&(e>=this.timing.gone?this.contact=ii:this.wi&&this.contact===ii&&(this.contact=this.wi),this.wi=null)}hold(t){this.yn=t,t&&(this.bi=this.bn())}waiting(){const t=this.bn();this.yn&&t-this.bi<this.timing.slept&&(this.bi=t)}quiet(t){["connecting","notConnected","reconnecting"].includes(t)?(this.contact=ii,this.wi=null):!this.wi&&t!=="paused"&&this.bi!==null&&(this.wi=this.contact,this.contact=ii)}},j0=0,Bu={busCurrentLimit:1e3,fluxWeakening:5e3,overvoltage:200,phaseCurrentMax:15e3,sportCurrentLimit:1e3},z0=12450,ji=(t,e)=>L(t,A[e]),ao=t=>({max:Bu.busCurrentLimit,min:Math.max(ji(t,"busCurrentLimit")+1,ji(t,"sportCurrentLimit"))}),Vu=(t,e)=>{const{max:i,min:r}=ao(t);if(!Number.isInteger(e)||e<r||e>i)throw new m("unlockLimit",`REV_4750 A limit of ${e} A`,{max:i,min:r})},K0=t=>{const{max:e,min:i}=ao(t);return i>e||Da(t)||ms(t)&&ji(t,"phaseCurrentMax")>=z0||Object.entries(Bu).some(([r,s])=>ji(t,r)>s)},Y0=(t,{faults:e,isAsked:i,known:r})=>{if(!yi(t))return"notLocked";if(i)return"which";const s=$a(e);return r&&(r.mayBeMixed||!r.isRestarted||!ne(r,t))||s.includes(9)&&!r?.faultStays?"restart":s.length?"fault":St(t)?"learning":K0(t)?"unusual":null},oo=t=>Kr(t,A.brand,j0),Hu=(t,e,i)=>{const r=n=>Kr(n,A.busCurrentLimit,i),s=oo(e);switch(t){case"limits":return r(e);case"undervoltage":return Kr(r(s),A.underVoltage,zd);default:return s}},X0=(t,e,i,r)=>{Vu(i,r);const s=Hu(t,i,r),n={before:e,bytes:[],desired:s,faults:t==="restore"?[9]:[],fields:et(e,s),isWhole:!1};return t==="limits"||t==="undervoltage"?{...n,factory:er(e,n)}:n},Q0=(t,{before:e,isRestarted:i,isUnconfirmed:r,limit:s,now:n,shown:a})=>{if(t==="undervoltage"&&Da(n))return"restore";if(!i)return"notRestarted";if(z(n,oo(e)))return"unlocked";if(!z(n,e))return t==="limits"&&ji(n,"busCurrentLimit")!==s?"unstored":"different";if(!z(a,Hu(t,e,s)))return"locked";switch(t){case"limits":return"brand";case"brand":return"brandAgain";case"brandAgain":return r?"locked":"undervoltage";default:return"locked"}},J0=["brand","brandAgain","limits","restore","undervoltage"],Z0=t=>J0.includes(t),Wu=1,te=(t,e)=>{let i=null;try{if(i=localStorage.getItem(t),i===null)return{items:[],others:[],text:i};const[r,s]=JSON.parse(i);if(r===Wu&&Array.isArray(s))return{items:s.filter(e),others:s.filter(n=>!e(n)),text:null}}catch{}return{items:[],others:[],text:i}},Le=(t,e)=>{try{return localStorage.setItem(t,e),localStorage.getItem(t)===e}catch{return!1}},Ii=(t,e)=>JSON.stringify([Wu,[...t,...e]]),$r=()=>Math.floor(Math.random()*Number.MAX_SAFE_INTEGER)+1,Me="writeState",ti="writeBackups",tk=20,ek=10,mi=t=>Array.isArray(t)&&t.every(e=>Yt.includes(e)),zi=t=>Array.isArray(t)&&t.every(Number.isFinite),Mi=t=>typeof t=="boolean",Gu=t=>!!t&&mi(t.fields)&&zi(t.bytes),ik=t=>!!t&&Mi(t.arrived)&&Mi(t.confirmed)&&Mi(t.isBack)&&Gu(t.left)&&mi(t.repeated)&&(t.fields===null||mi(t.fields))&&zi([t.pages,t.time]),xr=t=>!!t&&zi([t.id,t.readTime,t.revision])&&[t.faultStays,t.isClosed,t.isRestarted,t.isUnread].every(Mi)&&[t.isByHand,t.isUnproven,t.mayBeMixed].every(e=>e===void 0||Mi(e))&&[!0,!1,null].includes(t.fault)&&(t.base===null||Tt(t.base))&&(t.now===null||Tt(t.now))&&Tt(t.wanted)&&mi(t.learned)&&Gu(t.accepted)&&(t.now!==null||!(t.accepted.bytes.length+t.accepted.fields.length))&&!!t.portsBefore&&mi(Object.keys(t.portsBefore))&&zi(Object.values(t.portsBefore))&&ik(t.write),Er=t=>!!t&&(t.before===null||Tt(t.before))&&(t.fields===null||mi(t.fields))&&zi([t.controller,t.id,t.time])&&Tt(t.sent),rk=class{constructor(){this.isStored=!0,this.yi=new Map}get unreadable(){const t=[te(ti,Er),te(Me,xr)];return t.some(e=>e.text!==null)?"all":t.some(e=>e.others.length)?"some":null}backups(){return te(ti,Er).items}begin(t,e){if(this.unreadable==="all")throw new m("writeUnreadable","REV_4727 Unknown stored data");const{id:i=$r()}=e;e.id===void 0&&this.Bo([{...e,id:i},...this.backups()]);const r=this.backups().find(s=>s.id===i);if(r&&this.put(t),!r||!this.isStored)throw new m("writeNoBackup","REV_4712 The backup could not be stored");return r}get(t){return this.records().find(e=>e.id===t)??null}has(t){const{revision:e}=t;return this.os().some(i=>i.id===t.id&&i.revision===e)}nextId(){return $r()}put(t){this.yi.set(t.id,{...t,revision:Math.max(0,...this.os().map(e=>e.revision))+1}),this.E()}putAside(){const t=[{key:ti,...te(ti,Er)},{key:Me,...te(Me,xr)}].filter(e=>e.text!==null||e.others.length).every(({items:e,key:i,others:r,text:s})=>{const n=`${i}.${$r()}`;return Le(n,s??JSON.stringify(r))&&Le(i,Ii(e,[]))});return this.yi.size&&this.E(),t}records(){return this.os()}undo(t,e,i){this.Bo(i),e?this.put(e):(this.yi.delete(t),this.E(t))}os(){const t=new Map(te(Me,xr).items.map(e=>[e.id,e]));for(const[e,i]of this.yi)(t.get(e)?.revision??0)<=i.revision&&t.set(e,i);return[...t.values()].sort((e,i)=>i.revision-e.revision)}E(t){const e=te(Me,xr),i=this.os().filter((s,n)=>s.id!==t&&(n<ek||oe(s)));if(this.isStored=e.text===null&&Le("writeState",Ii(i,e.others)),this.isStored)return;i.forEach(s=>this.yi.set(s.id,s));const r=e.items.filter(s=>s.id!==t&&(oe(s)||this.yi.get(s.id)?.revision===s.revision));if(e.text===null&&r.length<e.items.length){const s=Ii(r,e.others);if(!Le("writeState",s)){try{localStorage.removeItem(Me)}catch{}Le(Me,s)}}}Bo(t){const{others:e,text:i}=te(ti,Er);i===null&&Le(ti,Ii(t.slice(0,tk),e))}},Kl={bytes:[],fields:[]},sk=t=>t==="comparing"||t==="writing",nk=t=>{const{bytes:e,fields:i}=Ft(t);return e.length+i.length>0},ei=({faults:t})=>!!(t>>>9&1),ak=t=>{if(t instanceof m){if(t.id==="writeFault")return new m("unlockFault",`REV_4752 ${t.message}`);if(t.id==="writeChanged"||t.id==="writeCompared")return new m("unlockRefused",`REV_4753 ${t.message}`)}return t},Yl=(t,e)=>{const i={count:0,stop:()=>r.unsubscribe()},r=t.subscribe(s=>i.count+=e(s));return i},Xe=class{constructor(t=u(X),e=u(J),i=u(Es),r=new q0){this.dr=i,this.presence=r,this.timing={answer:3e3,pause:100,reads:6,silentReads:3,otherTab:1e3,store:1e3,start:4e3,look:2e3,looks:4},this.qe="refused",this.T=u(dt),this.a=u(Z),this.k=u(le),this.Zt=null,this.e=new j({attempt:0,attempts:0,backups:[],contact:ii,failure:null,isStored:!0,page:0,phase:"idle",record:null,records:[],task:null,unlock:null,unreadable:null}),this.r=new rk,this.W=u(Ke),this.c=t,this.i=e,pt([t.status(),e.state()]).subscribe(([{state:s},{controller:n,current:a}])=>{sk(s)||(a?(this.kn(),this.Vo(n.original)):(r.quiet(s),this.Tn()))}),t.live().subscribe(()=>this.kn()),window.addEventListener("storage",({key:s})=>{["writeBackups","writeState",null].includes(s)&&this.$()}),this.$()}accept(){this.Sn(t=>{const{fields:e}=Ft(t);return this.i.snapshot().view==="file"&&this.i.closeFile(),this.i.snapshot().viewed&&e.forEach(i=>this.i.revert(i)),this.K("accepted what the controller has"),W0(t)})}async answer(t,e,i=!1){const{contact:r,phase:s}=this.snapshot();if(s!=="idle")return;this.K(`controller ${t}: ${e?`the same, off: ${i}`:"another one"}`);const n=r.others.filter(o=>o!==t);this.ki(e?{doubt:null,id:t,others:n,wasOff:i}:{...r,doubt:null,others:[...n,t]}),e&&(this.Zt=t),await this.$();const{state:a}=this.c.snapshot();e&&ct(a)&&a!=="noAnswer"&&await this.Se(t)}async close(){const{record:t}=this.snapshot(),e=await this.dr.isOtherWriting();this.Sn(i=>({...i,isClosed:!0}),t,!e)&&(this.Zt=null,this.t({record:null}),this.$())}leave(t){const{failure:e,phase:i}=this.snapshot();i==="idle"&&(e?.id==="refused"&&this.t({failure:null}),t&&this.close())}askAgain(t){const{contact:e,phase:i}=this.snapshot();i==="idle"&&(this.Zt=t,this.F(t,e),this.$())}async check(t=!1){const{record:e}=this.snapshot();e&&await this.Se(e.id,t||null)}async checkAnyway(){const{record:t}=this.snapshot();t&&await this.Se(t.id,null,!0)}putAside(){if(this.snapshot().phase==="idle"){const t=this.r.putAside();this.K(`put aside what can not be read: ${t}`),this.$()}}async restart(){const{record:t}=this.snapshot();t&&await this.C("restarting","restart",async e=>{await this.Vi(e,t.id)})}show(t){this.Zt=t,this.$()}snapshot(){return this.e.getValue()}source(){const{controller:t,current:e,viewed:i}=this.i.snapshot();return this.ur(i?.original??null,t&&e?t.original:null)}ur(t,e){const{backups:i,contact:r,records:s}=this.snapshot(),n=e?Fu(r,s,e):s.find(o=>o.id===r.id)??null,a=n?.id??null;return{had:Uu(a,s,i),known:n&&r.wasOff?{...n,mayBeMixed:!1}:n,origin:t?G0(t,a,s,i):"file"}}state(){return this.e.asObservable()}async write(t,e=Kl,i=!1){await this.C("reading","refused",async r=>{const s=await this.Ho(r,t,{left:e});i&&se(t,s)&&await this.Vi(r,s.id)})}cannotUnlock(t,e=[]){const{contact:i,records:r}=this.snapshot();return Y0(t,{faults:e,isAsked:!!Lr(i,r,!0,t),known:this.ur(null,t).known})}showObstacle(t){const{contact:e,phase:i,records:r}=this.snapshot(),s=Lr(e,r,!0,t)??this.ur(null,t).known;if(i!=="idle"||!s)return;const n={...s,isClosed:!1};this.Sn(()=>n,s)&&(this.show(s.id),Gt(n)||this.askAgain(s.id))}async unlock(t,e){if(this.snapshot().phase!=="idle")return;this.t({unlock:{result:null,step:null}}),await this.C("reading","refused",s=>this.vc(s,t,e));const{failure:i,unlock:r}=this.snapshot();if(r&&!r.result){const s=i?.id==="refused"&&[null,"limits"].includes(r.step);this.t({unlock:{...r,result:s?"notStarted":"failed"}})}}closeUnlock(){this.snapshot().phase==="idle"&&this.t({unlock:null})}async writeBlind(t,e){await this.C("reading","refused",async i=>{if(this.c.isBridge)throw new m("bridgeReadFirst","REV_4740 Not read");this.Wo(null),this.it();const{had:r,known:s}=this.ur(null,null),n=Ba(t,r),{controller:a,last:o}=this.i.snapshot(),l=(a??o)?.original,h=z(n,t)?n:t,c=Yl(i.messages,()=>1),d=Yl(i.raw,f=>f.length);let p=null;try{for(let g=0;g<this.timing.silentReads&&!d.count;g+=1)await i.read();p=d.count?null:await i.probe(h);const f=v();await this.b(i,{approve:()=>wv(h,r,{answers:c.count,bytes:d.count,live:p},e),backup:{before:null,fields:null,sent:h,time:f},last:s,names:l?et(l,h):[],record:zl(s,{before:null,id:this.r.nextId(),plan:null,settings:h,time:f})})}finally{c.stop(),d.stop()}})}async Ho(t,e,{left:i=Kl,unlock:r}={}){const s=[await this._(t),await this._(t)],n=s[0]&&s[1]?await t.live():null,a={live:n,reads:s},o=Yd(e,a),l=s[1];this.Vo(l),this.Wo(l),this.it();const{had:h,known:c}=this.ur(null,l);if(e.bytes.some(T=>T!==101)&&!ir(e.desired,h))throw new m("writeChanged","REV_4728 Unknown data");const d=v(),p=c&&jl(c,{fault:ei(n),isFirst:!1,isRestart:!!this.snapshot().contact.wasOff,settings:l,time:d});if(p&&!ne(c,l)&&nk(p))throw this.r.put(p),this.Zt=p.id,this.ki({...this.presence.contact,wasOff:null}),new m("writeCompared","REV_4731 It is different");if(p?.mayBeMixed)throw new m("writeMixed","REV_4741 Not restarted yet");const f=zl(p,{before:l,had:h,hadFault:ei(n),id:this.r.nextId(),left:i,plan:e,settings:o,time:d}),g=r?oo(r.before):o,w=r?.backup??{before:l,fields:r?et(l,g):[...e.fields],sent:g,time:d},k=r?{...f,wanted:g,write:{...f.write,fields:w.fields,time:w.time}}:f,b=T=>!!r&&!!T.before&&z(T.before,r.before)&&T.sent.join()===g.join();return await this.b(t,{approve:T=>gv(e,a,b(T)?{before:l,sent:o}:T),backup:w,last:p,names:e.fields,record:k}),k}async vc(t,e,i){this.it();const r=this.cannotUnlock(e);if(r)throw new m("unlockRefused",`REV_4751 ${r}`);let s,n="limits",a=e;for(;Z0(n);){const o=n;this.qe="refused",this.K(`unlock: ${o}, limit ${i}`),this.t({attempt:0,page:0,phase:"reading",unlock:{result:null,step:o}});const{id:l}=await this.Ho(t,X0(o,a,e,i),{unlock:{backup:s,before:e}}).catch(f=>{throw ak(f)});s??=this.r.backups().find(f=>f.controller===l);const h=await this.Vi(t,l,!0),{isRestarted:c,now:d,write:p}=this.r.get(l);a=d,n=Q0(o,{before:e,isRestarted:c,isUnconfirmed:this.c.isBridge&&!p.confirmed,limit:i,now:a,shown:h})}this.K(`unlock: ${n}`),this.t({unlock:{...this.snapshot().unlock,result:n}})}Sn(t,e=this.snapshot().record,i=!0){if(this.snapshot().phase!=="idle")return!1;const r=i&&(!e||this.r.has(e));if(e&&r&&this.r.put(t(e)),this.t({failure:null}),!r){const s=e&&this.r.get(e.id);this.t({record:s?.isClosed?null:s})}return this.$(),r}F(t,e){this.ki({doubt:t,id:null,others:e.others.filter(i=>i!==t),wasOff:null})}Wo(t){const{contact:e}=this.snapshot();if(Lr(e,this.r.records(),!0,t))throw new m("writeWhich","REV_4725 Which controller?")}Vo(t){const{contact:e,record:i}=this.snapshot(),r=e.id??i?.id,s=r===void 0?null:this.r.get(r);s&&!s.isUnread&&e.wasOff===null&&e.doubt!==s.id&&!qi(e,s)&&!ne(s,t)&&this.F(s.id,e)}kn(){this.presence.answered(),this.Tn()}it(){this.t({backups:this.r.backups(),records:this.r.records()})}Se(t,e=null,i=!1){return this.C("comparing","compare",r=>(this.presence.hold(this.snapshot().contact.wasOff!==null),this.xn(r,t,{isAnyway:i,isFirst:!1,wasOff:e})))}ki(t){this.presence.contact=t,this.Tn()}Tn(){const{contact:t}=this.presence;this.snapshot().contact!==t&&this.t({contact:t})}async _(t){const e=await t.read();return e&&this.kn(),e}async C(t,e,i){if(this.snapshot().phase!=="idle")return;let r=Promise.resolve();this.qe=e,this.t({attempt:0,failure:null,page:0,phase:t}),this.W.request("writing");try{await this.dr.write(async()=>{try{await this.c.whileWriting(s=>r=i(s),t==="comparing"?"comparing":"writing")}finally{await r.catch(()=>{})}})}catch(s){this.K(`FAILED ${s instanceof Error?s.message:s}`),this.t({failure:{id:this.qe,text:_t(s,(n,a)=>this.T.get(n,a))}})}finally{this.W.release("writing"),this.presence.hold(!1),this.t({phase:"idle"}),await this.$()}}async b(t,{approve:e,backup:i,last:r,names:s,record:n}){const{id:a}=n,{contact:o}=this.presence,l=this.r.backups(),h=this.Zt;let c=!1,d=null,p=()=>{};const f=new Promise(b=>p=b),g=t.messages.subscribe(b=>{d?.isStarted&&_m(b)&&(c=ei(Ei(b,yt.BATTERY)),this.pr(a,{confirmed:!0},c),p())});try{const b=this.c.isBridge,T=this.r.begin({...n,mayBeMixed:b},{...i,controller:a});this.K(`starts, ${i.before?"with backup":"BLIND"}: ${s.join(" ")}`),this.i.expectWritten(s),this.Zt=a,this.ki({...o,doubt:null,id:a,wasOff:null}),this.t({phase:"sending",record:this.r.get(a)});for(let M=1;M<=7;M+=1)await t.pause(this.timing.pause),d??=e(T),this.qe="interrupted",this.presence.hold(!0),await t.sendPage(d),this.pr(a,{pages:M}),this.t({page:M});await Promise.race([f,t.pause(this.timing.answer)])}catch(b){const T=b instanceof m&&b.id==="bridgeNotSent";throw!d?.isStarted||T?(this.qe="refused",this.Zt=h,this.r.undo(a,r,l),this.i.expectWritten([]),this.presence.contact.id===a&&this.ki(o)):this.pr(a,{}),b}finally{g.unsubscribe()}const{before:w,sent:k}=i;this.K(`byte 67: ${w?.[67]??"unknown"} before, ${k[84]} sent`),this.t({phase:"verifying"});try{await this.xn(t,a,{isFirst:!0,memoryFault:c,reads:w?this.timing.reads:this.timing.silentReads})}catch(b){if(this.pr(a,{}),w||!(b instanceof m&&b.id==="writeNotRead"))throw b}}async Vi(t,e,i=!1){this.qe="notRestarted",this.t({attempt:0,phase:"restarting"}),await t.pause(this.timing.store);const r=await this._(t),s=r&&await t.live();if(this.snapshot().contact.id!==e)throw new m("writeWhich","REV_4733 Which controller?");if(!s)throw new m("writeNoLive","REV_4734 No live data");if(s.rpm!==0)throw new m("writeMotor",`REV_4735 Motor at ${s.rpm} RPM`);if(i?St(r):!se(null,this.r.get(e)))throw new m("writeOnlyByHand","REV_4737 Not by itself");const n=ei(s);let a=!1,o=!1;const l=t.messages.subscribe(h=>{a||=Mm(h)});try{this.K(`restarting, memory fault ${n}`),this.qe="restart",this.presence.hold(!0),await t.sendRestart(),this.pr(e,{isReset:!0}),await t.pause(this.timing.start),this.presence.waiting(),await t.followChannel(r),o=i&&await this.Ti(t,r)||n&&await this.bc(t)&&(a||!this.r.get(e)?.mayBeMixed),this.K(`restart seen: ${o}, fault before ${n}, answer ${a}`)}finally{l.unsubscribe()}return a&&this.c.isBridge&&this.r.put({...this.r.get(e),mayBeMixed:!1}),this.t({phase:"verifying"}),await this.xn(t,e,{isFirst:!1,wasOff:o}),r}async Ti(t,e){this.presence.waiting();const i=await this._(t);return!!i&&!z(i,e)}async bc(t){const{look:e,looks:i}=this.timing;for(let r=1;r<=i;r+=1){this.presence.waiting();const s=await this._(t)&&await t.live();if(s&&(s.rpm!==0||!ei(s)))return s.rpm===0;r<i&&await t.pause(e)}return!1}async xn(t,e,{isAnyway:i=!1,isFirst:r,memoryFault:s=!1,reads:n=this.timing.reads,wasOff:a=null}){let o=null,l=null,h=null;for(let M=1;M<=n&&!l;M+=1){this.t({attempt:M,attempts:n}),this.presence.waiting();const y=await this._(t);y&&(h=o&&z(y,o)?y:null),o=y,l=y&&h?await t.live():null}if(!h)throw new m("writeNotRead","REV_4722 No two equal answers");const c=this.r.get(e),{contact:d}=this.snapshot(),p=d.id===e,f=a??d.wasOff;if((!r||p)&&t.finish(h,r),qi(d,c))throw new m("writeOther","REV_4726 Another controller");const g=!ne(c,h),w=!Gt(c)&&!oe(c);if(p?g&&!c.isUnread&&f===null:g||!w){this.F(e,d);return}p&&this.ki({...d,wasOff:null});const k=jl(c,{fault:s||l&&ei(l),isAnyway:i||!this.a.needsProof()&&se(null,c),isFirst:r,isRestart:!!f,settings:h,time:v()});this.Zt=e,this.r.put(k),this.t({record:k});const{bytes:b,fields:T}=Rt(k.wanted,h);if(this.K(`read back: ${ce(k)}, memory fault ${k.fault}, different ${T.join(" ")}, bytes ${b.join(" ")}, byte 67 is ${h[67]}`),r){const{file:M,view:y}=this.i.snapshot();y==="file"&&z(M.current,h)&&this.i.closeFile(!0)}}pr(t,e,i=!1){const r=this.r.get(t),s={...r,fault:i||r.fault,isClosed:!1,mayBeMixed:!!r.mayBeMixed&&!e.confirmed,write:{...r.write,...e}};this.r.put(s),this.t({record:s})}K(t){this.k.note(`WRITE ${t}`)}async $(){const t=await this.dr.isOtherWriting();if(this.snapshot().phase!=="idle")return;if(t){clearTimeout(this.ut),this.ut=setTimeout(()=>this.$(),this.timing.otherTab);return}const e=this.r.records(),i=B0(e),r=e.find(s=>s.id===this.Zt&&!s.isClosed);this.t({backups:this.r.backups(),isStored:this.r.isStored,record:r??i,records:e,task:i&&Gt(i),unreadable:this.r.unreadable})}t(t){this.e.next({...this.snapshot(),...t})}},lo=class{constructor(t=u(X),e=u(J),i=u(Xe),r=u(Es),s=u(sr)){this.c=t,this.i=e,this.o=i,this.dr=r,this.Ut=s,this.timing={adapter:3500,controller:4e3,store:1e3},this.z=u(Ee),this.Oe=new j(null),this.T=u(dt),this.k=u(le),this.c.status().subscribe(({state:n})=>{ct(n)||this.clearError()})}clearError(){this.Oe.next(null)}error(){return this.Oe.asObservable()}get hasAdapter(){return this.Ut.isBlueAdapter()}async restartAdapter(){await this.C("adapter",async t=>{await t.sendAdapterRestart(),await t.pause(this.timing.adapter)})}async restartController(){if(!oi(this.e))return;const t=this.yc();let e=this.e==="noAnswer",i=!e&&!t,r=!1;do{if(!i){const s=await this.kc(e,t);if(!s.isAgreed)return;r=e&&!s.isHeard}if(!r&&this.Tc()){await this.Sc();return}e=!await this.xc(t,r),i=!1}while(e)}get e(){return this.c.snapshot().state}F(t,e){return this.z.ask({action:this.s("write.after.restart"),question:this.s(t?"dangerous.restartSilent":"dangerous.restartHelp"),title:this.s("write.restart.title"),...e&&{warning:this.s("dangerous.restartLearning")}},()=>oi(this.e))}async kc(t,e){let i=!1;const r=this.c.live().subscribe(()=>i=!0);try{return{isAgreed:await this.F(t,e),isHeard:i}}finally{r.unsubscribe()}}j(t){ct(this.e)&&this.Oe.next(t)}Tc(){const{contact:t,record:e}=this.o.snapshot();return!!e&&t.id===e.id&&!!Gt(e)&&se(null,e)}async xc(t,e){let i=!0;return await this.C("controller",async r=>{await r.pause(this.timing.store);const s=await r.read(),n=s&&await r.live();if(n&&n.rpm!==0)throw new m("writeMotor",`REV_4760 Motor at ${n.rpm} RPM`);if(s&&St(s)&&!t)throw new m("writeOnlyByHand","REV_4761 Self-learning");if(!n&&!e){i=!1;return}await r.sendRestart(!n),await r.pause(this.timing.controller),s&&await r.followChannel(s)}),i}yc(){const{controller:t,last:e}=this.i.snapshot(),{contact:i,record:r}=this.o.snapshot(),s=(t??e)?.original;return!!s&&St(s)||!!r&&!qi(i,r)&&(!!r.isByHand||Ps(r)||!r.isRestarted&&!!r.base&&St(r.base))}async Sc(){this.clearError(),await this.o.restart();const{failure:t}=this.o.snapshot();t&&this.j(t.text)}async C(t,e){if(oi(this.e)){this.clearError(),this.k.note(`RESTART ${t}`);try{await this.dr.write(()=>this.c.whileRestarting(e))}catch(i){this.k.note(`RESTART failed: ${i}`),this.j(_t(i,(r,s)=>this.s(r,s)))}}}s(t,e){return this.T.get(t,e)}},Xl=class extends ${constructor(){super(),this.canRestart=!1,this.connected=!1,this.hasRestart=!1,this.isBusy=!1,this.otherCable=null,this.state="notConnected",this.waiting=!1,this.Vt=u(We),this.ce=u(lo),this.bluetoothApps=this.Vt.bluetoothApps,this.bluetoothSupported=this.Vt.bluetoothSupported,this.cable=u(sr).methods()[0]??null,this.l(u(X).status(),({state:e})=>{this.canRestart=oi(e),this.connected=ct(e),this.hasRestart=this.connected&&this.ce.hasAdapter,this.isBusy=e==="updating"||e==="writing",this.state=e,this.waiting=e==="connecting"}),this.l(this.Vt.state(),()=>{this.otherCable=this.Vt.otherSerialMethod()})}cancel(){this.Vt.cancel()}async connect(e){await this.Vt.connect(e)&&location.pathname==="/connect"&&history.pushState({},"","/controller")}restartAdapter(){this.ce.restartAdapter()}};Xl=I([O("app-connect",{style:_`
        :host {
            display: block;
            padding: 0.5rem;
        }

        .ways {
            display: grid;
            gap: 0.5rem;
            grid-template-columns: repeat(
                auto-fit,
                minmax(min(16rem, 100%), 1fr)
            );
            margin: 0.75rem 0;
        }

        .ways button {
            font-size: 1.2em;
            min-height: 60px;
            width: 100%;
        }

        .state {
            font-size: 1.3em;
            font-weight: bold;
            margin: 1rem 0 0;
        }

        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin: 0.5rem 0;
        }
    `,template:R`
        <page-title id="connect.title"></page-title>
        <page-notices page="connect"></page-notices>
        <div *if="state === 'notConnected'">
            <div class="ways">
                <div>
                    <button
                        class="primary"
                        .disabled="!bluetoothSupported"
                        @click="connect('bluetooth')"
                    >
                        {{text('connect.bluetooth')}}
                    </button>
                    <div *if="!bluetoothSupported">
                        {{text('connect.bluetoothUnsupported')}}
                    </div>
                </div>
                <div>
                    <button
                        class="primary"
                        .disabled="!cable"
                        @click="connect(cable)"
                    >
                        {{text('connect.cable')}}
                    </button>
                    <div *if="!cable">{{text('connect.cableUnsupported')}}</div>
                </div>
            </div>
            <p *if="bluetoothApps">{{text('connect.iphone')}}</p>
            <div *if="otherCable">
                <button @click="connect(otherCable)">
                    {{text('connect.otherCable')}}
                </button>
            </div>
            <adapter-link></adapter-link>
            <a class="button" href="/adapter">{{text('install.title')}}</a>
        </div>
        <div *if="state !== 'notConnected'">
            <p class="state">{{text('state.' + state)}}</p>
            <p *if="waiting">{{text('connect.choose')}}</p>
            <div class="buttons">
                <a *if="connected" class="button" href="/controller"
                    >{{text('connect.show')}}</a
                >
                <button .disabled="isBusy" @click="cancel()">
                    {{text(connected ? 'action.disconnect' : 'action.cancel')}}
                </button>
                <button
                    *if="hasRestart"
                    .disabled="!canRestart"
                    @click="restartAdapter()"
                >
                    {{text('action.restartAdapter')}}
                </button>
            </div>
        </div>
        <docs-link page="guides/connecting"></docs-link>
    `})],Xl);var Jn=["dashboard",...Ja.map(t=>t.id),"ports","file","dangerous"],ok=(t,e,i,r=!1)=>{const{length:s}=t,n=t.indexOf(e),a=(n+s-1)%s,o=(n+1)%s,l={ArrowLeft:r?o:a,ArrowRight:r?a:o,End:s-1,Home:0}[i];return l===void 0?null:t[l]},lk=500,hk=(t,e)=>e>=lk&&t<=e/3,ho=class{constructor(){this.je=new j(Jn[0])}select(t){Jn.includes(t)&&this.je.next(t)}selected(){return this.je.asObservable()}snapshot(){return this.je.getValue()}},Ql=class extends ${constructor(){super(),this.empty=!1,this.hasSettings=!1,this.layouts=[],this.pinned=!1,this.tab="",this.tabs=Jn,this.top=null,this.ze=u(ho),this.En=()=>{const{bottom:e,height:i}=this.top.getBoundingClientRect(),r=this.Go()?.getBoundingClientRect().top??0;(e||i)&&(this.pinned=hk(r+i,window.innerHeight))},this.qo=new ResizeObserver(this.En),this.l(this.ze.selected(),e=>{this.tab=e,this.t(),this.Go()?.scrollTo(0,0)}),this.l(u(J).state(),({viewed:e})=>{this.hasSettings=!!e,this.t()})}onViewInit(){this.qo.observe(this.top),window.addEventListener("resize",this.En)}onDestroy(){super.onDestroy(),this.qo.disconnect(),window.removeEventListener("resize",this.En)}select(e){this.ze.select(e)}Go(){return this[Y]?.host.parentElement}t(){const e=Ja.find(i=>i.id===this.tab);this.layouts=this.hasSettings&&e?[e]:[],this.empty=!this.hasSettings&&(!!e||this.tab==="ports")}};Ql=I([O("app-controller",{style:_`
        :host {
            display: block;
        }

        .top {
            background-color: var(--bg-color);
            z-index: 1;
        }

        .pinned {
            position: sticky;
            top: 0;
        }

        .body {
            padding: 0.5rem;
        }
    `,template:R`
        <h1 class="visually-hidden">{{text('controller.title')}}</h1>
        <div #ref="top" class="top {{pinned ? 'pinned' : ''}}">
            <page-notices></page-notices>
            <tab-bar
                label="controller.title"
                .tabs="tabs"
                .selected="tab"
                @choose="select($event.detail)"
            ></tab-bar>
        </div>
        <div
            id="tab-panel"
            class="body"
            role="tabpanel"
            aria-labelledby="tab-{{tab}}"
        >
            <controller-dashboard
                *if="tab === 'dashboard'"
            ></controller-dashboard>
            <controller-empty *if="empty"></controller-empty>
            <controller-settings
                *for="layout of layouts track layout.id"
                .layout="layout"
            ></controller-settings>
            <controller-ports
                *if="hasSettings && tab === 'ports'"
            ></controller-ports>
            <controller-file *if="tab === 'file'"></controller-file>
            <controller-dangerous
                *if="tab === 'dangerous'"
            ></controller-dangerous>
        </div>
    `})],Ql);var ck=134223872;var Jl=57336,dk=536870912,uk=536891392,pk=new Map([["842d9f27e3d04d3def4275cfe750bec75ece06673596aca3b0c2d7b802cd8ed7",{controller:"EM150-3",version:"30"}],["9e02d58faa90c451ace6a72d85761cd78cd83b7d28afbd31e652e87b0db856c2",{controller:"EM150-3",version:"94"}]]),fk=t=>pk.get(t)??null,qu=Symbol("checked"),mk=t=>{const e=new DataView(t.buffer,t.byteOffset,t.length);let i=4294967295;for(let r=0;r<t.length;r+=4){i^=e.getUint32(r,!0);for(let s=0;s<32;s+=1)i=i&2147483648?i<<1^79764919:i<<1}return i>>>0},gk=class{#t;constructor(t,e,i,r){if(this.hash=i,this.known=r,t!==qu)throw new Error("REV_4801 Not checked");this.#t=e}bytes(){return this.#t.slice()}},vn=t=>{throw new m("firmwareFile",t)},wk=async t=>{t.size!==57340&&vn(`REV_4802 The file has ${t.size} bytes`);const e=new Uint8Array(await t.arrayBuffer()),i=new DataView(e.buffer);mk(e.subarray(0,Jl))!==i.getUint32(Jl,!0)&&vn("REV_4803 The checksum is wrong");const r=i.getUint32(0,!0),s=i.getUint32(4,!0);(r<=dk||r>uk||!(s&1)||s<ck||s>=134281208)&&vn("REV_4804 The addresses are not of such a program");const n=await crypto.subtle.digest("SHA-256",e),a=st(new Uint8Array(n)).replace(/ /g,"");return new gk(qu,e,a,fk(a))},bn={error:null,isConfirmed:!1,isDirect:!1,phase:"idle",progress:0,result:null},vk=3,co=t=>t==="interrupted"||t==="silent",ju=({phase:t})=>t!=="idle"&&t!=="done",zu=class{constructor(t=u(X)){this.c=t,this.timing={answer:3e3,install:15e3,restart:1500,check:6e4,checkInterval:1e3,settle:300},this.O=u(Qt),this.T=u(dt),this.An=!1,this.mr=!1,this.ls=!1,this.k=u(le),this.e=new j(bn),this.W=u(Ke),this.c.status().subscribe(({state:e})=>{const{error:i,result:r}=this.snapshot();if((e==="live"||e==="paused")&&co(r)){if(this.K("it answers again"),this.An){this.Q("notStarted");return}this.t({error:r==="silent"?i:null,result:"answers"})}})}cancel(){this.mr=!0}close(){this.snapshot().phase==="done"&&this.e.next(bn)}snapshot(){return this.e.getValue()}async start(t,e){if(!ju(this.snapshot())){this.An=!1,this.mr=!1,this.ls=!1,this.e.next({...bn,isDirect:this.c.isBridge,phase:"reading"}),this.K(`started with ${t.hash}`),this.W.request("firmware");try{await this.c.whileUpdating(i=>this.C(i,t,e))}catch(i){this.K(`failed: ${i}`);const r=i instanceof m?i.id:null;this.An=r==="firmwareNoStart",this.t({error:this.jo(i),phase:"done",result:this.ls&&r!=="firmwareNotSent"?"interrupted":"notStarted"})}finally{this.K(`ended: ${this.snapshot().result}`),this.W.release("firmware")}}}state(){return this.e.asObservable()}Q(t){this.t({phase:"done",result:t})}K(t){this.k.note(`FIRMWARE ${t}`)}async Ec(t,e){let i=null;for(let s=0;s<vk&&!i;s+=1)i=await t.read();if(!i){if(e)return null;throw new m("writeNoRead","REV_4809 No settings")}if(rr(i)!=="A")throw new m("firmwareChannel","REV_4747 Selected channel");if(!this.snapshot().isDirect&&Jc.some(([s,n])=>i[s]!==n))throw new m("firmwareAdapter","REV_4810 Other settings");const r=await t.live();if(!r)throw new m("writeNoLive","REV_4811 No live data");if(r.rpm!==0)throw new m("writeMotor",`REV_4812 Motor at ${r.rpm} RPM`);return i}async C(t,e,i){const r=await this.Ec(t,i);if(this.mr){this.Q("cancelled");return}if(r&&this.O.saveBackup(r,new Date),await t.quiet(this.timing.settle),r&&t.checkAwake(),this.snapshot().isDirect){if(this.mr){this.Q("cancelled");return}await this.b(t,e)}else if(!await this.r(t,new Gn(e))){this.Q("cancelled");return}this.t({phase:"checking"});const s=await this.Ac(t);if(!s)this.Q("silent");else if(!r)this.Q("answers");else{const{bytes:n,fields:a}=Rt(r,s);this.Q(n.length||a.length?"different":"same")}}async b(t,e){this.t({phase:"sending"});const i=await t.updateOverCan(e,{progress:r=>this.t({progress:r}),started:()=>this.ls=!0});this.K(`confirmed: ${i}`),this.t({isConfirmed:i}),await t.pause(this.timing.restart)}async r(t,e){this.t({phase:"storing"});const i=await this.Rc(t,e);return i&&await t.pause(this.timing.install),i}async Rc(t,e){try{const i=await _v(e,t,{committed:()=>{this.ls=!0,this.t({phase:"installing"})},isCancelled:()=>this.mr,progress:r=>this.t({progress:r}),timeout:this.timing.answer});return i&&this.K("the adapter has it"),i}catch(i){if(e.isCommitted&&i instanceof m&&i.id==="firmwareRefused")return this.K(`no confirmation: ${i}`),this.t({error:this.jo(new m("firmwareUnsure",`REV_4814 ${i.message}`))}),!0;throw i}}jo(t){return _t(t,(e,i)=>this.T.get(e,i))}t(t){this.e.next({...this.snapshot(),...t})}async Ac(t){const e=v()+this.timing.check;for(;;){const i=await t.read();if(i||v()>e)return i;await t.pause(this.timing.checkInterval)}}},bk=["answers","different","same"],Zl=({phase:t})=>t==="idle"?"form":t==="done"?"done":"progress",th=({phase:t})=>t==="reading"||t==="storing",eh=class extends ${constructor(){super(),this.canCancel=!1,this.canStart=!1,this.error="",this.file="",this.fileError="",this.hasAdapter=!1,this.hasProgress=!1,this.hasSignals=!1,this.isBroken=!1,this.isConfirmed=!1,this.isDirect=!1,this.isReady=!1,this.isSilent=!1,this.progress=0,this.status="",this.z=u(Ee),this.c=u(X),this.O=u(Qt),this.xe=u(zu),this.Rn=0,this.gr=null,this.Ut=u(sr);const e=this.xe.snapshot();this.view=Zl(e),this.canCancel=th(e),this.l(this.xe.state(),i=>this.d(i)),this.l(pt([this.c.status(),this.Ut.state()]),([{state:i}])=>{this.Rn+=ct(i)?0:1,this.hasAdapter=ct(i)&&(this.c.isBridge||this.Ut.isBlueAdapter()),this.isSilent=i==="noAnswer",this.isReady=this.hasAdapter&&!["reading","searching"].includes(i),this.Cn()})}onDestroy(){this.isBroken||this.xe.close(),super.onDestroy()}again(){this.xe.close()}cancel(){this.xe.cancel()}async choose(){const e=await this.O.openFirmware();this.gr=null,this.file="",this.fileError="",this.Cn();try{const i=await wk(e);this.gr=i,this.file=i.known?this.text("firmware.known",{...i.known}):this.text("firmware.unknown")}catch(i){this.fileError=_t(i,this.s)}this.Cn()}async start(){const{Rn:e,gr:i,isSilent:r}=this;!i||!this.canStart||(i.known&&!r||await this.z.ask({action:this.text("firmware.start"),question:this.text(r?this.c.isBridge?"firmware.silentQuestionDirect":"firmware.silentQuestion":"firmware.unknownQuestion"),title:this.text("firmware.title")}))&&this.canStart&&this.Rn===e&&this.gr===i&&this.isSilent===r&&await this.xe.start(i,r)}d(e){const{error:i,isConfirmed:r,isDirect:s,phase:n,progress:a,result:o}=e,l=this.view,h=this.canCancel;this.view=Zl(e),this.canCancel=th(e),this.error=i??"",this.isBroken=co(o),this.isConfirmed=r,this.isDirect=s,this.hasProgress=n==="storing"||n==="sending",this.hasSignals=!s&&(n==="installing"||n==="checking"||bk.includes(o)),this.progress=a,this.status=o?this.text(`firmware.result.${o}`):n==="idle"||n==="done"?"":this.text(`firmware.phase.${n}`),!(this.view===l&&this.canCancel===h)&&(this.view==="done"?Qi(this[Y].host,".ended"):At(this[Y].host))}Cn(){this.canStart=!!this.gr&&this.isReady}};eh=I([O("app-firmware",{style:_`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 40rem;
            padding: 0.5rem;
        }

        h2 {
            font-size: 1.1em;
            margin: 0;
        }

        p,
        ul {
            margin: 0.5rem 0;
            overflow-wrap: anywhere;
        }

        .box {
            border: 2px solid var(--danger);
            margin-bottom: 0.75rem;
            padding: 0.5rem;
        }

        .notice {
            background-color: var(--warning-bg);
            padding: 0.25rem 0.5rem;
        }

        .problem {
            background-color: var(--danger-bg);
        }

        .file {
            font-weight: bold;
        }

        progress {
            width: 100%;
        }
    `,template:R`
        <page-title id="firmware.title"></page-title>
        <page-notices page="firmware"></page-notices>
        <div *if="view === 'form'">
            <div class="box">
                <h2>⚠ {{text('firmware.dangerTitle')}}</h2>
                <ul>
                    <li>{{text('firmware.dangerFile')}}</li>
                    <li>{{text('firmware.dangerFail')}}</li>
                    <li>{{text('firmware.dangerReady')}}</li>
                </ul>
            </div>
            <p>
                <button @click="choose()">{{text('firmware.choose')}}</button>
            </p>
            <div role="status">
                <p *if="file" class="file">{{file}}</p>
                <p *if="fileError" class="notice">⚠ {{fileError}}</p>
            </div>
            <p *if="!hasAdapter">
                <a href="/connect">{{text('firmware.needAdapter')}}</a>
            </p>
            <p *if="hasAdapter && !isReady" role="status">
                {{text('firmware.waiting')}}
            </p>
            <p *if="hasAdapter && isSilent" class="notice">
                ⚠ {{text('firmware.silent')}}
            </p>
            <p>
                <button class="danger" .disabled="!canStart" @click="start()">
                    {{text('firmware.start')}}
                </button>
            </p>
        </div>
        <div *if="view === 'progress'">
            <p role="status">{{status}}</p>
            <progress *if="hasProgress" max="1" value="{{progress}}"></progress>
            <progress *if="!hasProgress"></progress>
            <p *if="hasSignals">{{text('firmware.signals')}}</p>
            <p *if="canCancel">
                <button @click="cancel()">{{text('action.cancel')}}</button>
            </p>
        </div>
        <div *if="view === 'done'">
            <div role="alert" class="ended {{isBroken ? 'box problem' : ''}}">
                <p><b>{{status}}</b></p>
                <p *if="error">{{error}}</p>
                <p *if="isConfirmed">{{text('firmware.confirmed')}}</p>
                <p *if="isBroken">
                    {{text(isDirect ? 'firmware.retryDirect' :
                    'firmware.retry')}}
                </p>
            </div>
            <p *if="hasSignals">{{text('firmware.signals')}}</p>
            <button @click="again()">
                {{text(isBroken ? 'action.tryAgain' : 'firmware.again')}}
            </button>
        </div>
        <p *if="view !== 'progress'">
            <a class="button" href="/controller">{{text('changes.back')}}</a>
        </p>
        <docs-link page="guides/firmware-upload"></docs-link>
    `})],eh);var ih=class{constructor(){const e=u(We).supported?"/connect":"/controller";setTimeout(()=>history.replaceState({},"",e))}};ih=I([O("app-redirect",{template:""})],ih);var rh="revvia-busy",uo=class{constructor(t=globalThis.navigator?.locks){this.Et=0,this.zo=[],this.Ot=t}begin(){let t=()=>{};const e=new Promise(r=>t=r);let i=!1;return this.Et+=1,this.Ot?.request(rh,{mode:"shared"},()=>e).catch(()=>{}),()=>{i||(i=!0,t(),this.Et-=1,this.Et||this.zo.splice(0).forEach(r=>r()))}}async whenIdle(t){let e=!1;const i=()=>{this.Et||(e=!0,t())};for(;!e;){if(await this.Cc(),!this.Ot){i();continue}try{await this.Ot.request(rh,i)}catch(r){if(e)throw r;this.Ot=void 0}}}Cc(){return this.Et?new Promise(t=>this.zo.push(t)):Promise.resolve()}},yn={changesGear:!1,isStanding:!1,live:null,mayTurn:!1,percent:0,phase:"idle",reason:null,wasInControl:!1},yk=20,kk=4,po=({phase:t})=>t!=="idle"&&t!=="done",Ku=class{constructor(t=u(X)){this.c=t,this.Si=u(uo),this.On=()=>{},this.lt=null,this.wr=!1,this.xi=()=>{},this.k=u(le),this.e=new j(yn),this.Ei=void 0,this.W=u(Ke),this.Oc=()=>this.release(),this.Ic=()=>{document.visibilityState!=="visible"&&this.stop({id:"hidden"})},this.In=()=>this.stop({id:"left"})}changeLimits(t){const e=!!this.lt?.changeLimits(t);return e&&this.k.note(`REMOTE now up to ${t.throttle} %`),e}close(){this.snapshot().phase==="done"&&this.e.next(yn)}press(t){const e=!!this.lt?.press(t,performance.now());return this.Nn(),e}release(){this.lt?.release(performance.now()),this.Nn()}snapshot(){return this.e.getValue()}async start(t){if(po(this.snapshot()))return;const e=this.Si.begin();this.Ei=void 0,this.e.next({...yn,phase:"reading"}),this.k.note(`REMOTE up to ${t.throttle} %`),this.W.request("remote"),this.zt(!0);try{await this.c.whileRemote(i=>this.C(i,t))}catch(i){this.k.note(`FAILED ${i instanceof Error?i.message:i}`);const{reason:r,wasInControl:s}=this.snapshot();this.t({mayTurn:s,phase:"done",reason:r??{id:"lost"}})}finally{const{mayTurn:i,reason:r}=this.snapshot();this.k.note(`REMOTE ended: ${JSON.stringify(r)}${i?", the wheel may turn":""}`),this.On(),this.zt(!1),this.W.release("remote"),e()}}state(){return this.e.asObservable()}stop(t=null){this.lt?(this.lt.stop(t,performance.now()),this.Nn()):this.Ei===void 0&&(this.Ei=t)}zt(t){const e=t?"addEventListener":"removeEventListener";document[e]("visibilitychange",this.Ic),document[e]("freeze",this.In),window[e]("beforeunload",this.In),window[e]("pagehide",this.In),window[e]("blur",this.Oc)}async _(t){let e=null;for(let i=0;i<kk;i+=1){const r=await t.read();if(this.Ei!==void 0)return null;if(r&&e&&z(r,e))return r;e=r}return this.Ei={id:"unread"},null}async C(t,e){const i=await this._(t);if(!i){this.t({phase:"done",reason:this.Ei??null});return}const r=new Gw(i,e,performance.now());this.lt=r,this.wr=!1;const s=t.answers.subscribe(o=>{r.answer(o,performance.now()),this.d(r),this.xi()}),n=setInterval(()=>this.xi(),yk);let a=()=>{};this.On=()=>{clearInterval(n),s.unsubscribe(),this.lt=null,this.xi=()=>{},this.On=()=>{},a()},await new Promise((o,l)=>{a=o,this.xi=()=>{try{this.b(t,r,l)}catch(h){l(h)}r.phase==="done"&&o()},this.xi()})}b(t,e,i){if(this.wr)return;const{phase:r}=e,s=e.tick(performance.now(),Date.now());(e.phase!==r||e.phase==="done")&&this.d(e),s&&(this.wr=!0,t.send(s).then(()=>{this.wr=!1,e.sent(performance.now())},n=>{n instanceof Bd?(this.wr=!1,this.k.note(n.message),e.stop({id:"answer"},performance.now()),this.d(e)):i(n)}))}d(t){const{changesGear:e,isStanding:i,live:r,mayTurn:s,percent:n,phase:a,reason:o}=t;this.t({changesGear:e,isStanding:i,live:r,mayTurn:s,percent:n,phase:a,reason:o,wasInControl:this.snapshot().wasInControl||["ready","running","taking"].includes(a)})}Nn(){this.lt&&(this.d(this.lt),this.xi())}t(t){this.e.next({...this.snapshot(),...t})}},sh="–",nh=(t,e)=>_s(pi.find(i=>i.id===t),di.CELSIUS)(e),Tk=(t,e)=>{if(!t)return e("remote.ended");const{faults:i=[],id:r,values:s={}}=t;return e(`remote.reason.${r}`,{faults:i.map(n=>Ns(n,e)).join(", ")||e("status.7"),...s})},ah=(t,e)=>{const{live:i,mayTurn:r,percent:s,phase:n,reason:a,wasInControl:o}=t,l=n==="done",h=n==="ready"||n==="running";return{canChangeLevel:n==="ready",canPress:h,changesGear:l&&o&&t.changesGear,hasButtons:h||n==="taking",hasOldFault:l&&o&&a?.id!=="fault"&&Fi(i?.faults??0).includes(7),mayTurn:r,status:l?Tk(a,e):n==="idle"?"":e(`remote.phase.${n}`),values:[{id:"throttle",label:e("remote.throttle"),value:kt(Pt(s,0),"%")},{id:"rpm",label:e("metric.rpm"),value:i?nh("rpm",i.rpm):sh},{id:"current",label:e("metric.current"),value:i?nh("current",i.second):sh}],view:n==="idle"?"form":l?"done":"control"}},Sk="10",xk=1e3,oh=t=>Ra.find(e=>`${e.throttle}`===t),lh=class extends ${constructor(){super(),this.connected=!1,this.directions=[{id:"reverse",label:this.text("remote.reverse")},{id:"forward",label:this.text("remote.forward")}],this.held="",this.hint="",this.isReady=!1,this.level=Sk,this.levels=Ra.map(({throttle:e})=>({id:`${e}`,label:this.text("remote.percent",{percent:e})})),this.Ko=e=>{e.key==="Escape"&&this.stop()},this.ft=u(Ku),this.shown=ah(this.ft.snapshot(),this.s),this.l(this.ft.state(),e=>{const{view:i}=this.shown;this.shown=ah(e,this.s),e.phase!=="running"&&(this.held=""),e.isStanding&&(this.hint=""),i!==this.shown.view&&this.shown.view==="done"?(this.isReady=!1,Qi(this[Y].host,".ended")):i!==this.shown.view&&At(this[Y].host)}),this.l(u(X).status(),({state:e})=>{this.connected=ct(e)}),document.addEventListener("keydown",this.Ko)}onDestroy(){document.removeEventListener("keydown",this.Ko),clearTimeout(this._n),po(this.ft.snapshot())?this.ft.stop({id:"left"}):this.ft.close(),super.onDestroy()}again(){this.ft.close()}blur(e){this.held===e&&this.release()}ignore(){}pressKey(e,i){i.key!==" "&&i.key!=="Enter"||(i.preventDefault(),i.repeat||this.Yo(e),clearTimeout(this._n),i.repeat&&this.held&&(this._n=setTimeout(()=>this.release(),xk)))}move(e){this.held&&!(e.buttons&1)&&this.release()}point(e,i){i.button===0&&(i.currentTarget.setPointerCapture(i.pointerId),this.Yo(e))}release(){clearTimeout(this._n),this.held="",this.ft.release()}setLevel(e){const i=oh(e);i&&(this.shown.view==="form"||this.ft.changeLimits(i))&&(this.level=e)}setReady(e){this.isReady=e}start(){const e=oh(this.level);this.isReady&&e&&(this.hint="",this.ft.start(e))}stop(){this.ft.stop()}Yo(e){const i=this.ft.press(e),{phase:r}=this.ft.snapshot();(i||r!=="running")&&(this.held=i?e:""),this.hint=!i&&r==="ready"?this.text("remote.stillTurning"):""}};lh=I([O("app-remote",{style:_`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 40rem;
            padding: 0.5rem;
        }

        h2 {
            font-size: 1.1em;
            margin: 0;
        }

        p,
        ul {
            margin: 0.5rem 0;
            overflow-wrap: anywhere;
        }

        .box {
            border: 2px solid var(--danger);
            margin-bottom: 0.75rem;
            padding: 0.5rem;
        }

        .problem {
            background-color: var(--danger-bg);
        }

        .check {
            align-items: center;
            display: flex;
            gap: 0.5rem;
            margin: 0.5rem 0;
            min-height: 44px;
        }

        .check input {
            flex: none;
            height: 1.4rem;
            width: 1.4rem;
        }

        .values {
            display: grid;
            gap: 0.25rem;
            grid-template-columns: repeat(3, 1fr);
            margin: 0 0 0.5rem;
            text-align: center;
        }

        dt {
            color: var(--muted);
            font-size: 0.9em;
        }

        dd {
            font-size: 1.4em;
            font-variant-numeric: tabular-nums;
            font-weight: bold;
            margin: 0;
        }

        .hint {
            min-height: 2.8em;
        }

        .stop {
            font-size: 1.4em;
            font-weight: bold;
            min-height: 72px;
            width: 100%;
        }

        .level {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem 0.75rem;
            margin-bottom: 0.75rem;
        }

        .directions {
            display: grid;
            gap: 0.75rem;
            grid-template-columns: 1fr 1fr;
            margin-top: 0.75rem;
        }

        /* The finger stays on it, so nothing else may happen: no scrolling, no menu
           and no selected text. */
        .hold {
            font-size: 1.2em;
            min-height: 120px;
            padding: 0.25rem;
            touch-action: none;
            user-select: none;
            -webkit-touch-callout: none;
            -webkit-user-select: none;
        }

        .held {
            background-color: var(--active-background-color);
            border-color: var(--link-color);
            box-shadow: inset 0 0 0 4px var(--link-color);
        }

        /* A phone on its side. Everything stays in view. */
        @media (max-height: 500px) {
            .hint {
                min-height: 0;
            }

            /* The buttons for the throttle are next to STOP, and say "%". */
            .top {
                align-items: center;
                display: flex;
                gap: 0.75rem;
            }

            .level {
                flex: none;
                margin: 0;
            }

            .level-label {
                display: none;
            }

            .stop {
                flex: 1;
                min-height: 52px;
                width: auto;
            }

            .hold {
                min-height: 72px;
            }
        }
    `,template:R`
        <page-title id="remote.title"></page-title>
        <page-notices page="remote"></page-notices>
        <div *if="shown.view === 'form'">
            <div class="box">
                <h2>⚠ {{text('remote.dangerTitle')}}</h2>
                <ul>
                    <li>{{text('remote.dangerWheel')}}</li>
                    <li>{{text('remote.dangerSwitch')}}</li>
                    <li>{{text('remote.dangerIgnored')}}</li>
                </ul>
                <label class="check"
                    ><input
                        type="checkbox"
                        .checked="isReady"
                        @change="setReady($event.target.checked)"
                    />{{text('remote.confirm')}}</label
                >
            </div>
            <h2>{{text('remote.level')}}</h2>
            <choice-buttons
                label="{{text('remote.level')}}"
                .choices="levels"
                .selected="level"
                @choose="setLevel($event.detail)"
            ></choice-buttons>
            <p *if="!connected">{{text('remote.offline')}}</p>
            <p>
                <button
                    class="danger"
                    .disabled="!connected || !isReady"
                    @click="start()"
                >
                    {{text('remote.start')}}
                </button>
            </p>
        </div>
        <div *if="shown.view === 'control'">
            <p class="hint" role="status">{{hint || shown.status}}</p>
            <dl class="values">
                <div *for="value of shown.values track value.id">
                    <dt>{{value.label}}</dt>
                    <dd>{{value.value}}</dd>
                </div>
            </dl>
            <div class="top">
                <div class="level">
                    <span class="level-label" aria-hidden="true"
                        >{{text('remote.level')}}</span
                    >
                    <choice-buttons
                        label="{{text('remote.level')}}"
                        .choices="levels"
                        .disabled="!shown.canChangeLevel"
                        .selected="level"
                        @choose="setLevel($event.detail)"
                    ></choice-buttons>
                </div>
                <button
                    class="danger stop"
                    @pointerdown="stop()"
                    @click="stop()"
                >
                    {{text('remote.stop')}}
                </button>
            </div>
            <div *if="shown.hasButtons" class="directions">
                <button
                    *for="button of directions track button.id"
                    class="hold {{held === button.id ? 'held' : ''}}"
                    .disabled="!shown.canPress"
                    @pointerdown="point(button.id, $event)"
                    @pointerup="release()"
                    @pointercancel="release()"
                    @lostpointercapture="release()"
                    @pointermove="move($event)"
                    @mouseup="release()"
                    @keydown="pressKey(button.id, $event)"
                    @keyup="release()"
                    @blur="blur(button.id)"
                    @contextmenu.prevent="ignore()"
                >
                    {{button.label}}
                </button>
            </div>
        </div>
        <div *if="shown.view === 'done'">
            <div role="alert">
                <p *if="shown.mayTurn" class="box problem">
                    <b>⚠ {{text('remote.mayTurn')}}</b>
                </p>
                <p class="ended">{{shown.status}}</p>
            </div>
            <p *if="shown.hasOldFault">{{text('remote.oldFault')}}</p>
            <p *if="shown.changesGear">{{text('remote.gear')}}</p>
            <button @click="again()">{{text('remote.again')}}</button>
        </div>
        <p *if="shown.view !== 'control'">
            <a class="button" href="/controller">{{text('changes.back')}}</a>
        </p>
    `})],lh);var Zn=["speedometer","rides"],hh=Zn[0],ch=class extends ${constructor(){super(),this.from=0,this.other=0,this.ride=0,this.rides=[],this.tab=hh,this.tabs=Zn,this.l(u(he).controlsWanted,()=>this.select(Zn[0]))}back(){this.from=this.ride,this.ride=0,this.Mn()}compare(e){e&&(this.rides=[this.ride,e]),this.other=e,this.Mn()}select(e){hh=e,this.from=0,this.other=0,this.ride=0,this.tab=e,this.Mn()}show(e){this.select("rides"),this.ride=e}Mn(){this[Y]?.host.parentElement?.scrollTo(0,0)}};ch=I([O("app-ride",{style:_`
        :host {
            display: block;
        }

        .body {
            overflow-wrap: anywhere;
            padding: 0.5rem;
        }
    `,template:R`
        <h1 class="visually-hidden">{{text('ride.page')}}</h1>
        <page-notices page="ride"></page-notices>
        <tab-bar
            label="ride.page"
            .tabs="tabs"
            .selected="tab"
            @choose="select($event.detail)"
        ></tab-bar>
        <div
            id="tab-panel"
            class="body"
            role="tabpanel"
            aria-labelledby="tab-{{tab}}"
        >
            <ride-speedometer
                *if="tab === 'speedometer'"
                @show="show($event.detail)"
            ></ride-speedometer>
            <ride-list
                *if="tab === 'rides' && !ride"
                .from="from"
                @show="show($event.detail)"
            ></ride-list>
            <ride-view
                *if="tab === 'rides' && ride && !other"
                .ride="ride"
                @back="back()"
                @compare="compare($event.detail)"
            ></ride-view>
            <ride-compare
                *if="tab === 'rides' && ride && other"
                .rides="rides"
                @back="compare(0)"
            ></ride-compare>
        </div>
    `})],ch);var Ek=new Map([["about","about.title"],["adapter","install.title"],["capture","capture.title"],["changes","changes.title"],["connect","connect.title"],["controller","controller.title"],["firmware","firmware.title"],["remote","remote.title"],["ride","ride.page"],["saved","saved.title"],["settings","settings.title"],["throttle","throttle.title"],["unlock","unlock.title"],["write","write.title"]]),Ak=t=>Ek.get(t.split("/")[1]??"")??null,dh=class extends ${constructor(){super(),this.accepted=!1,this.router=null,this.Pn=!1,this.Xo=e=>this.Nc(e.detail),this.l(u(Lc).accepted(),e=>{this.accepted=e,e||(this.Pn=!0,document.title=this.text("welcome.title"))}),document.body.addEventListener("routeChange",this.Xo)}onDestroy(){super.onDestroy(),document.body.removeEventListener("routeChange",this.Xo)}Nc(e){this.router?.scrollTo(0,0);const i=Ak(e);i&&(document.title=this.text("app.pageTitle",{page:this.text(i)}),this.Pn&&setTimeout(()=>At(this.router)),this.Pn=!0)}};dh=I([O("app-root",{style:_`
        :host {
            display: flex;
            flex-direction: column;
            height: 100%;
        }

        /* The button for the menu is as high as this. */
        header {
            align-items: stretch;
            background-color: var(--surface);
            border-bottom: 2px solid var(--link-color);
            display: flex;
            flex: none;
            min-height: var(--header-height);
        }

        .logo {
            align-self: center;
            border-radius: 50%;
            height: 32px;
            margin-inline-start: 0.5rem;
            width: 32px;
        }

        .title {
            align-self: center;
            container-type: inline-size;
            flex: 1;
            /* Large text still fits next to most states on a phone. */
            font-size: min(1.4em, 10vw);
            min-width: 0;
            padding: 0 0.4em;
        }

        .name {
            display: block;
            font-family: var(--mono);
            font-weight: bold;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        /* No title is better than "R...". The state is more important. */
        @container (max-width: 3.2em) {
            .name {
                visibility: hidden;
            }
        }

        .content {
            display: flex;
            flex: 1;
            min-height: 0;
        }

        .menu {
            background-color: var(--menu-bg-color);
            border-inline-end: var(--menu-border);
            box-sizing: border-box;
            flex: none;
            overflow: auto;
            width: var(--menu-width);
        }

        /* Everything below the header scrolls in here. */
        .page {
            flex: 1;
            min-width: 0;
            /* The speedometer uses the height that is left. */
            container-type: size;
            overflow: auto;
            position: relative;
        }

        .bars {
            flex: none;
        }

        /* On a phone on its side, bars below each other would leave no page. */
        @media (max-height: 500px) {
            .bars {
                background-color: var(--info-bg);
                display: flex;
                max-height: 40vh;
                overflow-y: auto;
            }

            .bar:has(a, button) {
                flex: 1 1 0;
                min-width: 0;
            }
        }

        @media (max-width: 600px) {
            .extended,
            .logo,
            .menu {
                display: none;
            }
        }
    `,template:R`
        <header>
            <flyout-menu *if="accepted"></flyout-menu>
            <img class="logo" src="/pwa-64x64.png" alt="" />
            <span class="title"
                ><span class="name"
                    >{{text('app.title')}}<span class="extended"
                        >{{text('app.subtitle')}}</span
                    ></span
                ></span
            >
            <connection-state *if="accepted"></connection-state>
        </header>
        <div class="content">
            <nav
                *if="accepted"
                class="menu"
                aria-label="{{text('menu.title')}}"
            >
                <menu-items></menu-items>
            </nav>
            <app-welcome *if="!accepted" class="page"></app-welcome>
            <app-router *if="accepted" #ref="router" class="page">
                <div path="/about" component="app-about"></div>
                <div path="/adapter" component="app-adapter"></div>
                <div path="/capture" component="app-capture"></div>
                <div path="/changes" component="app-changes"></div>
                <div path="/connect" component="app-connect"></div>
                <div path="/controller" component="app-controller"></div>
                <div path="/firmware" component="app-firmware"></div>
                <div path="/remote" component="app-remote"></div>
                <div path="/ride" component="app-ride"></div>
                <div path="/saved" component="app-saved"></div>
                <div path="/settings" component="app-settings"></div>
                <div path="/throttle" component="app-throttle"></div>
                <div path="/unlock" component="app-unlock"></div>
                <div path="/write" component="app-write"></div>
                <div path="**" component="app-redirect"></div>
            </app-router>
        </div>
        <div *if="accepted" class="bars">
            <changes-bar class="bar"></changes-bar>
            <ride-bar class="bar"></ride-bar>
            <recording-bar class="bar"></recording-bar>
        </div>
    `})],dh);var kn=8,fo=(t,e,i=r=>or(r,e))=>t?t.length>2?Ye(t.length,e):t.length?t.map(i).join(", "):e("write.withoutField"):e("write.everything"),Yu=({before:t,fields:e,sent:i},r,s)=>fo(e,s,t?n=>{const{from:a,label:o,to:l}=eo({current:i,entries:{},original:t},n,r,s);return s("write.valueNow",{field:o,value:`${ae(a)} ${os()} ${ae(l)}`})}:void 0),Xu=({base:t,now:e},i)=>!!t&&L(t,A[i])===L(e,A[i]),Qu=(t,{bytes:e,fields:i},r,s)=>{const{now:n,wanted:a}=t,o=e.filter(l=>l!==101);return[...i.slice(0,kn).map(l=>{const h=c=>Nt(c,l,r,s);return s(Xu(t,l)?"write.stillOld":"write.isOther",{field:or(l,s),now:h(n),wanted:h(a)})}),...i.length>kn?[s("write.alsoOther",{fields:xe(i.slice(kn),s)})]:[],...e.includes(101)?[s("write.canOther",{now:ee(n,s),wanted:ee(a,s)})]:[],...o.length?[s("write.otherBytes",{bytes:o.join(", ")})]:[]]},Tn=({now:t},{bytes:e,fields:i},r,s)=>[...i.map(n=>s("write.valueNow",{field:or(n,s),value:Nt(t,n,r,s)})),...e.includes(101)?[s("write.valueNow",{field:s("write.canSettings"),value:ee(t,s)})]:[],...e.some(n=>n!==101)?[s("write.unknownData")]:[]].join(", "),Rk=t=>{const{bytes:e,fields:i}=Ft(t);return i.some(r=>r!=="model")||e.includes(101)||e.length>0&&!!t.base&&ir(t.wanted,[t.base])},Ck=({backups:t=[],contact:e,failure:i,isAsked:r=!1,isConnected:s,isOutdated:n=!1,isStored:a,needsProof:o=!0,record:l},h,c)=>{if(!l)return null;const{accepted:d,base:p,fault:f,faultStays:g,isRestarted:w,now:k}=l,{arrived:b,confirmed:T,isBack:M,left:y,pages:N}=l.write,S=l.write.fields,x=ce(l),V=Ft(l),P=Qu(l,V,h,c),C=Ps(l),H=qi(e,l),at=["kept","learned","memory","stored","unchecked","unproven"].includes(x)&&!gt(V),bt=Se(l.write.time),it=t.find(K=>K.controller===l.id&&K.time===l.write.time),F=it?Yu(it,h,c):fo(S,c),D=c(at&&!gt(d)?"write.written":"write.sent",{time:bt,what:F}),W=Se(l.readTime),G=N<7,ot=c("write.pages",{count:N,total:7}),U=c(H?"write.step.doNotDriveThat":"write.step.doNotDrive"),lt=C&&c("write.step.learning"),Ut=C&&c("write.step.learningPort",{ports:Ve(l.wanted).map(K=>{const Je=l.portsBefore[K],Ao=xe([K],c);return Je===void 0?Ao:c("write.valueNow",{field:Ao,value:ar(K,Je,c)})}).join(", ")}),Jt=gt(d)&&[c("write.accepted.details",{fields:Tn(l,d,h,c)})],hr=gt(y)&&[c("write.left.details",{fields:k?Tn(l,y,h,c):""})],Ti=S?.filter(K=>!V.fields.includes(K)).length,cr=Qn(l.wanted)||!p||Qn(p)||Ts(p,l.wanted).includes(101),de=Rk(l),Ls=!!p&&!M&&!z(p,l.wanted)&&(l.isUnread||!k||!z(p,k)),Ae=[D,...Jt||[],...hr||[],at&&!w&&G&&c("write.interrupted",{count:N,total:7}),at&&!w&&!G&&!T&&x!=="unproven"&&c("write.notConfirmed")],$s=no(l),Re=F0(l),Si=so(l),go=g||Si,wo=c(Si?"write.step.factory":!g&&Lu(l)?"write.step.limited":"write.step.stop"),vo=[!!S&&Ti<S.length&&c("write.count",{count:Ti,total:S.length}),G&&ot,...P,...hr||[]],Ds=f===null?c("write.noMemoryState"):f&&c(g?"write.failed.details":"write.fault9"),dr=!Re&&Mu(l),bo=b||V.fields.some(K=>!Xu(l,K)),yo=s&&!r&&at&&!w&&!G&&!C&&!Si&&x!=="unproven",ur=!w&&e.id===l.id&&(f===!0||!l.write.isReset),Zt=!s&&c("write.step.connect"),Fs=c(gt(d)||gt(y)?"write.stored.others":"write.stored.details"),Qe=[lt,c(C?"write.step.learningRestart":o?"write.step.restart":"write.step.restartNow")],ko=s&&!r&&se(null,l),{details:vp,level:Ce="warning",others:bp=[],steps:yp}={failed:()=>({details:[D,c("write.failed.details"),...Jt||[]],level:"problem",steps:[U,lt,c("write.step.repair")]}),kept:()=>({details:[...Ae,c("write.kept.details",{time:W})],level:"ok",steps:C?[lt,Ut]:[]}),learned:()=>({details:[...Ae,c("write.learned.details",{values:Tn(l,{bytes:[],fields:l.learned},h,c)})],steps:C?[lt,Ut]:[]}),memory:()=>({details:at?[...Ae,c("write.memory.details")]:[D,c("write.waits"),...vo,Ds],steps:[!at&&U,!at&&bo&&c("write.step.wrongOne"),...Qe,Zt,o&&c("write.step.checkMemory"),c("write.step.memoryStays")]}),mixed:()=>({details:[D,c("write.mixed.details")],level:"problem",steps:[U,ko&&c("write.step.restartButton"),...Qe,Zt,c("write.step.checkMemory")]}),old:()=>({details:[D,c(w?"write.old.kept":"write.old.details"),c($s&&!G?"write.old.waits":b?"write.old.lost":G?"write.old.interrupted":"write.old.refused"),Ds],others:[!w&&!$s&&c("write.step.tryAgain")],steps:w?[lt,Re?wo:c("write.step.oldAgain")]:[U,...Qe,Zt,o&&c("write.step.checkOld")]}),otherData:()=>({details:[...Ae,c("write.otherData.details"),...P,c("write.otherData.meaning")],others:[Ls&&c("write.step.restore"),c("write.step.report")],steps:[lt,c("write.step.keepOther"),Ut]}),partly:()=>({details:[D,...vo,Ds],level:"problem",others:[Ls&&!go&&c("write.step.restore"),(Re||de&&!dr)&&c("write.step.accept"),!p&&!go&&c("write.step.noBackup")],steps:[U,lt,Zt,bo&&c("write.step.wrongOne"),Re?wo:c(dr?"write.step.maybeLearned":de?"write.step.writeAgain":"write.step.keep"),g&&c("write.step.repair"),V.fields.includes("model")&&c("write.step.model")]}),stored:()=>({details:[...Ae,Fs,c("write.stored.unproven")],steps:C?[...Qe,Ut]:[c(o?"write.step.restartToUse":"write.step.restartNow"),Zt,o&&c("write.step.checkAgain"),cr&&c("write.step.canId")]}),unchecked:()=>({details:[...Ae,Fs,c("write.noMemoryState")],steps:[...Qe,Zt,o&&c("write.step.checkAgain")]}),unproven:()=>({details:[...Ae,Fs],level:ur||f===!0?"warning":"ok",steps:[ur&&c("write.step.restartNow")]}),unknown:()=>{const K=!S&&!G;return{details:[c("write.started",{time:bt,what:F}),c(K?"write.unknown.blind":"write.unknown.details"),ot,f===!0&&c("write.fault9")],level:"problem",others:[c(K?"write.step.blindHelp":"write.step.blind")],steps:K?[U,...Qe,Zt,o&&c("write.step.compareAfter")]:[U,lt,c("write.step.keepOn"),Zt,c("write.step.compare"),c("write.step.power")]}}}[x](),Us=K=>K.filter(Je=>Je!==!1),kp=Gt(l),To=!C||Ce==="problem",Tp={base:Ls&&To,wanted:To&&(x==="old"&&!$s||x==="unknown"||["otherData","partly"].includes(x)&&de)},Sp={failed:["compare","base"],kept:["close","compare","base"],learned:["compare"],memory:["restarted","compare","anyway","base"],mixed:["restart","restarted"],old:w?["wanted","compare"]:["restarted","compare","wanted"],otherData:["accept","compare","wanted","base"],partly:de&&!dr&&!Re?["wanted","base","accept","compare"]:["accept","wanted","base","compare"],stored:["restarted","compare","anyway","base"],unchecked:["restarted","compare","anyway","base"],unproven:["close","compare","base"],unknown:["compare","restarted","wanted","base"]},ue=n||r,pr=x==="stored"||x==="kept",fr=pr||x==="unproven",So=fr&&!ue&&!i&&!C,xp=So&&(pr||!(ur||f)),Ep={accept:Du(l),anyway:yo,compare:s&&!r&&!xp,restart:ko,restarted:s&&!r,...Tp},xo={kept:C?void 0:"close",mixed:"restart",old:w?Re?"report":"wanted":void 0,partly:Re?"report":dr?void 0:de?"wanted":"accept",unproven:"close",unknown:!S&&N===7?void 0:"compare"},mr=H?["isSame"]:[...s||x==="kept"||x==="unproven"?[]:["connect"],...xo[x]==="report"?["report"]:[],...Sp[x].filter(K=>Ep[K]??!0)];for(const K of["report","close"]){const Je=K==="close"?x==="mixed"&&!H:So;!mr.includes(K)&&!Je&&mr.push(K)}const Bs=!s&&(ue||!["kept","unproven"].includes(x))?"connect":ue&&x!=="partly"?"compare":xo[x]??null,Ap=!r&&Bs&&mr.includes(Bs)&&!H?Bs:null,Rp=Ce==="ok"&&!i&&!ue&&a&&!C&&!gt(y),Cp=x==="old"||x==="partly"&&g&&!!p&&z(p,k),Eo=Ce!=="problem"&&(ue||!!i),Op=Eo&&(fr||ue)?c("write.earlier",{time:W}):fr&&gt(y)?c("write.verdict.left"):pr&&gt(d)?c(`write.verdict.${x}Accepted`):c(pr&&M?`write.verdict.${x}Back`:Cp?b?"write.verdict.lost":"write.verdict.old":`write.verdict.${x}`);return{buttons:mr,details:Us([!a&&c("write.notStored"),i?.id==="interrupted"&&i.text,...vp,Si&&!w&&c("write.factory.sent"),Eo&&(fr||ue)&&c(n?"write.earlier.different":"write.earlier.details",{time:W})]),isDone:(x==="kept"||x==="unproven")&&!i&&!C&&!ur,isFactory:Si&&Ce!=="ok",level:Ce==="ok"&&!Rp?"warning":Ce,others:H||ue?[]:Us(bp),primary:Ap,steps:Us(r||H&&(kp||oe(l))?[oe(l)&&U,lt,c(r?"write.cannot.which":"write.step.connectThat")]:n&&Ce!=="problem"?[lt,Zt,c("write.step.compare")]:[...yp,yo&&c("write.step.anyway")]),title:Op,values:P}},Dr=(t,e,i,r)=>e.map(s=>r("write.valueNow",{field:r(`field.${s}`),value:Nt(t,s,i,r)})).join(", "),Fr=t=>({calibration:"",can:"",cannot:t,checks:[],count:"",factory:null,isLong:!1,key:"",origin:"",source:"",tabs:[],ticks:[],unknownStays:!1,withCalibration:!1,withCan:!1,work:null}),Ok=(t,e)=>{const i=new Set,r=a=>!!(a.risk||a.needsTick||a.edited),s=(a,o="")=>t.map(l=>({...l,id:`${l.id}${o}`,rows:l.rows.filter(a)})).filter(l=>l.rows.length),n=a=>{const o=a.risk.split(`

`),l=a.needsTick||!!a.edited,h=o.filter(c=>l||!i.has(c));return o.forEach(c=>i.add(c)),{...a,risk:[...h,...h.length<o.length?[e("write.riskAbove")]:[]].join(`

`)}};return[...s(r).map(a=>({...a,rows:a.rows.map(n)})),...s(a=>!r(a),"-others")]},uh=(t,e,i,r,s,n,a,o,l=()=>!1)=>{const h=P0(i),c=t?[]:ut(e),d=(t?Is({current:i,entries:{},original:t},a,o):h0(i,a,o)).map(f=>({...f,rows:f.rows.map(g=>{const w=h.includes(g.id)&&!A[g.id].readOnly;return{...g,edited:c.includes(g.id)?o("write.edited",{value:Nt(e.original,g.id,a,o)}):"",needsTick:w||(t?!!g.risk&&!l(t,i,g.id):Ha(i,g.id).length>0),unusual:w}})})),p=d.flatMap(f=>f.rows);if(t&&p.length!==r)throw new Error("REV_4730 A setting is not on any tab");return{...Fr("noChanges"),cannot:null,checks:s,count:Ye(p.length,o),factory:ks(i)?{settings:i,values:Dr(i,yi(i)?["brand"]:["underVoltage"],a,o)}:null,key:JSON.stringify(n),tabs:t?d:Ok(d,o),ticks:[...p.filter(f=>f.needsTick).map(f=>`field:${f.id}`),...s.map(f=>`check:${f.id}`)],work:n}},Ik=(t,{blind:e,faults:i,isConfirmed:r,isWhich:s,source:n,withCalibration:a,withCan:o},l,h)=>{const{known:c,origin:d}=n,p=(F,D=!0,W={})=>D?[{id:F,text:h(`write.check.${F}`,W)}]:[],f=(F,D)=>{const W=Ve(F).flatMap(G=>{const ot=c?.portsBefore[G],U=L(D,A[G]),lt=Ut=>ar(G,Ut,h);return ot===void 0||Ve(D).includes(G)||U===ot?[]:[h("write.oldFunction",{new:lt(U),old:lt(ot),port:xe([G],h)})]});return p("oldFunction",W.length>0,{ports:W.join(" ")})},g=F=>{const{before:D}=F;if(!c)return[];const W=$u(c.wanted,D,F),G=c.base&&Rt(c.base,D),ot={bytes:W.bytes.filter(U=>!G||G.bytes.includes(U)),fields:W.fields.filter(U=>!G||G.fields.includes(U))};return p("sameInFile",ot.bytes.length+ot.fields.length>0,{values:Qu({...c,now:D},ot,l,h).join(" ")})};if(s)return Fr("which");const w=(F,D)=>({now:Nt(F,"model",l,h),other:Nt(D,"model",l,h)});if(e){const{before:F,cannot:D,now:W,otherModel:G,otherVersion:ot,settings:U,unknownDiffers:lt,unknownStays:Ut}=M0(t,n);if(!U)return Fr(D);const Jt=d!=="file"||t.view!=="file",hr=d==="backup"||d==="wanted",Ti=t.viewed,cr=uh(W,Ti,U,W?et(W,U).length:0,[...p(Jt?"unknownBackup":"unknown",!W),...p("sameController",d!=="backup"),...F?p("otherModel",G,w(F,U)):[],...p("otherVersion",ot),...p("unknownData",lt),...p("backup"),...p("canSetting",!W||W[101]!==U[101],{from:W?ee(W,h):h("controller.unknownValue"),to:ee(U,h)}),...p("canId",Qn(U)),...p("learning",St(U)),...F?f(F,U):[]],{kind:"blind",settings:U},l,h),de=W?0:ut(Ti).length;return{...cr,count:W?h("write.allKnown",{changes:cr.count,time:Se(c.readTime)}):h(de?"write.allUnknownEdited":"write.allUnknown",{changes:Ye(de,h)}),isLong:Jt&&!W,origin:hr?"":h(Jt?"write.blindOrigin.backup":"write.blindOrigin.file"),source:W?"":Dr(U,["model",...jr(U)?fe:[]],l,h),unknownStays:Ut}}const{calibration:k,canDiffers:b,cannot:T,left:M,otherModel:y,otherVersion:N,plan:S,unknownModel:x,unknownStays:V,...P}=_0(t,n,{faults:i,withCalibration:a,withCan:o}),C={calibration:k.length?h(d==="backup"?"write.calibrationBack":"write.calibration",{fields:xe(k,h)}):"",can:b?h("write.can",{can:ee(t.viewed.current,h)}):"",origin:t.view==="file"&&(S||k.length||b)?h(`write.origin.${d}`):"",unknownStays:V,...P};if(!S)return{...Fr(T),...C};const H=er(S.before,S),at=!!c?.fault&&!c.isRestarted&&!c.faultStays,bt=i.filter(F=>F!==9||!at),it=M.fields.some(F=>fe.includes(F));return{...uh(S.before,t.viewed,H,S.fields.length,[...p("fault",bt.length>0,{faults:bt.map(F=>Ns(F,h)).join(", ")}),...p("otherModelStays",y,w(S.before,S.desired)),...p("unknownModel",x),...p("otherVersion",N&&!it),...p("otherVersionStays",it,{now:Dr(S.before,fe,l,h),other:Dr(S.desired,fe,l,h)}),...p("unknownData",S.bytes.some(F=>F!==101)),...p("canSetting",S.bytes.includes(101),{from:ee(S.before,h),to:ee(H,h)}),...p("learning",St(H)),...f(S.before,H),...g(S)],{kind:"plan",left:M,plan:S},l,h,r),...C}},Ju=(t,e,i)=>{const r=(a,o=be)=>i("write.backupLabel",{time:`${Pi(a.time)} ${o(a.time)}`,what:Yu(a,e,i)}),s=t.filter(a=>a.before),n=s.map(a=>r(a));return s.map((a,o)=>({id:a.id,label:n.filter(l=>l===n[o]).length>1?r(a,xt):n[o]}))},Nk=({isUnread:t,now:e,readTime:i,write:r},s,n,a)=>{const o={since:Se(t?r.time:i),time:Se(r.time),what:fo(r.fields,a)},l=a(s?"write.whichSilent":"write.which",o);return n&&e&&!t&&!z(e,n)?`${a("write.whichDifferent",o)} ${l}`:l},_k=({controller:t,last:e})=>t??e,Mk=(t,e,i,r,s)=>{const n=_k(t),{file:a}=t;return[...n?[{id:"controller",label:s("saved.controller",{time:Se(n.source.time.getTime())}),settings:n.original}]:[],...a?[{id:"file",label:s("saved.file",{name:a.source.file??""}),settings:a.original}]:[],...e.map(o=>({id:`saved-${o.id}`,label:o.name,settings:o.settings})),...Ju(i,r,s).map(({id:o,label:l})=>({id:`backup-${o}`,label:s("saved.backup",{name:l}),settings:i.find(h=>h.id===o).before}))]},ss=(t,e)=>{const{bytes:i,fields:r}=Rt(t,e);return i.length+r.length},Pk=(t,e,i,r)=>{const{bytes:s}=Rt(t,e),n=(o,l)=>l===101?ee(o,r):`${o[l]}`,a={id:"unknown",label:r("saved.unknownData"),rows:s.map(o=>({from:n(t,o),id:`byte-${o}`,label:r("saved.byte",{number:o}),to:n(e,o)}))};return{count:ss(t,e),ignored:jd.filter(o=>t[o]!==e[o]),tabs:[...Is({current:e,entries:{},original:t},i,r),...s.length?[a]:[]]}},Zu=({controller:t,current:e})=>e?t:null,Lk=(t,{settings:e},i)=>{const r=Zu(t);if(!r)return"";const s=ss(r.original,e);return s?i("saved.different",{count:s}):i("saved.sameAsController")},$k=(t,e,i)=>{const r=Zu(t);if(!r||!e.length)return"";const s=e.filter(n=>!ss(r.original,n.settings));return s.length?i("saved.same",{name:s.map(n=>n.name).join(", ")}):i("saved.differentFrom",{count:ss(r.original,e[0].settings),name:e[0].name})},Dk="savedSettings";var Fk=t=>!!t&&[t.id,t.time].every(Number.isFinite)&&[t.name,t.note].every(e=>typeof e=="string")&&Tt(t.settings),tp=class{constructor(){this.Nt=new j(this.it().items),window.addEventListener("storage",({key:t})=>{(t==="savedSettings"||t===null)&&this.$()})}get isUnreadable(){return this.it().text!==null}add(t,e,i){return this.R(null,t,(r,s)=>[{id:$r(),...r(e),settings:[...i],time:Date.now()},...s])}list(){return this.Nt.asObservable()}remove(t){return this.r(e=>e.filter(i=>i.id!==t))}rename(t,e,i){return this.R(t,e,(r,s)=>s.map(n=>n.id===t?{...n,...r(i)}:n))}snapshot(){return this.Nt.getValue()}R(t,e,i){const r=e.trim().slice(0,60),{items:s}=this.it();if(!r)return"noName";if(this.isUnreadable)return"unreadable";if(s.some(a=>a.id!==t&&a.name===r))return"nameTaken";if(t!==null&&!s.some(a=>a.id===t))return this.$(),"gone";const n=a=>({name:r,note:a.trim().slice(0,500)});return this.r(a=>i(n,a))?null:"failed"}it(){return te(Dk,Fk)}$(){this.Nt.next(this.it().items)}r(t){const{items:e,others:i,text:r}=this.it(),s=r===null&&Le("savedSettings",Ii(t(e),i));return this.$(),s}},ph=class extends ${constructor(){super(),this.canSave=!1,this.changes="",this.choices=[],this.edited=0,this.editedName="",this.editedNote="",this.editError="",this.error="",this.first="",this.ignored="",this.listError="",this.listText="saved.none",this.name="",this.note="",this.result="",this.saved=[],this.second="",this.source="",this.tabs=[],this.O=u(Qt),this.Ai=u(tp),this.i=u(J),this.yt=u(Z).temperatureUnit(),this.rt=u(je),this.l(pt([this.i.state(),this.Ai.list(),u(Xe).state()]),([e,i,{backups:r}])=>{this.canSave=!!e.viewed,this.source=Ms(e,this.s),this.changes=this._c(),this.saved=i.map(s=>({controller:Lk(e,s,this.s),details:Se(s.time),id:s.id,name:s.name,note:s.note})),this.listText=this.Ai.isUnreadable?"saved.unreadable":i.length?"saved.help":"saved.none",this.choices=Mk(e,i,r,this.yt,this.s),this.Se()})}add(){const e=this.Ai.add(this.name,this.note,this.i.snapshot().viewed.current);this.error=e?this.text(`saved.${e}`):"",e||(this.rt.pop(this.text("saved.done",{name:this.name.trim()})),this.name="",this.note="")}chooseFirst(e){this.first=e,this.Se()}chooseSecond(e){this.second=e,this.Se()}compare(e){this.first=`saved-${e}`,this.choices.some(i=>i.id==="controller")?this.second="controller":this.second===this.first&&(this.second=""),this.Se(),Qi(this[Y]?.host,".compare")}edit(e){const i=this.saved.find(r=>r.id===e);this.edited=e,this.editedName=i.name,this.editedNote=i.note,this.editError="",setTimeout(()=>this.xt(".edited-name"))}endEdit(){const e=this.edited;this.edited=0,setTimeout(()=>this.xt(`#rename-${e}`))}open(e){const i=this.Ne(e);i&&(this.i.load(i.settings,{file:i.name,time:new Date(i.time)}),history.pushState({},"","/controller"))}async openFile(){await this.O.openSettings(),this.listError=this.i.snapshot().fileError??"",this.listError||At()}remove(e){this.listError=this.Ai.remove(e)?"":this.text("saved.failed"),this.xt(".list")}rename(){const e=this.Ai.rename(this.edited,this.editedName,this.editedNote),i=e?this.text(`saved.${e}`):"";this.editError=e==="gone"?"":i,this.listError=e==="gone"?i:"",(!e||e==="gone")&&this.endEdit()}save(e){const i=this.Ne(e);i&&this.O.saveNamed(i)}typeEditedName(e){this.editedName=e}typeEditedNote(e){this.editedNote=e}typeName(e){this.name=e}typeNote(e){this.note=e}_c(){const{viewed:e}=this.i.snapshot();if(!e)return"";const i=et(e.original,e.current).length,{unfinished:r,unusable:s}=Zd(e),n=[...r,...s];return[i&&this.text("saved.withChanges",{changes:Ye(i,this.s)}),n.length&&this.text("saved.without",{fields:xe(n,this.s)})].filter(Boolean).join(" ")}Se(){const e=l=>this.choices.find(h=>h.id===l),i=this.choices.find(l=>l.id.startsWith("saved-")),r=e(this.first)??(i?.id===this.second?void 0:i)??this.choices.find(l=>l.id!==this.second),s=e(this.second)??this.choices.find(l=>l!==r);if(this.first=r?.id??"",this.second=s?.id??"",!r||!s){this.first="",this.second="",this.result="",this.ignored="",this.tabs=[];return}const{count:n,ignored:a,tabs:o}=Pk(r.settings,s.settings,this.yt,this.s);this.tabs=o,this.ignored=a.length?this.text("saved.ignored",{bytes:a.join(", ")}):"",this.result=n?this.text("saved.count",{count:n}):this.text("saved.noDifference")}Ne(e){return this.Ai.snapshot().find(i=>i.id===e)}xt(e){this[Y]?.host.querySelector(e)?.focus()}};ph=I([O("app-saved",{style:_`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 45rem;
            padding: 0.5rem;
        }

        h2 {
            font-size: 1.1em;
            margin: 0;
        }

        h3 {
            font-size: 1em;
            margin: 0;
            overflow-wrap: anywhere;
        }

        section {
            border: var(--table-border);
            border-radius: var(--radius);
            margin-bottom: 0.75rem;
            padding: 0.5rem;
        }

        p {
            margin: 0.25rem 0 0.5rem;
            overflow-wrap: anywhere;
        }

        .row {
            border-top: var(--table-border);
            overflow-wrap: anywhere;
            padding: 0.5rem 0;
        }

        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem 0.5rem;
            margin-top: 0.25rem;
        }

        .field {
            display: block;
            margin-bottom: 0.5rem;
        }

        .input,
        select {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            display: block;
            font: inherit;
            min-height: 44px;
            padding: 0.25rem 0.5rem;
            width: 100%;
        }

        .error {
            background-color: var(--danger-bg);
            border-inline-start: 6px solid var(--danger);
            padding: 0.25rem 0.5rem;
        }

        /* Large text on a small phone scrolls instead of cutting words. */
        .table {
            overflow-x: auto;
        }

        table {
            border-collapse: collapse;
            font-variant-numeric: tabular-nums;
            width: 100%;
        }

        td,
        th {
            border-bottom: var(--table-border);
            padding-block: 0.25rem;
            padding-inline: 0 0.4rem;
            text-align: start;
            vertical-align: top;
        }

        tbody th {
            font-weight: normal;
        }

        .tab {
            background-color: var(--heading-bg);
            font-weight: bold;
            padding: 0.25rem 0.5rem;
        }

        td {
            font-weight: bold;
        }
    `,template:R`
        <page-title id="saved.title"></page-title>
        <section>
            <h2>{{text('saved.new')}}</h2>
            <p>{{source}}</p>
            <div *if="canSave">
                <p *if="changes">{{changes}}</p>
                <label class="field"
                    >{{text('saved.name')}}
                    <input
                        class="input new-name"
                        type="text"
                        maxlength="${60}"
                        autocomplete="off"
                        .value="name"
                        @input="typeName($event.target.value)"
                    />
                </label>
                <label class="field"
                    >{{text('saved.note')}}
                    <input
                        class="input"
                        type="text"
                        maxlength="${500}"
                        autocomplete="off"
                        .value="note"
                        @input="typeNote($event.target.value)"
                    />
                </label>
                <p *if="error" class="error" role="alert">{{error}}</p>
                <button class="primary" @click="add()">
                    {{text('saved.save')}}
                </button>
            </div>
        </section>
        <section>
            <h2 class="list" tabindex="-1">{{text('saved.list')}}</h2>
            <p>{{text(listText)}}</p>
            <p *if="listError" class="error" role="alert">{{listError}}</p>
            <div
                *for="item of saved track item.id"
                class="row"
                role="group"
                aria-label="{{item.name}}"
            >
                <div *if="item.id !== edited">
                    <h3>{{item.name}}</h3>
                    <div *if="item.note">{{item.note}}</div>
                    <div>{{item.details}}</div>
                    <div *if="item.controller">{{item.controller}}</div>
                    <div class="buttons">
                        <button
                            aria-label="{{text('write.openLabel', {name: item.name})}}"
                            @click="open(item.id)"
                        >
                            {{text('write.open')}}
                        </button>
                        <button
                            aria-label="{{text('saved.compareLabel', {name: item.name})}}"
                            @click="compare(item.id)"
                        >
                            {{text('saved.compare')}}
                        </button>
                        <button
                            aria-label="{{text('write.saveLabel', {name: item.name})}}"
                            @click="save(item.id)"
                        >
                            {{text('write.save')}}
                        </button>
                        <button
                            id="rename-{{item.id}}"
                            aria-label="{{text('saved.renameLabel', {name: item.name})}}"
                            @click="edit(item.id)"
                        >
                            {{text('saved.rename')}}
                        </button>
                        <confirm-button
                            label="saved.delete"
                            question="saved.deleteQuestion"
                            action="saved.delete"
                            .details="item.name"
                            @confirm="remove(item.id)"
                        ></confirm-button>
                    </div>
                </div>
                <div *if="item.id === edited">
                    <label class="field"
                        >{{text('saved.name')}}
                        <input
                            class="input edited-name"
                            type="text"
                            maxlength="${60}"
                            autocomplete="off"
                            .value="editedName"
                            @input="typeEditedName($event.target.value)"
                        />
                    </label>
                    <label class="field"
                        >{{text('saved.note')}}
                        <input
                            class="input"
                            type="text"
                            maxlength="${500}"
                            autocomplete="off"
                            .value="editedNote"
                            @input="typeEditedNote($event.target.value)"
                        />
                    </label>
                    <p *if="editError" class="error" role="alert">
                        {{editError}}
                    </p>
                    <div class="buttons">
                        <button class="primary" @click="rename()">
                            {{text('saved.save')}}
                        </button>
                        <button @click="endEdit()">
                            {{text('action.keep')}}
                        </button>
                    </div>
                </div>
            </div>
            <button @click="openFile()">{{text('file.open')}}</button>
        </section>
        <section>
            <h2 class="compare">{{text('saved.compare')}}</h2>
            <p *if="choices.length < 2">{{text('saved.compareHelp')}}</p>
            <div *if="choices.length > 1">
                <label class="field"
                    >{{text('ride.first')}}
                    <select @change="chooseFirst($event.target.value)">
                        <option
                            *for="choice of choices track choice.id"
                            value="{{choice.id}}"
                            .selected="choice.id === first"
                        >
                            {{choice.label}}
                        </option>
                    </select>
                </label>
                <label class="field"
                    >{{text('ride.second')}}
                    <select @change="chooseSecond($event.target.value)">
                        <option
                            *for="choice of choices track choice.id"
                            value="{{choice.id}}"
                            .selected="choice.id === second"
                        >
                            {{choice.label}}
                        </option>
                    </select>
                </label>
                <p role="status"><b>{{result}}</b></p>
                <p *if="ignored">{{ignored}}</p>
                <div *if="tabs.length" class="table">
                    <table>
                        <thead>
                            <tr>
                                <th>{{text('ride.value')}}</th>
                                <th>{{text('ride.first')}}</th>
                                <th>{{text('ride.second')}}</th>
                            </tr>
                        </thead>
                        <tbody *for="tab of tabs track tab.id">
                            <tr>
                                <th class="tab" colspan="3" scope="rowgroup">
                                    {{tab.label}}
                                </th>
                            </tr>
                            <tr *for="row of tab.rows track row.id">
                                <th scope="row">{{row.label}}</th>
                                <td><bdi>{{row.from}}</bdi></td>
                                <td><bdi>{{row.to}}</bdi></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
        <a class="button" href="/controller">{{text('changes.back')}}</a>
    `})],ph);var Sn="SYSTEM",fh=class extends ${constructor(){super(),this.afterWritings=[Vi.RESTART,Vi.ASK].map(e=>({id:e,label:this.text(`settings.afterWriting.${e}`)})),this.modes=[{id:Sn,label:this.text("settings.colors.system")},{id:zn.LIGHT,label:this.text("settings.colors.light")},{id:zn.DARK,label:this.text("settings.colors.dark")}],this.proofs=["on","off"].map(e=>({id:e,label:this.text(`option.${e}`)})),this.speedUnits=[{id:Hi.KMH,label:"km/h"},{id:Hi.MPH,label:"mph"}],this.units=[{id:di.CELSIUS,label:"°C"},{id:di.FAHRENHEIT,label:"°F"}],this.a=u(Z),this.afterWriting=this.a.afterWriting(),this.mode=this.a.lightDarkMode.getItem()??Sn,this.proof=this.a.needsProof()?"on":"off",this.speedUnit=this.a.speedUnit(),this.unit=this.a.temperatureUnit()}chooseAfterWriting(e){this.afterWriting=e,this.a.setAfterWriting(e)}chooseMode(e){const{lightDarkMode:i}=this.a,r=e===Sn?null:e;this.mode=e,su(r),r?i.setItem(r):i.reset()}chooseProof(e){this.proof=e,this.a.setNeedsProof(e==="on")}chooseSpeedUnit(e){this.speedUnit=e,this.a.setSpeedUnit(e)}chooseUnit(e){this.unit=e,this.a.setTemperatureUnit(e)}};fh=I([O("app-settings",{style:_`
        :host {
            display: block;
            padding: 0.5rem;
        }

        h2 {
            font-size: 1.1em;
            margin: 1rem 0 0.25rem;
        }

        p {
            margin: 0.25rem 0 0;
        }
    `,template:R`
        <page-title id="settings.title"></page-title>
        <language-choice></language-choice>
        <i18n-html id="language.helpHtml"></i18n-html>
        <h2>{{text('settings.colors')}}</h2>
        <choice-buttons
            label="{{text('settings.colors')}}"
            .choices="modes"
            .selected="mode"
            @choose="chooseMode($event.detail)"
        ></choice-buttons>
        <h2>{{text('settings.speed')}}</h2>
        <choice-buttons
            label="{{text('settings.speed')}}"
            .choices="speedUnits"
            .selected="speedUnit"
            @choose="chooseSpeedUnit($event.detail)"
        ></choice-buttons>
        <h2>{{text('settings.temperature')}}</h2>
        <choice-buttons
            label="{{text('settings.temperature')}}"
            .choices="units"
            .selected="unit"
            @choose="chooseUnit($event.detail)"
        ></choice-buttons>
        <p>{{text('settings.temperatureHelp')}}</p>
        <h2>{{text('settings.afterWriting')}}</h2>
        <choice-buttons
            label="{{text('settings.afterWriting')}}"
            .choices="afterWritings"
            .selected="afterWriting"
            @choose="chooseAfterWriting($event.detail)"
        ></choice-buttons>
        <more-help .help="text('settings.afterWritingHelp')"></more-help>
        <h2>{{text('settings.restartProof')}}</h2>
        <choice-buttons
            label="{{text('settings.restartProof')}}"
            .choices="proofs"
            .selected="proof"
            @choose="chooseProof($event.detail)"
        ></choice-buttons>
        <p>{{text('settings.restartProofHelp')}}</p>
    `})],fh);var xn=3,mh=t=>kt(Pt(t,2),"V"),gh=class extends ${constructor(){super(),this.advice=[],this.canUse=!1,this.columns=[{id:"closed",label:this.text("throttle.closed")},{id:"open",label:this.text("throttle.opened")}],this.conclusion="",this.problem="",this.rows=Array.from({length:xn},(e,i)=>i+1),this.source="",this.spread="",this.Ee=!1,this.me=null,this.i=u(J),this.Ln=[],this.hs={closed:new Array(xn).fill(""),open:new Array(xn).fill(""),supply:[""]},this.l(this.i.state(),e=>{this.me=e.viewed?.current??null,this.source=e.viewed?Ms(e,this.s):"",this.d()})}type(e,i,r){this.hs[e][i-1]=r,this.Ee=!0,this.d()}finish(){this.Ee=!1,this.d()}use(){if(this.canUse){for(const{field:e,suggested:i,verdict:r}of this.Ln)r!=="fits"&&this.i.setText(e,i.toFixed(2));history.pushState({},"",iu(this.i.snapshot()))}}_(){try{const[e,i,r]=[this.hs.closed,this.hs.open,this.hs.supply].map(Cw);return{closed:e,open:i,supply:r[0]??null}}catch{return null}}d(){const e=this._(),i=e?Ow(e):"number";this.Ln=e&&!i?Nw(e,this.me):[],this.advice=this.Ln.map(({field:n,now:a,suggested:o,verdict:l})=>({id:n,isGood:!l||l==="fits",label:this.text(`field.${n}`),now:a===null?"":mh(a),suggested:l==="fits"?"":mh(o),verdict:l?this.text(`throttle.verdict.${l}`):""})),this.spread=e&&(tl(e.closed)||tl(e.open))?this.text("throttle.spread"):"";const r=this.advice.filter(n=>!n.isGood).length,s=!!this.me&&!this.spread;this.canUse=s&&r>0,this.problem=i&&i!=="missing"&&!this.Ee?this.text(`throttle.problem.${i}`):"",this.conclusion=i==="missing"?this.text("throttle.needed"):!this.advice.length||!s?"":r?this.text("throttle.someWrong",{count:r}):this.text("throttle.allFit")}};gh=I([O("app-throttle",{style:_`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 45rem;
            padding: 0.5rem;
        }

        h2 {
            background-color: var(--heading-bg);
            font-size: 1.1em;
            margin: 0;
            padding: 0.25rem 0.5rem;
        }

        p,
        ol {
            margin: 0.25rem 0 0.5rem;
            overflow-wrap: anywhere;
        }

        section {
            border: var(--table-border);
            margin-bottom: 1rem;
        }

        .body,
        .row {
            padding: 0.25rem 0.5rem;
        }

        .row {
            border-top: var(--table-border);
        }

        .notice {
            background-color: var(--warning-bg);
            padding: 0.25rem 0.5rem;
        }

        .readings {
            display: grid;
            gap: 0.5rem;
            grid-template-columns: 1fr 1fr;
        }

        label {
            display: block;
        }

        summary {
            align-items: center;
            color: var(--link-color);
            display: flex;
            min-height: 44px;
        }

        input {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            font: inherit;
            max-width: 100%;
            min-height: 44px;
            padding: 0.25rem 0.5rem;
            width: 7rem;
        }

        .bad {
            background-color: var(--warning-bg);
        }
    `,template:R`
        <page-title id="throttle.title"></page-title>
        <section>
            <h2>{{text('throttle.measure')}}</h2>
            <div class="body">
                <div class="notice">
                    <p>⚠ {{text('throttle.safety')}}</p>
                    <p>{{text('throttle.wires')}}</p>
                </div>
                <details>
                    <summary>{{text('throttle.how')}}</summary>
                    <ol>
                        <li>{{text('throttle.stepStand')}}</li>
                        <li>{{text('throttle.stepProbe')}}</li>
                        <li>{{text('throttle.stepSupply')}}</li>
                        <li>{{text('throttle.stepClosed')}}</li>
                        <li>{{text('throttle.stepOpen')}}</li>
                    </ol>
                </details>
                <label
                    >{{text('throttle.supply')}}<br />
                    <input
                        inputmode="decimal"
                        autocomplete="off"
                        @input="type('supply', 1, $event.target.value)"
                        @change="finish()"
                /></label>
                <div class="readings">
                    <div
                        *for="column of columns track column.id"
                        role="group"
                        aria-label="{{column.label}}"
                    >
                        <b aria-hidden="true">{{column.label}}</b>
                        <label *for="row of rows track row"
                            >{{text('throttle.reading', {number: row})}}<br />
                            <input
                                inputmode="decimal"
                                autocomplete="off"
                                @input="type(column.id, row, $event.target.value)"
                                @change="finish()"
                        /></label>
                    </div>
                </div>
            </div>
        </section>
        <div role="status">
            <p *if="problem" class="notice">{{problem}}</p>
            <p *if="spread" class="notice">⚠ {{spread}}</p>
            <p *if="conclusion">{{conclusion}}</p>
        </div>
        <section *if="advice.length">
            <h2>{{text('throttle.result')}}</h2>
            <p class="body">{{source || text('throttle.noSettings')}}</p>
            <div
                *for="row of advice track row.id"
                class="row {{row.isGood ? '' : 'bad'}}"
            >
                <div>{{row.label}}</div>
                <div *if="row.now">
                    {{text('throttle.now', {value: row.now})}}
                    <b>{{row.verdict}}</b>
                </div>
                <div *if="row.suggested">
                    {{text('throttle.suggested', {value: row.suggested})}}
                </div>
            </div>
        </section>
        <div *if="canUse">
            <p>
                <button class="primary" @click="use()">
                    {{text('throttle.use')}}
                </button>
            </p>
        </div>
        <a class="button" href="/controller">{{text('changes.back')}}</a>
    `})],gh);var ep="https://revvia.github.io/docs/en/",ip=`${ep}settings/locked/`,wh=class extends ${constructor(...e){super(...e),this.docs=ep,this.page=""}};wh=I([O("docs-link",{attr:["page"],style:_`
        :host {
            display: block;
        }

        a {
            align-items: center;
            display: inline-flex;
            gap: 0.4rem;
            min-height: 44px;
        }
    `,template:R`
        <a href="{{docs}}{{page}}/" rel="noopener noreferrer" target="_blank"
            ><info-icon></info-icon>{{text('info.start')}}</a
        >
    `})],wh);var vh=({unlock:t})=>t?t.result?"done":"progress":"form",bh=class extends ${constructor(){super(),this.cannot="",this.error="",this.isUnlocked=!1,this.limit=null,this.mayHaveMagic=!1,this.needsPage=!1,this.phase="",this.problem="",this.range="",this.repairPage=ip,this.result="",this.step="",this.typed="",this.Ke=null,this.z=u(Ee),this.i=u(J),this.o=u(Xe),this.view=vh(this.o.snapshot()),this.l(pt([this.i.state(),this.o.state(),u(Xt).activeFaults()]),([,e,i])=>{this.Mc(i),this.Pc(e)})}onDestroy(){this.o.closeUnlock(),super.onDestroy()}type(e){this.typed=e,this.problem="",this.limit=this._()}finish(){this.limit=this._(e=>{this.problem=Gc(e,this.s)})}showWrite(){const{controller:e}=this.i.snapshot();e&&this.o.showObstacle(e.original),history.pushState({},"","/write")}async start(){const{Ke:e,limit:i}=this;!e||i===null||await this.z.ask({action:this.text("unlock.start"),question:this.text("unlock.question",{limit:i}),title:this.text("unlock.title"),warning:this.text("unlock.keep")})&&this.Ke===e&&this.limit===i&&await this.o.unlock(e,i)}_(e=()=>{}){if(!this.Ke||!this.typed.trim())return null;try{const i=ws(this.typed,0);return Vu(this.Ke,i),i}catch(i){return e(i),null}}Mc(e){const i=this.i.snapshot(),{controller:r,current:s}=i,n=s&&r?.original||null,a=n&&(this.o.cannotUnlock(n,e)??(eu(i)?"edits":null));this.cannot=n?a?this.text(`unlock.cannot.${a}`):"":this.text("write.offline"),this.needsPage=a==="restart"||a==="which",this.Ke=this.cannot?null:n,this.range=this.Ke?this.text("unlock.range",{...ao(this.Ke)}):"";const o=this._();o!==this.limit&&(this.problem=""),this.limit=o}Pc(e){const{failure:i,phase:r,unlock:s}=e,n=this.view;this.view=vh(e),this.isUnlocked=s?.result==="unlocked",this.mayHaveMagic=["failed","notRestarted"].includes(s?.result??"")&&["restore","undervoltage"].includes(s?.step??""),this.error=i?.text??"",this.step=s?.step?this.text(`unlock.step.${s.step}`):"",this.phase=r==="idle"?"":this.text(`write.phase.${r}`),this.result=s?.result?this.text(`unlock.result.${s.result}`):"",this.view!==n&&(this.view==="done"?Qi(this[Y].host,".ended"):At(this[Y].host))}};bh=I([O("app-unlock",{style:_`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 40rem;
            padding: 0.5rem;
        }

        p {
            margin: 0.5rem 0;
            overflow-wrap: anywhere;
        }

        .box {
            border: 2px solid var(--danger);
            margin-bottom: 0.75rem;
            padding: 0 0.5rem;
        }

        .notice {
            background-color: var(--warning-bg);
            padding: 0.25rem 0.5rem;
        }

        .problem {
            background-color: var(--danger-bg);
        }

        label {
            display: block;
        }

        input {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            font: inherit;
            max-width: 100%;
            min-height: 44px;
            padding: 0.25rem 0.5rem;
            width: 7rem;
        }

        progress {
            width: 100%;
        }
    `,template:R`
        <page-title id="unlock.title"></page-title>
        <page-notices page="unlock"></page-notices>
        <div *if="view === 'form'">
            <p *if="cannot" class="notice" role="status">{{cannot}}</p>
            <p *if="needsPage">
                <button @click="showWrite()">
                    {{text('unlock.showWrite')}}
                </button>
            </p>
            <div *if="!cannot">
                <p>{{text('unlock.intro')}}</p>
                <p>{{text('unlock.what')}}</p>
                <div class="box">
                    <p>⚠ {{text('unlock.limitRisk')}}</p>
                    <p>{{text('unlock.others')}}</p>
                </div>
                <label
                    >{{text('unlock.limit')}}<br />
                    <input
                        inputmode="numeric"
                        autocomplete="off"
                        aria-describedby="range"
                        .value="typed"
                        @input="type($event.target.value)"
                        @change="finish()"
                /></label>
                <div id="range">{{range}}</div>
                <div role="status">
                    <p *if="problem" class="notice">{{problem}}</p>
                </div>
                <p>
                    <button
                        class="danger"
                        .disabled="limit === null"
                        @click="start()"
                    >
                        {{text('unlock.start')}}
                    </button>
                </p>
            </div>
        </div>
        <div *if="view === 'progress'">
            <div role="status">
                <p>
                    <b>{{step}}</b>
                </p>
                <p>{{phase}}</p>
            </div>
            <progress></progress>
            <p>{{text('unlock.keep')}}</p>
        </div>
        <div *if="view === 'done'">
            <div role="alert" class="ended {{isUnlocked ? '' : 'box problem'}}">
                <p><b>{{result}}</b></p>
                <p *if="mayHaveMagic">{{text('unlock.undervoltageRisk')}}</p>
                <p *if="error">{{error}}</p>
            </div>
            <p *if="!isUnlocked">
                <a class="button" href="/write">{{text('unlock.showWrite')}}</a>
            </p>
        </div>
        <p *if="view !== 'progress'">
            <a class="button" href="/controller">{{text('changes.back')}}</a>
        </p>
        <p>
            <a href="{{repairPage}}" rel="noopener noreferrer" target="_blank"
                >{{text('write.repairLink')}}</a
            >
        </p>
    `})],bh);var yh=class extends ${constructor(...e){super(...e),this.bluetoothApps=u(We).bluetoothApps,this.supported=u(We).supported,this.Lc=u(Lc)}accept(){this.Lc.accept()}};yh=I([O("app-welcome",{style:_`
        :host {
            box-sizing: border-box;
            display: block;
            padding: 0.5rem 1rem 1rem;
        }

        h1 {
            font-size: 1.3em;
            margin: 0.25rem 0;
        }

        h2 {
            font-size: 1.1em;
            margin: 0.75rem 0 0;
        }

        p {
            margin: 0.5rem 0;
        }

        .unsupported {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            padding: 0.5rem;
        }

        button {
            font-size: 1.1em;
            width: 100%;
        }
    `,template:R`
        <h1>{{text('welcome.title')}}</h1>
        <language-choice></language-choice>
        <p>{{text('welcome.summary')}}</p>
        <p *if="!supported" class="unsupported">
            {{text('welcome.unsupported')}}
        </p>
        <div *if="bluetoothApps">
            {{text('connect.iphone')}}
            <docs-link page="guides/connecting"></docs-link>
        </div>
        <h2>{{text('welcome.terms')}}</h2>
        <terms-text></terms-text>
        <button class="primary" @click="accept()">
            {{text(supported ? 'welcome.accept' : 'welcome.acceptUnsupported')}}
        </button>
        <i18n-html id="welcome.moreHtml"></i18n-html>
    `})],yh);var Uk=15,kh=t=>["memory","otherData","problem"].includes(Gt(t)??""),Bk=({view:t,viewed:e})=>t==="file"||!!e&&ut(e).length>0,Th=class extends ${constructor(){super(),this.asksOff=!1,this.backups=[],this.blind=!1,this.buttons=[],this.canBeBlind=!1,this.canUndo=!1,this.cannot="",this.connected=!1,this.failure=null,this.hasLocks=u(Es).isSupported,this.isAnother=!1,this.isFormFolded=!1,this.arrow=os(),this.isListFolded=!1,this.isOtherOpen=!1,this.isPaused=!1,this.isReady=!1,this.isRestartNext=!1,this.isTickedAgain=!1,this.minReadingTime=700,this.missing="",this.needsProof=!0,this.outcome=null,this.phase="idle",this.progress="",this.question="",this.repairPage=ip,this.restarts=!1,this.shownBackups=[],this.showsOutcome=!1,this.summary="",this.tabs=[],this.ticked=[],this.unreadable=null,this.z=u(Ee),this.c=u(X),this.Qo=!1,this.Jo=!1,this.Ti=!1,this.tt=0,this.Zo=[],this.dt=u(lr),this.O=u(Qt),this.$c=performance.now(),this.$n="",this.i=u(J),this.a=u(Z),this.yt=this.a.temperatureUnit(),this.tl=0,this.Dn=null,this.Fn=null,this.o=u(Xe),this.form=this.el(this.i.snapshot()),this.l(pt([this.c.status(),u(Xt).activeFaults(),this.i.state(),this.o.state()]),([{state:e},i,r,s])=>{this.Zo=$a(i),this.d(e,r,s)})}onDestroy(){super.onDestroy(),this.Ti||this.o.leave(!!this.outcome?.isDone),this.isReady=!1,this.Ti=!0}async accept(){const{record:e}=this.o.snapshot(),i=()=>this.o.snapshot().record===e;await this.z.ask({action:this.text("write.button.accept"),details:this.outcome?.values.join(" "),question:this.text("write.acceptQuestion"),title:this.text("write.acceptTitle")},i)&&i()&&(this.o.accept(),Ot())}async answer(e,i=null){const r=this.o.answer(this.tt,e,i);this.dt.updateUsualChannel(this.o.source().had),Ot(),await r,this.xt(this.blind?[".question",".form"]:[".question",".failure",".outcome",".form"])}async answerSame(){const{records:e}=this.o.snapshot(),{controller:i}=this.i.snapshot(),r=e.find(s=>s.id===this.tt);await this.answer(!0,this.blind||!r||!i?null:!z(r.wanted,i.original))}async checkAnyway(){const e=this.o.checkAnyway();Ot(),await e,this.xt([".question",".failure",".outcome"])}async check(e=!1){const i=this.o.check(e);Ot(),await i,this.xt([".question",".failure",".outcome"])}async close(){const{record:e}=this.o.snapshot(),i=()=>this.o.snapshot().record===e;e&&kh(e)&&(!await this.z.ask({action:this.text("write.closeAction"),question:this.text("write.closeQuestion"),title:this.text("write.closeTitle")},i)||!i())||(this.blind=!1,this.o.close(),Ot())}open(e){const i=this.il(e);i?.before&&this.rl(i.before,i.time,this.backups.find(r=>r.id===e).label)}async openFile(){await this.O.openSettings(),this.sl()}openBase(){const{record:e}=this.o.snapshot();e?.base&&this.nl(e.base,e.write.time,"write.beforeName")}openWanted(){const{record:e}=this.o.snapshot();e&&this.nl(e.wanted,e.write.time,"write.sentName")}press(e){const{record:i}=this.o.snapshot();({accept:()=>this.accept(),anyway:()=>this.checkAnyway(),base:()=>this.openBase(),close:()=>this.close(),compare:()=>this.check(),connect:()=>history.pushState({},"","/connect"),isSame:()=>this.o.askAgain(i.id),report:()=>this.O.saveReport(),restart:()=>this.restart(),restarted:()=>this.check(!0),wanted:()=>this.openWanted()})[e]()}async putAside(){await this.z.ask({action:this.text("write.unreadable.action"),question:this.text("write.unreadable.question"),title:this.text("write.unreadable.title")})&&(this.o.putAside(),Ot())}async restart(){await this.z.ask({action:this.text("write.after.restart"),question:this.text("write.restart.note"),title:this.text("write.restart.title")})&&(Ot(),await this.o.restart())}save(e){const i=this.il(e);i?.before&&this.O.saveBackup(i.before,new Date(i.time))}saveNow(){const{controller:e}=this.i.snapshot();e&&this.O.saveBackup(e.original,e.source.time)}setBlind(e){this.blind=e,this.$(),this.xt(e?[".question",".form"]:[".silent"])}setCalibration(e){this.Dn=e,this.$()}setCan(e){this.Fn=e,this.$()}showAllBackups(){this.Qo=!0,this.$()}showMissing(){const e=[...this[Y].host.querySelectorAll(".tick")].find(i=>!i.checked);e?.focus(),e?.scrollIntoView({block:"center"})}showOther(){const{records:e}=this.o.snapshot(),i=e.find(r=>this.al(r));i&&(this.o.show(i.id),this.xt([".outcome"]))}showAllRows(){this.Jo=!0,this.$()}startLive(){this.c.startLive()}tick(e,i){const r=this.ticked.filter(s=>s!==e);this.ticked=i?[...r,e]:r,this.ol()}undo(e){const{host:i}=this[Y],r=()=>[...i.querySelectorAll(".undo")],s=this.tabs.flatMap(o=>o.rows).findIndex(o=>o.id===e);this.dt.undo(e);const n=r(),a=n[Math.min(s,n.length-1)];a?a.focus():Ot()}unfoldForm(){this.tl=this.o.snapshot().record?.write.time??0,this.$(),this.xt([".form"])}async write(){const{count:e,factory:i,key:r,work:s}=this.form;if(!s||!this.isReady||performance.now()-this.$c<this.minReadingTime)return;const n=!this.restarts&&this.ll(),{restarts:a}=this;if(i){const o=()=>this.isReady&&this.form.key===r,l=this.form.checks.some(h=>h.id==="learning");if(!await this.z.ask({action:this.text("write.factory.action"),details:`${e} (${i.values})`,link:{text:this.text("write.repairLink"),url:"https://revvia.github.io/docs/en/settings/locked/"},question:this.text("write.factory.question"),title:this.text("write.factory.title"),wait:Uk,warning:l?this.text("write.learningNote"):""},o)||!o())return}if(Ot(),s.kind==="plan"){const o=i?{...s.plan,factory:i.settings}:s.plan;await this.o.write(o,s.left,a),(n||this.o.snapshot().failure?.id==="notRestarted")&&await this.Dc()}else await this.o.writeBlind(s.settings,i?.settings);this.xt([".question",".failure",".outcome"])}async Dc(){const{record:e}=this.o.snapshot(),i=()=>{const{contact:r,failure:s,phase:n,record:a}=this.o.snapshot();return!this.Ti&&n==="idle"&&(!s||s.id==="notRestarted")&&!!a&&a.id===e?.id&&r.id===a.id&&!a.isClosed&&!a.isRestarted&&!a.isUnread};for(;i();){const r=await this.z.choose({action:this.text("write.after.restart"),cancel:this.text("write.after.done"),details:this.outcome?.title,other:this.text("write.after.check"),question:this.text("write.after.note"),title:this.text("write.after.title"),warning:this.o.snapshot().failure?.text},i);if(!r||!i())return;if(Ot(),r===!0){if(await this.o.restart(),!this.o.snapshot().failure)return}else await this.o.check()}}il(e){return this.o.snapshot().backups.find(i=>i.id===e)}xt(e){this.Ti||e.some(i=>Qi(this[Y]?.host,i))}ll(){const{work:e}=this.form;return e?.kind==="plan"&&se(e.plan,this.o.source().known)}al(e){const{record:i}=this.o.snapshot();return e.id!==i?.id&&kh(e)}el(e){return Ik(e,{blind:this.blind,faults:this.Zo,isConfirmed:(i,r,s)=>this.dt.isConfirmed(i,r,s),isWhich:!!this.question,source:this.o.source(),withCalibration:this.Dn,withCan:this.Fn},this.yt,this.s)}nl(e,i,r){this.rl(e,i,this.text(r,{time:Se(i)}))}rl(e,i,r){this.i.load(e,{file:r,time:new Date(i)}),this.sl()}Fc({calibration:e,can:i,cannot:r}){return!r||this.isPaused||r==="noController"&&this.canBeBlind?"":r==="noChanges"?e||i?this.text("write.onlyLeftOut"):this.outcome?"":this.text("write.cannot.noChanges"):this.text(`write.cannot.${r}`)}Uc({attempt:e,attempts:i,page:r,phase:s}){return s==="sending"?this.text("write.pages",{count:r,total:7}):s==="verifying"&&e>1?this.text("write.attempt",{count:e,total:i}):""}$(){this.d(this.c.snapshot().state,this.i.snapshot(),this.o.snapshot())}d(e,i,r){const{backups:s,contact:n,failure:a,phase:o,record:l,records:h}=r;this.connected=ct(e),this.canBeBlind=e==="noAnswer"&&o==="idle"&&!this.c.isBridge,this.blind=this.blind&&e==="noAnswer",this.phase=o,this.needsProof=this.a.needsProof(),this.progress=this.Uc(r),this.unreadable=o==="idle"?r.unreadable:null;const c=this.blind||!!Bk(i),d=i.current?i.controller.original:null,p=o==="idle"&&(this.blind||i.current||i.controller&&e==="paused")?Lr(n,h,c,d):null,f=!!p&&p.id!==this.tt;this.tt=p?.id??0;const g=!!p&&(p.mayBeMixed||!se(null,p));this.asksOff=(this.needsProof||g)&&!this.blind,this.question=p?Nk(p,!this.asksOff,d,this.s):"",this.isAnother=!!l&&qi(n,l),this.outcome=o==="idle"?Ck({...r,isAsked:!!p&&p.id===l?.id,isConnected:this.connected,needsProof:this.needsProof,isOutdated:!!l&&!this.isAnother&&V0(l,i.controller??i.last)},this.yt,this.s):null,this.failure=a?.id==="interrupted"&&this.outcome?null:a,this.buttons=(this.outcome?.buttons??[]).map(b=>({id:b,isPrimary:!p&&b===this.outcome.primary,label:this.text(`write.button.${b}`)})),this.isOtherOpen=o==="idle"&&h.some(b=>this.al(b)),this.isRestartNext=!!l&&!["problem",null].includes(Gt(l)),this.backups=Ju(s,this.yt,this.s),this.shownBackups=this.Qo?this.backups:this.backups.slice(0,3);const w=this.el(i);JSON.stringify(w)!==JSON.stringify(this.form)&&(this.Bc(w.key),this.form=w),this.restarts=this.a.afterWriting()===Vi.RESTART&&this.ll(),o!=="idle"&&(this.ticked=[],this.isTickedAgain=!1);const k=l?.write.time??0;this.isFormFolded=this.outcome?.level==="problem"&&!!w.work&&!this.blind&&i.view!=="file"&&this.tl!==k,this.showsOutcome=!!this.outcome&&(!w.work||this.isFormFolded),this.isPaused=e==="paused"&&w.cannot==="noController",this.cannot=this.Fc(w),this.canUndo=!this.blind&&i.view==="controller",this.isListFolded=w.isLong&&!this.Jo,this.tabs=this.isListFolded?w.tabs.map(b=>({...b,rows:b.rows.filter(T=>T.needsTick||T.edited)})).filter(b=>b.rows.length):w.tabs,this.ol(),f&&this.xt([".question"])}sl(){this.Dn=null,this.Fn=null,this.$(),this.xt(this.canBeBlind&&!this.blind?[".silent"]:[".question",".form"])}ol(){const{ticks:e,work:i}=this.form,r=e.filter(n=>!this.ticked.includes(n)).length;this.isReady=this.connected&&this.phase==="idle"&&!!i&&!r,this.missing=r?this.text(r===1?"write.missingOne":"write.missingMany",{count:r}):"";const s=e.filter(n=>n.startsWith("field:")).length;this.summary=i&&s?this.text("write.summary",{count:this.form.count,needed:s}):this.form.count}Bc(e){if(e&&e===this.$n){const i=this.ticked.filter(r=>r.startsWith("field:"));this.isTickedAgain=i.length<this.ticked.length,this.ticked=i}else e&&(this.isTickedAgain=!1,this.ticked=[]);this.$n=e||this.$n}};Th=I([O("app-write",{style:_`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 45rem;
            padding: 0.5rem;
        }

        /* It gets the focus, and a frame around all of it says nothing. */
        .form:focus-visible {
            outline: none;
        }

        h2 {
            background-color: var(--heading-bg);
            font-size: 1.1em;
            margin: 0;
            padding: 0.25rem 0.5rem;
        }

        p,
        ol,
        ul {
            margin: 0.25rem 0 0.5rem;
            overflow-wrap: anywhere;
        }

        page-notices {
            margin-bottom: 0.5rem;
        }

        section {
            border: var(--table-border);
            margin-bottom: 1rem;
        }

        .body,
        .row {
            padding: 0.25rem 0.5rem;
        }

        .row {
            border-top: var(--table-border);
            overflow-wrap: anywhere;
        }

        .line {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }

        .text {
            /* With large text, the button goes below instead of cutting words. */
            flex: 1 1 11rem;
            min-width: 0;
        }

        .risk {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            padding-inline-start: 0.4rem;
        }

        .reasons {
            white-space: pre-line;
        }

        .ok {
            background-color: var(--ok-bg);
        }

        .warning {
            background-color: var(--warning-bg);
        }

        .problem {
            background-color: var(--danger-bg);
        }

        .check {
            align-items: center;
            display: flex;
            gap: 0.5rem;
            min-height: 44px;
        }

        .check input {
            flex: none;
            height: 1.4rem;
            width: 1.4rem;
        }

        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin: 0.5rem 0;
        }
    `,template:R`
        <page-title id="write.title"></page-title>
        <page-notices page="write"></page-notices>
        <section *if="phase !== 'idle'" class="warning">
            <div role="status">
                <h2>{{text('write.phase.' + phase)}}</h2>
                <p class="body">
                    {{text(phase === 'comparing' ? 'write.phaseCompare' :
                    'write.keepOpen')}}
                </p>
            </div>
            <p *if="progress" class="body">{{progress}}</p>
        </section>
        <section *if="unreadable" class="problem">
            <h2>{{text('write.unreadable.title')}}</h2>
            <div class="body">
                <p>{{text('write.unreadable.' + unreadable)}}</p>
                <button @click="putAside()">
                    {{text('write.unreadable.action')}}
                </button>
            </div>
        </section>
        <section *if="question" class="warning">
            <h2 class="question">{{text('write.whichTitle')}}</h2>
            <div class="body">
                <p>{{question}}</p>
                <p>{{text('write.whichHelp')}}</p>
                <p *if="asksOff">{{text('write.whichOff')}}</p>
                <div class="buttons">
                    <button *if="asksOff" @click="answer(true, true)">
                        {{text('write.isSameOff')}}
                    </button>
                    <button *if="asksOff" @click="answer(true, false)">
                        {{text('write.isSameOn')}}
                    </button>
                    <button *if="!asksOff" @click="answerSame()">
                        {{text('write.isSame')}}
                    </button>
                    <button @click="answer(false)">
                        {{text('write.isAnother')}}
                    </button>
                </div>
            </div>
        </section>
        <div role="alert">
            <section *if="failure" class="problem">
                <h2 class="failure">{{text('write.failed.' + failure.id)}}</h2>
                <div class="body">
                    <p>{{failure.text}}</p>
                    <p *if="failure.id === 'compare'">
                        {{text('write.notCompared')}}
                    </p>
                </div>
            </section>
        </div>
        <section *if="showsOutcome" class="{{outcome.level}}">
            <h2 class="outcome">{{outcome.title}}</h2>
            <div class="body">
                <p *if="isAnother">{{text('write.notConnected')}}</p>
                <p *for="detail of outcome.details">{{detail}}</p>
                <ol>
                    <li *for="step of outcome.steps">{{step}}</li>
                </ol>
                <div *if="outcome.others.length">
                    <p>{{text('write.others')}}</p>
                    <ul>
                        <li *for="other of outcome.others">{{other}}</li>
                    </ul>
                </div>
                <p *if="outcome.isFactory">
                    <a
                        href="{{repairPage}}"
                        rel="noopener noreferrer"
                        target="_blank"
                        >{{text('write.repairLink')}}</a
                    >
                </p>
            </div>
        </section>
        <div *if="showsOutcome" class="buttons">
            <button
                *for="button of buttons track button.id"
                class="{{button.isPrimary ? 'primary' : ''}}"
                @click="press(button.id)"
            >
                {{button.label}}
            </button>
        </div>
        <div *if="failure && !outcome && phase === 'idle'" class="buttons">
            <button @click="close()">{{text('write.button.close')}}</button>
        </div>
        <section *if="isOtherOpen" class="problem">
            <h2>{{text('write.otherOpenTitle')}}</h2>
            <div class="body">
                <p>{{text('write.otherOpen')}}</p>
                <button @click="showOther()">
                    {{text('write.showOther')}}
                </button>
            </div>
        </section>
        <section *if="canBeBlind && !blind" class="warning">
            <h2 class="silent">{{text('write.silentTitle')}}</h2>
            <div class="body">
                <p>
                    {{text(isRestartNext ? 'write.silentRestart' :
                    'write.silent')}}
                </p>
                <button @click="setBlind(true)">{{text('write.blind')}}</button>
            </div>
        </section>
        <button *if="isFormFolded" @click="unfoldForm()">
            {{text('write.showForm')}}
        </button>
        <div *if="phase === 'idle' && !isFormFolded" class="form">
            <p *if="!connected" class="warning">{{text('write.offline')}}</p>
            <h2 *if="blind">{{text('write.blindTitle')}}</h2>
            <div *if="blind">
                <p class="risk">{{text('write.blindHelp')}}</p>
                <p>{{text('write.blindOpen')}}</p>
                <p *if="form.work">{{text('write.blindList')}}</p>
                <div class="buttons">
                    <button @click="openFile()">{{text('file.open')}}</button>
                    <button @click="setBlind(false)">
                        {{text('write.notBlind')}}
                    </button>
                </div>
            </div>
            <p *if="form.origin">{{form.origin}}</p>
            <p *if="form.source">
                {{text('write.source', {source: form.source})}}
            </p>
            <label *if="form.calibration" class="check"
                ><input
                    type="checkbox"
                    .checked="form.withCalibration"
                    @change="setCalibration($event.target.checked)"
                />{{form.calibration}}</label
            >
            <label *if="form.can" class="check"
                ><input
                    type="checkbox"
                    .checked="form.withCan"
                    @change="setCan($event.target.checked)"
                />{{form.can}}</label
            >
            <div *if="isPaused" class="warning body">
                <p>{{text('write.paused')}}</p>
                <button @click="startLive()">
                    {{text('dashboard.start')}}
                </button>
            </div>
            <p *if="form.unknownStays">
                {{text(blind ? 'write.unknownBlind' : 'write.unknownStays')}}
            </p>
            <p *if="cannot">{{cannot}}</p>
            <p *if="summary">
                <b>{{summary}}</b>
            </p>
            <button *if="isListFolded" @click="showAllRows()">
                {{text('write.showRows')}}
            </button>
            <section *for="tab of tabs track tab.id">
                <h2>{{tab.label}}</h2>
                <div *for="row of tab.rows track row.id" class="row">
                    <div class="line">
                        <div class="text">
                            <div>{{row.label}}</div>
                            <div>
                                <span *if="row.from"
                                    >{{row.from}}
                                    <span aria-hidden="true">{{arrow}}</span
                                    ><span class="visually-hidden"
                                        >{{text('changes.to')}}</span
                                    ></span
                                >
                                <b>{{row.to}}</b>
                            </div>
                        </div>
                        <button
                            *if="canUndo"
                            class="undo"
                            aria-label="{{text('edit.undoField', {field: row.label})}}"
                            @click="undo(row.id)"
                        >
                            {{text('edit.undo')}}
                        </button>
                    </div>
                    <div *if="row.edited">{{row.edited}}</div>
                    <div *if="row.needsTick || row.risk" class="risk">
                        <div *if="row.risk">
                            <b>⚠ {{text('changes.dangerous')}}</b>
                            <span class="reasons">{{row.risk}}</span>
                        </div>
                        <div *if="row.unusual">⚠ {{text('write.unusual')}}</div>
                        <label *if="row.needsTick" class="check"
                            ><input
                                type="checkbox"
                                class="tick"
                                aria-label="{{text('write.tickField', {field: row.label})}}"
                                .checked="ticked.includes('field:' + row.id)"
                                @change="tick('field:' + row.id, $event.target.checked)"
                            />{{text('write.tick')}}</label
                        >
                    </div>
                </div>
            </section>
            <section *if="form.work">
                <h2>{{text('write.checks')}}</h2>
                <div class="body">
                    <p *if="isTickedAgain" class="warning">
                        {{text('write.tickedAgain')}}
                    </p>
                    <label
                        *for="check of form.checks track check.id"
                        class="check"
                        ><input
                            type="checkbox"
                            class="tick"
                            .checked="ticked.includes('check:' + check.id)"
                            @change="tick('check:' + check.id, $event.target.checked)"
                        />{{check.text}}</label
                    >
                    <p *if="!hasLocks" class="warning">
                        {{text('write.noLocks')}} {{text('write.tabs')}}
                    </p>
                    <p>{{text('write.prepare')}}</p>
                    <div *if="missing" class="buttons">
                        <span class="check">{{missing}}</span>
                        <button @click="showMissing()">
                            {{text('write.showMissing')}}
                        </button>
                    </div>
                    <div class="buttons">
                        <button
                            class="danger"
                            .disabled="!isReady"
                            @click="write()"
                        >
                            {{text('write.start')}}
                        </button>
                        <button *if="!blind" @click="saveNow()">
                            {{text('write.saveNow')}}
                        </button>
                    </div>
                </div>
            </section>
        </div>
        <section *if="shownBackups.length && phase === 'idle'">
            <h2>{{text('write.backups')}}</h2>
            <div class="body">
                <p>{{text('write.backupsHelp')}}</p>
                <div
                    *for="backup of shownBackups track backup.id"
                    class="buttons"
                >
                    <span class="check">{{backup.label}}</span>
                    <button
                        aria-label="{{text('write.openLabel', {name: backup.label})}}"
                        @click="open(backup.id)"
                    >
                        {{text('write.open')}}
                    </button>
                    <button
                        aria-label="{{text('write.saveLabel', {name: backup.label})}}"
                        @click="save(backup.id)"
                    >
                        {{text('write.save')}}
                    </button>
                </div>
                <div class="buttons">
                    <button @click="openFile()">{{text('file.open')}}</button>
                    <button
                        *if="shownBackups.length < backups.length"
                        @click="showAllBackups()"
                    >
                        {{text('write.showAll')}}
                    </button>
                </div>
            </div>
        </section>
        <a class="button" href="/controller">{{text('changes.back')}}</a>
    `})],Th);var En="capture page",Sh=class extends ${constructor(){super(),this.connected=!1,this.hasGps=!1,this.hasLines=!1,this.isOwn=!1,this.ownScript="",this.script=kl,this.scripts=[kl,...hu.map(e=>e.id),"own"].map(e=>({id:e,label:this.text(`capture.script.${e}`)})),this.signal="",this.N=u(ui),this.a=u(Z),this.u=u(ki),this.ownScript=this.a.captureOwnScript(),this.l(this.u.state(),({script:e})=>{this.script=e.id,this.isOwn=e.id==="own",this.hasLines=e.lines.length>0}),this.l(u(X).status(),({state:e})=>{this.connected=ct(e)}),this.lr(),this.l(this.N.state(),({signal:e})=>{this.hasGps=this.u.wantsGps(),this.signal=this.hasGps&&e!=="off"?this.text(`gps.signal.${e}`):""})}onDestroy(){super.onDestroy(),this.isOwn&&this.useScript(),this.N.release(En)}chooseScript(e){this.u.chooseScript(e)}setGps(e){this.u.setGps(e),this.lr(),this.hasGps=this.u.wantsGps(),this.hasGps||(this.signal="")}writeScript(e){this.ownScript=e,this.a.setCaptureOwnScript(e)}useScript(){this.u.setOwnScript(this.ownScript)}lr(){this.u.wantsGps()?this.N.use(En):this.N.release(En)}};Sh=I([O("capture-options",{style:_`
        :host {
            display: block;
        }

        h2 {
            font-size: 1.2em;
            margin: 1.25rem 0 0.25rem;
        }

        p {
            margin: 0.25rem 0 0.5rem;
        }

        .check {
            align-items: center;
            display: flex;
            gap: 0.5rem;
            min-height: 44px;
        }

        select,
        textarea {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            font: inherit;
            max-width: 100%;
            min-height: 44px;
            padding: 0.4rem;
        }

        textarea {
            display: block;
            margin-top: 0.25rem;
            width: 100%;
        }
    `,template:R`
        <h2 id="script-title">{{text('capture.script')}}</h2>
        <select
            aria-labelledby="script-title"
            @change="chooseScript($event.target.value)"
        >
            <option
                *for="choice of scripts track choice.id"
                value="{{choice.id}}"
                .selected="choice.id === script"
            >
                {{choice.label}}
            </option>
        </select>
        <textarea
            *if="isOwn"
            rows="5"
            aria-label="{{text('capture.ownScript')}}"
            placeholder="{{text('capture.ownScript')}}"
            .value="ownScript"
            @input="writeScript($event.target.value)"
            @change="useScript()"
        ></textarea>
        <p *if="isOwn || hasLines">{{text('capture.scriptHelp')}}</p>
        <label class="check"
            ><input
                type="checkbox"
                .checked="hasGps"
                @change="setGps($event.target.checked)"
            />{{text('capture.gps')}}</label
        >
        <p *if="signal" role="status">{{signal}}</p>
        <p *if="!connected">
            <a href="/connect">{{text('capture.connect')}}</a>
        </p>
    `})],Sh);var Vk=["/changes","/write"],xh=class extends ${constructor(){super(),this.canDiscard=!1,this.canReview=!1,this.count=0,this.hidden=null,this.label="",this.reviewUrl="",this.dt=u(lr),this.Un=()=>{this.canReview=this.canDiscard&&!Vk.includes(location.pathname)},this.i=u(J),this.l(pt([this.i.state(),u(Xe).state()]),([e,{phase:i,records:r}])=>{const s=r.some(n=>ce(n)==="unknown");this.reviewUrl=iu(e),this.count=ut(e.viewed).length,this.canDiscard=this.count>0&&i==="idle",this.hidden=this.count?null:Vv(e),this.label=this.count?l0(this.count,e.view==="file",s,this.s):"",this.hidden&&(this.label=this.text(this.hidden==="file"?"changes.inFile":s?"changes.inControllerMaybe":"changes.inController")),this.Un()}),document.body.addEventListener("routeChange",this.Un)}onDestroy(){super.onDestroy(),document.body.removeEventListener("routeChange",this.Un)}async discard(){await this.dt.discardAll()&&At()}show(){this.hidden&&this.i.show(this.hidden)}};xh=I([O("changes-bar",{style:_`
        :host {
            display: block;
            flex: none;
        }

        .bar {
            align-items: center;
            background-color: var(--info-bg);
            border-top: 2px solid var(--link-color);
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem;
            padding: 0.25rem 0.5rem;
        }

        /* Both fit in one row on a phone, also with large text. */
        .action {
            padding: 0.25rem 0.5rem;
        }

        .count {
            flex: 1 1 7rem;
            font-weight: bold;
            min-width: 0;
        }
    `,template:R`
        <div class="{{label ? 'bar' : ''}}">
            <span role="status" class="{{label ? 'count' : ''}}"
                >{{label}}</span
            >
            <a
                *if="canReview"
                class="button primary action"
                href="{{reviewUrl}}"
                >{{text('changes.review')}}</a
            >
            <button *if="canDiscard" class="action" @click="discard()">
                {{text('changes.discard')}}
            </button>
            <button *if="hidden" class="action" @click="show()">
                {{text('changes.show')}}
            </button>
        </div>
    `})],xh);var Hk={live:"●",notConnected:"○",paused:"‖"},Eh=class extends ${constructor(){super(),this.fault=!1,this.icon="",this.offline=!0,this.state="notConnected",this.ze=u(ho),this.l(u(X).status(),({state:e})=>{this.icon=Hk[e]??"",this.offline=e==="notConnected",this.state=e}),this.l(u(Xt).activeFaults(),e=>{this.fault=e.length>0})}showFaults(){this.ze.select("dashboard")}};Eh=I([O("connection-state",{style:_`
        :host {
            display: flex;
            flex: none;
            max-width: 65%;
        }

        a {
            align-items: center;
            color: var(--fg-color);
            display: flex;
            gap: 0 0.35em;
            justify-content: center;
            min-height: 44px;
            min-width: 44px;
            text-decoration: none;
        }

        a:focus-visible {
            outline-offset: -3px;
        }

        .fault {
            background-color: var(--danger-strong);
            color: white;
            font-size: 1.3em;
        }

        .state {
            flex-wrap: wrap;
            /* Large text still fits, also a long word such as "Reconnecting". */
            font-size: min(1em, 6.5vw);
            font-weight: bold;
            line-height: 1.1;
            padding: 0 0.6em;
        }

        .live {
            background-color: var(--ok-bg);
        }

        .noAnswer {
            background-color: var(--warning-bg);
        }

        .connect {
            text-decoration: underline;
        }

        [role='status'] {
            display: flex;
        }
    `,template:R`
        <a *if="fault" class="fault" href="/controller" @click="showFaults()"
            ><span aria-hidden="true">⚠</span
            ><span class="visually-hidden">{{text('header.fault')}}</span></a
        >
        <div role="status">
            <a href="/connect" class="state {{state}}"
                ><span *if="icon" aria-hidden="true">{{icon}}</span
                ><span class="visually-hidden"
                    >{{text('header.connection')}}</span
                ><span>{{text('state.' + state)}}</span
                ><span *if="offline" class="connect"
                    >{{text('action.connect')}}</span
                ></a
            >
        </div>
    `})],Eh);var Ah=class extends ${constructor(){super(),this.canId="",this.canRestart=!1,this.connected=!1,this.ce=u(lo),this.l(u(X).status(),({state:e})=>{this.canRestart=oi(e),this.connected=ct(e)}),this.l(u(J).state(),({viewed:e})=>{this.canId=e?x0(e.current,this.s):""})}restart(){this.ce.restartController()}};Ah=I([O("controller-dangerous",{style:_`
        :host {
            display: block;
            max-width: 40rem;
        }

        section {
            border: 2px solid var(--danger);
            border-radius: var(--radius);
            margin-bottom: 1rem;
            padding: 0.5rem;
        }

        h2 {
            font-size: 1.1em;
            margin: 0;
        }

        .value {
            font-weight: bold;
        }
    `,template:R`
        <p>⚠ {{text('dangerous.intro')}}</p>
        <section>
            <h2>{{text('dangerous.canId')}}</h2>
            <div class="value">{{canId}}</div>
            <div>{{text('dangerous.canIdHelp')}}</div>
        </section>
        <section *if="connected">
            <h2>{{text('dangerous.restart')}}</h2>
            <div>{{text('dangerous.restartHelp')}}</div>
            <button .disabled="!canRestart" @click="restart()">
                {{text('write.button.restart')}}
            </button>
        </section>
        <section>
            <h2>{{text('dangerous.remote')}}</h2>
            <a class="button" href="/remote">{{text('remote.open')}}</a>
        </section>
        <section>
            <h2>{{text('dangerous.firmware')}}</h2>
            <a class="button" href="/firmware">{{text('firmware.open')}}</a>
        </section>
    `})],Ah);var Wk=3,Rh=5e3,Gk=1e3,qk=1e4,jk=(t,e)=>{const i=t[t.length-1].time;return{from:e?i-e*6e4:Math.min(t[0].time,i-1e4),to:i}},zk=({from:t,to:e})=>Math.max(Gk,Math.min(qk,(e-t)/300)),Kk=(t,e)=>e>t.highest||e<t.lowest,rp=(t,e,i,r,{places:s,scale:n,zones:a}={})=>{const o=[],l=Math.max(1,r-i),h=[];let c=0,d=0,p=-1,f=-1,g=s?0:t.length;for(;g>0&&t[g-1].time>i-5e3;)g-=1;for(;g<t.length;g+=1){const P=t[g].time,C=e.value(t[g]),H=s?s[g]:P;if(C===null||H===null||H>r)continue;for(t[g].connection!==f&&(f=t[g].connection,p=-1,c=h.length,d=0),h.push({time:P,value:C}),d+=C;h[c].time<=P-uu;)d-=h[c].value,c+=1;if(H<i)continue;const at=d/(h.length-c),bt=(H-i)/l*300,it=o[o.length-1],F=!s||it&&P-it.time<=Rh;it&&F&&Math.floor(bt)===p?(it.average=at,it.time=P,it.high=Math.max(it.high,C),it.low=Math.min(it.low,C)):(p=Math.floor(bt),o.push({average:at,connection:f,first:P,high:C,low:C,time:P,x:bt,y:0}))}if(!o.length)return null;let[w,k]=[-1/0,1/0];for(const P of o)w=Math.max(w,P.high),k=Math.min(k,P.low);let b=Math.max(w,n?.high??w,a?.reach??w),T=Math.min(k,n?.low??k);const M=e.minRange-(b-T);if(M>0){const P=T>=0?Math.min(T,M/2):M/2;T-=P,b+=M-P;const C=Math.max(0,b-(e.max??b));T-=C,b-=C}const y=P=>Wk+(1-(P-T)/(b-T))*74,N=(P,C)=>`${P.toFixed(1)} ${y(C).toFixed(1)}`,S=P=>(a?.zones??[]).filter(C=>C.level===P&&C.from<b&&C.to>T).map(({from:C,to:H})=>{const at=H>=b?0:y(H),bt=C<=T?80:y(C);return`M0 ${at.toFixed(1)}H300V${bt.toFixed(1)}H0Z`}).join(""),x=[],V=s?0:2*l/300;for(const P of o){P.y=y(P.average);const C=x[x.length-1],H=C?.[C.length-1];H&&H.connection===P.connection&&(s?P.first:P.time)-H.time<=Math.max(Rh,V)?C.push(P):x.push([P])}return{band:x.map(P=>`M${P.map(C=>N(C.x,C.high)).join("L")}L${[...P].reverse().map(C=>N(C.x,C.low)).join("L")}Z`).join(""),danger:S("danger"),high:b,highest:w,line:x.map(P=>`M${P.map(C=>N(C.x,C.average)).join("L")}h0.1`).join(""),low:T,lowest:k,points:o,warning:S("warning"),zones:a?.zones??[]}},Ch=({zones:t},e)=>{const i=t.filter(r=>e>=r.from&&e<=r.to).map(r=>r.level);return i.includes("danger")?"danger":i[0]??null},Oh=["1","5","30","0"],Ih=class extends ${constructor(){super(),this.axes=[],this.cards=[],this.faults=[],this.flags=[],this.fromText="",this.graphHelp="",this.hasData=!1,this.lastData="",this.live=!1,this.paused=!1,this.range=Oh[1],this.ranges=Oh.map(e=>({id:e,label:+e?this.text("time.minutes",{count:e}):this.text("dashboard.all")})),this.running=!1,this.showAxes=!1,this.toText="",this.wiring=!1,this.c=u(X),this.et=u(Xt),this.Vc=new Map(pi.map(e=>[e.id,_s(e,u(Z).temperatureUnit())])),this.Bn=0,this.showAxes=this.c.showAxes,this.l(this.c.status(),({state:e})=>{this.running=e==="live",this.paused=e==="paused",this.cs()}),this.l(this.c.live(),()=>{this.live?this.d():this.cs()})}clearFaults(){this.et.clearFaults(),this.cs()}pause(){this.c.pause()}selectRange(e){this.range=e,this.cs()}start(){this.c.startLive()}toggleAxes(){this.showAxes=!this.showAxes,this.c.showAxes=this.showAxes}Hc(){return this.hl().some(e=>{const i=this.ve(e),r=this.cl(e)?.chart;return!!i&&!!r&&Kk(r,i.last)})}ve(e){const{history:i,latest:r}=this.et;return e.optional&&r&&e.value(r)===null?null:i.current(e)}cl(e){return this.cards.find(i=>i.id===e.id)}hl(){const{history:e}=this.et;return pi.filter(i=>!i.optional||e.statistics(i))}cs(){this.Bn=0,this.d()}d(){const{faults:e,history:i,latest:r}=this.et;this.live=this.et.isLive(),r&&(this.axes=C0(i.samples,this.s),this.faults=E0(e.records(),this.s),this.wiring=this.faults.some(s=>s.warning),this.flags=A0(r,this.s),this.lastData=this.text("dashboard.lastData",{time:xt(r.time)}),this.Wc(i.samples)),this.hasData=!!r}Wc(e){const i=jk(e,+this.range),r=v()-this.Bn,s=r>=zk(i)||r>=1e3&&this.Hc();s&&(this.Bn=v(),this.fromText=this.text("dashboard.ago",{time:Wy(i.to-i.from,this.s)}),this.toText=this.live?this.text("dashboard.now"):xt(i.to));const n=this.hl();this.graphHelp=["dashboard.legend","dashboard.historyNote",...n.flatMap(a=>a.note??[])].map(a=>this.text(a)).join(" "),this.cards=n.map(a=>{const o=this.ve(a),l=this.Vc.get(a.id),h=this.cl(a);return{...s||!h?this.Gc(a,e,i,l):h,floating:o?l(o.floating):"-",last:o?l(o.last):"-"}})}Gc(e,i,{from:r,to:s},n){const{controller:a,last:o}=u(J).snapshot(),l=(a??o)?.original;return{chart:rp(i,e,r,s,{zones:fu(e.id,l)}),format:n,id:e.id,label:this.text(`metric.${e.id}`),lowest:!!e.lowest,statistics:O0(this.et.history,e,+this.range,r,n,this.s)}}};Ih=I([O("controller-dashboard",{style:_`
        :host {
            display: block;
        }

        .bar {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 0.5rem;
        }

        .flag {
            border: 1px solid;
            border-radius: 1em;
            padding: 0 0.75em;
        }

        .stale {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            margin: 0 0 0.5rem;
            padding: 0.25rem 0.5rem;
        }

        .faults {
            border: 2px solid var(--danger);
            border-radius: var(--radius);
            margin-bottom: 0.75rem;
            padding: 0.5rem;
        }

        .danger-note {
            background-color: var(--danger-bg);
            border-inline-start: 6px solid var(--danger);
            margin: 0.5rem 0;
            padding: 0.25rem 0.5rem;
        }

        h2 {
            font-size: 1.1em;
            margin: 0;
        }

        .fault {
            border-bottom: var(--table-border);
            margin-bottom: 0.5rem;
            padding-bottom: 0.5rem;
        }

        .cards {
            display: grid;
            gap: 0.75rem;
            grid-template-columns: repeat(
                auto-fill,
                minmax(min(20rem, 100%), 1fr)
            );
        }

        .card {
            background-color: var(--surface);
            border: var(--table-border);
            border-radius: var(--radius);
            min-width: 0;
            padding: 0.5rem;
        }

        .numbers {
            align-items: baseline;
            display: flex;
            flex-wrap: wrap;
            gap: 0 1rem;
        }

        .last {
            font-family: var(--mono);
            font-size: 2em;
            font-variant-numeric: tabular-nums;
            font-weight: bold;
            line-height: 1.2;
        }

        /* Old data must not look like it is from now. */
        .old .last,
        .old .flag {
            color: var(--muted);
            font-weight: normal;
        }

        table {
            border-collapse: collapse;
            font-variant-numeric: tabular-nums;
            margin-bottom: 0.25rem;
            width: 100%;
        }

        th {
            font-weight: normal;
            text-align: start;
        }

        thead th {
            color: var(--muted);
        }

        td,
        th {
            padding: 0;
        }

        th + th,
        th + td,
        td + td {
            padding-inline-start: 0.4rem;
        }

        /* Large text on a small phone. */
        .statistics {
            overflow-x: auto;
        }

        /*
         * From right to left, the start of the last number is what would be
         * cut, and "-2720 RPM" would look like "720 RPM".
         */
        .statistics table {
            font-size: min(1em, 6vw);
        }

        td {
            font-weight: bold;
            /* Only between a number and its unit, never inside of a number */
            overflow-wrap: normal;
        }

        .axes {
            align-items: center;
            display: inline-flex;
            gap: 0.5rem;
            min-height: 44px;
        }

        .axes input {
            height: 1.4rem;
            width: 1.4rem;
        }
    `,template:R`
        <div *if="hasData" class="{{live ? '' : 'old'}}">
            <p *if="!live" class="stale" role="status">{{lastData}}</p>
            <div class="bar">
                <span *for="flag of flags" class="flag">{{flag}}</span>
                <span *if="!faults.length"
                    >{{text(live ? 'faults.none' : 'faults.noneThen')}}</span
                >
            </div>
            <section *if="faults.length" class="faults">
                <h2>{{text('faults.title')}}</h2>
                <p *if="wiring" class="danger-note">
                    {{text('safety.highVoltage')}}
                </p>
                <div *for="fault of faults track fault.bit" class="fault">
                    <b>{{fault.active ? '⚠ ' : ''}}{{fault.name}}</b>
                    <div>{{fault.time}}</div>
                    <div>{{fault.help}}</div>
                    <div *if="fault.warning">⚠ {{fault.warning}}</div>
                </div>
                <confirm-button
                    label="faults.clear"
                    question="faults.clearQuestion"
                    action="faults.clear"
                    @confirm="clearFaults()"
                ></confirm-button>
            </section>
        </div>
        <controller-empty *if="!hasData"></controller-empty>
        <div class="bar">
            <button *if="running" @click="pause()">
                {{text('dashboard.pause')}}
            </button>
            <button *if="paused" class="primary" @click="start()">
                {{text('dashboard.start')}}
            </button>
            <choice-buttons
                *if="hasData"
                label="{{text('dashboard.range')}}"
                .choices="ranges"
                .selected="range"
                @choose="selectRange($event.detail)"
            ></choice-buttons>
        </div>
        <div *if="hasData" class="{{live ? '' : 'old'}}">
            <div class="cards">
                <section *for="card of cards track card.id" class="card">
                    <h2>{{card.label}}</h2>
                    <div class="numbers">
                        <span class="last">{{card.last}}</span>
                        <span
                            >{{text('dashboard.floating')}}
                            <b>{{card.floating}}</b></span
                        >
                    </div>
                    <div class="statistics">
                        <table>
                            <thead>
                                <tr>
                                    <th>{{text('dashboard.period')}}</th>
                                    <th>{{text('dashboard.highest')}}</th>
                                    <th *if="card.lowest">
                                        {{text('dashboard.lowest')}}
                                    </th>
                                    <th>{{text('dashboard.average')}}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr *for="row of card.statistics">
                                    <th scope="row">{{row.label}}</th>
                                    <td>{{row.highest}}</td>
                                    <td *if="card.lowest">{{row.lowest}}</td>
                                    <td>{{row.average}}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <history-chart
                        .chart="card.chart"
                        .format="card.format"
                        .last="card.last"
                        .label="card.label"
                        .from-text="fromText"
                        .to-text="toText"
                    ></history-chart>
                </section>
            </div>
            <label class="axes"
                ><input
                    type="checkbox"
                    .checked="showAxes"
                    @change="toggleAxes()"
                />{{text('dashboard.axes')}}</label
            >
            <div *if="showAxes" class="bar">
                <span *for="axis of axes"
                    >{{axis.label}}: <b>{{axis.value}}</b></span
                >
            </div>
            <more-help .help="graphHelp"></more-help>
        </div>
    `})],Ih);var Yk={compare:"warning",compareOld:"warning",learning:"warning",memory:"warning",otherData:"warning",problem:"error",running:"info",unreadable:"error"},Xk=({bluetooth:t,bridge:e,canReconnect:i,canRestartAdapter:r=!1,cancelled:s,closing:n,connectError:a,faults:o,isBridge:l=!1,restartError:h=null,settings:c,showsLocked:d=!1,showsSettings:p,status:f,tab:g,write:w},k)=>{const{channel:b,error:T,errorTime:M,state:y}=f,{current:N,editsNews:S,file:x,fileError:V,last:P,view:C,viewed:H}=c,at=y==="notConnected",bt=y==="connecting"||y==="reconnecting",it=i?"reconnect":"connect",F=[],D=(G,ot,U,lt=null,Ut=!1,Jt)=>F.push({action:lt,closable:Ut,id:G,level:ot,text:U,...Jt&&{other:Jt}});if(e&&D("bridge","warning",k(`notice.bridge.${e}`),bt?"cancel":null),o.length&&D("faults","error",`⚠ ${o.join(", ")}`,g==="dashboard"?null:"showFaults"),w&&D("write",Yk[w],k(`notice.write.${w}`),"showWrite"),d&&w!=="running"&&N&&yi(c.controller.original)&&D("locked","warning",k("notice.locked"),"showUnlock"),b&&b!=="A"&&p&&w!=="running"&&N&&rr(c.controller.original)!=="A"&&D("channel","warning",k("notice.channel",{channel:b}),"moveChannel"),T&&D("error","error",M?`${be(M)}: ${T}`:T,at?it:null,!0),a?D("connectError","error",a,null,!0):s&&D("cancelled","info",k("notice.cancelled"),null,!0),h&&D("restart","error",h,null,!0),y==="noAnswer"){const G=t?` ${k("notice.noAnswerBluetooth")}`:"";D("noAnswer","warning",`${k("notice.noAnswer")}${G}`,"tryAgain",!1,r?"restartAdapter":void 0),!c.controller&&p&&!w&&!l&&D("silent","info",k("notice.silent"),"showWrite")}n?D("waiting","info",k("notice.closing"),"cancel"):bt&&!e&&D("waiting","info",k(`notice.${y}`),"cancel"),S&&D("edits","warning",k(`edits.${S.id}`,{fields:xe(S.fields,k)}),null,!0);const W=c.controller??P;if(W?.kept&&D("keptEdits","info",k("edits.kept",{fields:xe(ut(W),k)}),null,!0),V&&D("fileError","error",V,null,!0),C==="file"&&x){const G=N&&!!c.controller,ot=G&&z(c.controller.original,x.current);D("file",ot?"info":"warning",k(ot?"notice.fileSame":G?"notice.file":"notice.fileUnknown",{name:x.source.file??""}),c.controller||P?"showVehicle":"closeFile")}return(C==="last"||C==="controller"&&!N&&y==="noAnswer")&&H&&p&&g!=="dashboard"&&D("last","warning",k("notice.last",{time:be(H.source.time)}),at&&!T?it:null),F},Qk=t=>({comparing:"empty.waiting",connecting:"empty.waiting",live:"empty.waiting",noAnswer:"empty.noAnswer",notConnected:"empty.notConnected",paused:"empty.waiting",reading:"empty.waiting",reconnecting:"empty.waiting",searching:"empty.waiting",remote:"empty.waiting",restarting:"empty.waiting",updating:"empty.waiting",writing:"empty.waiting"})[t],Nh=class extends ${constructor(){super(),this.message="",this.offline=!1,this.supported=u(We).supported,this.O=u(Qt),this.l(u(X).status(),({state:e})=>{this.offline=e==="notConnected",this.message=this.supported?Qk(e):"empty.unsupported"})}open(){this.O.openSettings()}};Nh=I([O("controller-empty",{style:_`
        :host {
            display: block;
        }

        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
    `,template:R`
        <p>{{text(message)}}</p>
        <div class="buttons">
            <a *if="offline && supported" class="button primary" href="/connect"
                >{{text('action.connect')}}</a
            >
            <button @click="open()">{{text('file.open')}}</button>
        </div>
    `})],Nh);var _h=class extends ${constructor(){super(),this.canShowFile=!1,this.changes="",this.connected=!1,this.hasData=!1,this.hasSettings=!1,this.match="",this.reading=!1,this.source="",this.k=u(le),this.c=u(X),this.O=u(Qt),this.et=u(Xt),this.i=u(J),this.rt=u(je),this.hasData=!!this.et.latest,this.l(this.c.live(),()=>{this.hasData=!0}),this.l(this.c.status(),({state:e})=>{this.connected=ct(e),this.reading=e==="reading"||e==="searching"}),this.l(this.i.state(),e=>{this.canShowFile=!!e.file&&e.view!=="file",this.hasSettings=!!e.viewed,this.changes=e.viewed?u0(e.viewed,this.s):"",this.source=Ms(e,this.s)}),this.l(pt([this.i.state(),u(tp).list()]),([e,i])=>{this.match=$k(e,i,this.s)})}clearHistory(){this.et.clear(),this.hasData=!1,this.rt.popI18n("file.liveCleared")}eraseReport(){this.k.clear(),this.rt.popI18n("file.reportErased")}open(){this.O.openSettings()}read(){this.c.read()}saveHistory(){this.O.saveHistory()}saveReport(){this.O.saveReport()}saveSettings(){this.O.saveSettings()}showFile(){this.i.show("file")}};_h=I([O("controller-file",{style:_`
        :host {
            display: block;
            max-width: 40rem;
        }

        h2 {
            font-size: 1.1em;
            margin: 0;
        }

        section {
            border: var(--table-border);
            border-radius: var(--radius);
            margin-bottom: 0.75rem;
            padding: 0.5rem;
        }

        p {
            margin: 0.25rem 0 0.5rem;
            overflow-wrap: anywhere;
        }

        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
    `,template:R`
        <section>
            <h2>{{text('file.settings')}}</h2>
            <p>{{source}}</p>
            <p *if="changes">{{changes}}</p>
            <p *if="match">{{match}}</p>
            <div class="buttons">
                <button @click="open()">{{text('file.open')}}</button>
                <button .disabled="!hasSettings" @click="saveSettings()">
                    {{text('file.saveSettings')}}
                </button>
                <button *if="connected" .disabled="reading" @click="read()">
                    {{text('file.read')}}
                </button>
                <button *if="canShowFile" @click="showFile()">
                    {{text('file.showFile')}}
                </button>
                <a class="button" href="/saved">{{text('saved.link')}}</a>
            </div>
        </section>
        <section>
            <h2>{{text('file.writing')}}</h2>
            <a class="button" href="/write">{{text('file.backups')}}</a>
        </section>
        <section>
            <h2>{{text('file.live')}}</h2>
            <p>{{text('file.liveHelp')}}</p>
            <div class="buttons">
                <button .disabled="!hasData" @click="saveHistory()">
                    {{text('file.saveLive')}}
                </button>
                <confirm-button
                    label="file.clearLive"
                    question="file.clearLiveQuestion"
                    action="file.clearLive"
                    .disabled="!hasData"
                    @confirm="clearHistory()"
                ></confirm-button>
            </div>
        </section>
        <section>
            <h2>{{text('file.report')}}</h2>
            <p>{{text('file.reportHelp')}}</p>
            <div class="buttons">
                <button @click="saveReport()">
                    {{text('file.saveReport')}}
                </button>
                <confirm-button
                    label="file.eraseReport"
                    question="file.eraseReportQuestion"
                    action="file.eraseReport"
                    @confirm="eraseReport()"
                ></confirm-button>
            </div>
        </section>
    `})],_h);var Mh=class extends ${constructor(){super(),this.open={},this.ports=[],this.ni=null,this.l(u(J).state(),({viewed:e})=>{if(!e){this.ports=[];return}const i=!this.ni;this.ni??=a0(e.original);const r=o0(e,this.ni,this.s);i&&(this.open=Object.fromEntries(r.map(s=>[s.id,s.changed]))),this.ports=r})}toggled(e,i){this.open={...this.open,[e]:i}}};Mh=I([O("controller-ports",{style:_`
        :host {
            display: block;
        }

        .ports {
            display: grid;
            gap: 0.5rem;
            grid-template-columns: repeat(
                auto-fill,
                minmax(min(22.5rem, 100%), 1fr)
            );
        }

        .port {
            background-color: var(--surface);
            border: var(--table-border);
            border-radius: var(--radius);
            min-width: 0;
        }

        .unused {
            border-style: dashed;
        }

        summary {
            align-items: center;
            border-top: var(--table-border);
            display: flex;
            gap: 0.5rem;
            justify-content: space-between;
            min-height: 44px;
            padding: 0 0.5rem;
        }

        summary:hover {
            background-color: var(--hover-background-color);
        }

        p {
            margin: 0 0 0.5rem;
        }
    `,template:R`
        <p>⚠ {{text('ports.outputRisk')}}</p>
        <div class="ports">
            <div
                *for="port of ports track port.id"
                class="port {{port.used ? '' : 'unused'}}"
                role="group"
                aria-label="{{port.name}}"
            >
                <setting-field .field="port.function"></setting-field>
                <details
                    .open="open[port.id]"
                    @toggle="toggled(port.id, $event.target.open)"
                >
                    <summary>
                        <span
                            >{{port.changed ? '✎ ' : ''}}{{port.options}}</span
                        >
                    </summary>
                    <setting-field
                        *for="field of port.details track field.id"
                        .field="field"
                    ></setting-field>
                </details>
            </div>
        </div>
    `})],Mh);var Ph=class extends ${constructor(...e){super(...e),this.groups=[],this.layout=null,this.yt=u(Z).temperatureUnit(),this.i=u(J)}onInit(){this.l(this.i.state(),({viewed:e})=>{this.groups=e&&this.layout?n0(e,this.layout,this.yt,this.s):[]})}};Ph=I([O("controller-settings",{prop:["layout"],style:_`
        :host {
            display: block;
        }

        .groups {
            column-gap: 1rem;
            columns: 22rem;
        }

        section {
            border: var(--table-border);
            border-radius: var(--radius);
            break-inside: avoid;
            margin-bottom: 1rem;
        }

        h2 {
            background-color: var(--heading-bg);
            border-radius: var(--radius) var(--radius) 0 0;
            font-size: 1.1em;
            margin: 0;
            padding: 0.25rem 0.5rem;
        }

        setting-field {
            border-top: var(--table-border);
        }

        .tool {
            border-top: var(--table-border);
            margin: 0;
            padding: 0.5rem;
        }
    `,template:R`
        <div class="groups">
            <section *for="group of groups track group.id">
                <h2>{{group.label}}</h2>
                <setting-field
                    *for="row of group.rows track row.id"
                    .field="row"
                ></setting-field>
                <p *if="group.id === 'throttle'" class="tool">
                    <a class="button" href="/throttle"
                        >{{text('throttle.open')}}</a
                    >
                </p>
            </section>
        </div>
    `})],Ph);var Lh=class extends ${constructor(...e){super(...e),this.button=null,this.open=!1}close(){this.open=!1}closeWithKey(){this.open&&(this.close(),this.button?.focus())}toggle(){this.open=!this.open}};Lh=I([O("flyout-menu",{style:_`
        :host {
            display: none;
            flex: none;
        }

        .wrapper {
            height: 100%;
        }

        button {
            background: var(--menu-bg-color);
            border: 0;
            border-radius: 0;
            border-inline-end: var(--menu-border);
            display: flex;
            flex-direction: column;
            gap: 5px;
            height: 100%;
            justify-content: center;
            padding: 0 12px;
            width: var(--header-height);
        }

        button:focus-visible {
            outline-offset: -4px;
        }

        /* Hamburger bars that morph into an X while the menu is open. */
        .bar {
            background: var(--fg-color);
            border-radius: 2px;
            height: 4px;
            transition: transform 0.2s ease-in-out;
            width: 100%;
        }

        .open .bar-top {
            transform: translateY(9px) rotate(135deg);
        }

        .open .bar-mid {
            transform: scale(0);
        }

        .open .bar-bot {
            transform: translateY(-9px) rotate(-135deg);
        }

        nav {
            background: var(--menu-bg-color);
            border-bottom: var(--menu-border);
            border-inline-end: var(--menu-border);
            border-end-end-radius: 10px;
            box-sizing: border-box;
            inset-inline-start: 0;
            max-height: calc(100% - var(--header-height));
            max-width: 90vw;
            min-width: var(--menu-width);
            overflow: auto;
            padding: 0.25rem;
            position: fixed;
            top: var(--header-height);
            transition: transform 0.2s ease-in-out;
            z-index: 10;
        }

        /* Nothing in it gets the focus while it's closed. */
        .closed {
            transform: translateX(calc(-100% * var(--forward)));
            visibility: hidden;
        }

        @media (max-width: 600px) {
            :host {
                display: block;
            }
        }
    `,template:R`
        <div
            class="wrapper"
            @click.outside="close()"
            @keydown.escape="closeWithKey()"
        >
            <button
                #ref="button"
                class="{{open ? 'open' : ''}}"
                aria-controls="flyout"
                aria-expanded="{{open ? 'true' : 'false'}}"
                aria-label="{{text('menu.title')}}"
                @click="toggle()"
            >
                <span class="bar bar-top"></span>
                <span class="bar bar-mid"></span>
                <span class="bar bar-bot"></span>
            </button>
            <nav
                id="flyout"
                class="{{open ? '' : 'closed'}}"
                aria-label="{{text('menu.title')}}"
                @click="close()"
            >
                <menu-items></menu-items>
            </nav>
        </div>
    `})],Lh);var $h=class extends ${constructor(...e){super(...e),this.band="",this.chart=null,this.cross="",this.danger="",this.description="",this.format=i=>String(i),this.fromText="",this.high="",this.isActive=!1,this.label="",this.last="",this.line="",this.low="",this.readout="",this.selected=null,this.svg=null,this.toText="",this.warning="",this.where=({time:i})=>xt(i),this.je=null}onChange(e){const{chart:i,format:r}=this;e==="selected"&&(this.je=this.selected,this.Ri()),e==="chart"&&(this.band=i?.band||"",this.line=i?.line||"",this.danger=i?.danger||"",this.warning=i?.warning||"",this.high=i?r(i.high):"",this.low=i?r(i.low):"",this.description=i?`${this.text("chart.description",{highest:r(i.highest),label:this.label,last:this.last,lowest:r(i.lowest)})} ${this.qc(i)}`.trim():this.label,this.Ri())}key(e){const i={ArrowLeft:-1,ArrowRight:1}[e.key],r=this.chart?.points||[];if(i&&r.length){e.preventDefault();const s=this.dl(),n=s?r.indexOf(s)+i:r.length-1;this.Vn(r[Math.max(0,Math.min(r.length-1,n))].time)}}leave(){this.Vn(null)}point(e){const i=this.svg?.getBoundingClientRect(),r=this.chart?.points||[];if(i?.width&&r.length){const s=(e.clientX-i.left)/i.width*300;this.Vn(r.reduce((n,a)=>Math.abs(a.x-s)<Math.abs(n.x-s)?a:n).time)}}Vn(e){this.isActive=e!==null,this.je=e,this.Ri(),qt(this,"pick",e)}dl(){const e=this.je,i=this.chart?.points||[];return e===null||!i.length?null:i.reduce((r,s)=>Math.abs(s.time-e)<Math.abs(r.time-e)?s:r)}qc(e){const i=[e.highest,e.lowest].map(s=>Ch(e,s)),r=i.includes("danger")?"danger":i.find(s=>s);return r?this.text(`chart.${r}Reached`):""}jc(e){return e?`⚠ ${this.text(`chart.${e}`)}`:""}Ri(){const e=this.dl();this.cross=e?`M${e.x} 0V80`:"",this.readout=e?[this.format(e.average),this.where(e),this.jc(Ch(this.chart,e.average))].filter(i=>i).join(", "):""}};$h=I([O("history-chart",{prop:["format","label","last","fromText","toText","where","selected","chart"],style:_`
        :host {
            display: block;
        }

        .plot {
            position: relative;
        }

        svg {
            border-bottom: 1px solid var(--grid);
            display: block;
            height: 90px;
            touch-action: pan-y;
            width: 100%;
        }

        .line {
            fill: none;
            stroke: var(--chart);
            stroke-linecap: round;
            stroke-linejoin: round;
            stroke-width: 2px;
            vector-effect: non-scaling-stroke;
        }

        .band {
            fill: var(--chart);
            opacity: 0.35;
        }

        .danger,
        .warning {
            fill: var(--danger);
            opacity: 0.45;
        }

        .warning {
            fill: light-dark(#ffc400, #ffb020);
            opacity: 0.4;
        }

        .cross {
            stroke: var(--muted);
            stroke-width: 1px;
            vector-effect: non-scaling-stroke;
        }

        .axis {
            color: var(--muted);
            display: flex;
            font-size: 0.8em;
            justify-content: space-between;
        }

        .high,
        .low {
            background-color: var(--chart-label-bg);
            color: var(--muted);
            font-size: 0.8em;
            left: 0;
            line-height: 1.2;
            pointer-events: none;
            position: absolute;
        }

        .high {
            top: 0;
        }

        .low {
            bottom: 2px;
        }
    `,template:R`
        <!-- Time goes from left to right in every language. -->
        <div class="plot" dir="ltr">
            <svg
                viewBox="${"0 0 300 80"}"
                preserveAspectRatio="none"
                role="img"
                tabindex="0"
                aria-label="{{description}}"
                #ref="svg"
                @pointermove="point($event)"
                @pointerdown="point($event)"
                @pointerleave="leave()"
                @blur="leave()"
                @keydown="key($event)"
            >
                <path class="warning" d="{{warning}}"></path>
                <path class="danger" d="{{danger}}"></path>
                <path class="band" d="{{band}}"></path>
                <path class="line" d="{{line}}"></path>
                <path class="cross" d="{{cross}}"></path>
            </svg>
            <span class="high">{{high}}</span>
            <span class="low">{{low}}</span>
        </div>
        <div class="axis" dir="ltr">
            <span dir="auto">{{fromText}}</span>
            <span aria-live="{{isActive ? 'polite' : 'off'}}" dir="auto"
                >{{readout}}</span
            >
            <span dir="auto">{{toText}}</span>
        </div>
    `})],$h);var Dh=class{constructor(){this.T=u(dt),this.id=""}onViewInit(){const{host:e,root:i}=this[Y];if(i){i.innerHTML=this.T.get(this.id);const r=this.T.languageOf(this.id);r!==this.T.language&&(e.setAttribute("lang",r),e.setAttribute("dir",ve[r].dir))}}};Dh=I([O("i18n-html",{attr:["id"],template:""})],Dh);var Fh=class{constructor(){this.T=u(dt),this.id="",this.value=""}onChange(){this.value=this.T.get(this.id)}};Fh=I([O("i18n-label",{attr:["id"],template:R`{{value}}`})],Fh);var An="auto",Jk=300,Uh=class extends ${constructor(){super(),this.isLoading=!1,this.m=0,this.Ae=u(dt),this.rt=u(je);const e=this.Ae;this.isForeign=e.language!==$e,this.isMissing=!e.isLoaded(),this.selected=e.chosen()??An,this.items=[{id:An,lang:e.languageOf("language.auto"),name:this.text("language.auto",{name:ve[e.browserLanguage()].name})},...Object.entries(ve).map(([i,{name:r}])=>({id:i,lang:i,name:r}))]}async choose(e){await this.it(e.value)||(e.value=this.selected)}onDestroy(){super.onDestroy(),this.Ae.cancel(),clearTimeout(this.ut)}async retry(){await this.it(this.selected)}async it(e){const i=this.m+=1;clearTimeout(this.ut),this.ut=setTimeout(()=>this.isLoading=!0,Jk);const r=await this.Ae.choose(e===An?null:e);return i===this.m&&(clearTimeout(this.ut),this.isLoading=!1),r||this.rt.popI18n("language.failed"),r}};Uh=I([O("language-choice",{style:_`
        :host {
            display: block;
        }

        label {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            font-weight: bold;
            gap: 0.25rem 0.5rem;
        }

        select {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            font: inherit;
            max-width: 100%;
            min-height: 44px;
            padding: 0 0.4rem;
        }
    `,template:R`
        <label
            ><span
                ><span aria-hidden="true">🌐</span> {{text('language.title')}}
                <span *if="isForeign" lang="en">(Language)</span></span
            >
            <select @change="choose($event.target)">
                <option
                    *for="item of items track item.id"
                    value="{{item.id}}"
                    lang="{{item.lang}}"
                    .selected="item.id === selected"
                >
                    {{item.name}}
                </option>
            </select>
        </label>
        <!-- Always there, because a new one may not be announced. -->
        <div role="status">
            <span *if="isLoading">{{text('language.loading')}}</span>
        </div>
        <div *if="isMissing && !isLoading">
            <p>⚠ {{text('language.failed')}}</p>
            <button @click="retry()">{{text('action.tryAgain')}}</button>
        </div>
    `})],Uh);var Bh=class extends ${constructor(){super(),this.direction="",this.language="",this.note="",this.terms=null,this.Ae=u(dt),this.isForeign=this.Ae.language!==$e,this.hasTranslation=this.Ae.terms()!==null,this.isEnglish=!this.hasTranslation}onViewInit(){this.d()}toggle(){this.isEnglish=!this.isEnglish,this.d()}d(){const e=this.isEnglish?null:this.Ae.terms();this.language=e===null?$e:this.Ae.language,this.note=this.isEnglish?this.hasTranslation?"welcome.termsOriginal":"welcome.termsEnglish":"welcome.termsTranslated",this.direction=ve[this.language].dir,this.terms&&(this.terms.innerHTML=e??li["welcome.termsOfUseHtml"])}};Bh=I([O("terms-text",{style:_`
        :host {
            display: block;
        }

        p {
            margin: 0.5rem 0;
        }
    `,template:R`
        <p *if="isForeign">{{text(note)}}</p>
        <button *if="hasTranslation" @click="toggle()">
            {{text(isEnglish ? 'welcome.termsShowTranslation' :
            'welcome.termsShowEnglish')}}
        </button>
        <div #ref="terms" lang="{{language}}" dir="{{direction}}"></div>
    `})],Bh);var Zk=2500;var sp=new Date(2026,11,28,22,58,58),Vh=class extends ${constructor(){super(),this.hint="",this.label="",this.shown=[],this.wideMark=88,this.wideTime=xt(sp),this.u=u(ki),this.G=this.u.snapshot().lastSet,this.l(this.u.state(),({lastSet:e})=>{if(e!==this.G&&(this.G=e,clearTimeout(this.ut),this.shown=[],e)){const{mark:i,time:r}=e;this.shown=[{id:i,time:xt(r)}],this.ut=setTimeout(()=>this.shown=[],Zk)}})}onDestroy(){super.onDestroy(),clearTimeout(this.ut)}};Vh=I([O("mark-label",{prop:["hint","label"],style:_`
        :host {
            display: grid;
            line-height: 1.2;
            min-width: 0;
            overflow-wrap: anywhere;
            /* The press belongs to the button. There is no click when it starts
               on something that is gone before the finger goes up. */
            pointer-events: none;
        }

        .label,
        .size,
        .set {
            align-content: center;
            display: grid;
            grid-area: 1 / 1;
            justify-items: center;
            text-align: center;
        }

        .size {
            visibility: hidden;
        }

        /* Also over the border of the button */
        .set {
            background-color: var(--ok-bg);
            border: 3px solid var(--fg-color);
            border-radius: 0.5rem;
            color: var(--fg-color);
            inset: -1px;
            position: absolute;
        }

        /* Around the whole page, to see it from a distance. It doesn't blink. */
        .edge {
            border: 10px solid light-dark(#1b8a2a, #4cd964);
            inset: 0;
            position: fixed;
            z-index: 30;
        }

        .time {
            font-size: 0.8em;
            font-variant-numeric: tabular-nums;
        }

        .key {
            display: none;
            font-size: 0.7em;
            font-weight: normal;
        }

        /* A phone on its side has no space for it. */
        @media (hover: hover) and (min-height: 501px) {
            .key {
                display: block;
            }
        }

        /* Each mark has a new element, so this starts again. */
        @media (prefers-reduced-motion: no-preference) {
            .set {
                animation: markSet 500ms ease-out;
            }
        }

        @keyframes markSet {
            from {
                background-color: var(--bg-color);
                transform: scale(0.9);
            }
        }
    `,template:R`
        <span class="label"
            ><span>{{label}}</span
            ><span *if="hint" class="key" aria-hidden="true"
                >{{hint}}</span
            ></span
        >
        <span class="size" aria-hidden="true"
            ><span>✓ {{text('capture.markTitle', {mark: wideMark})}}</span
            ><span class="time">{{wideTime}}</span></span
        >
        <span *for="mark of shown track mark.id" class="set" aria-hidden="true"
            ><span>✓ {{text('capture.markTitle', {mark: mark.id})}}</span
            ><span class="time">{{mark.time}}</span></span
        >
        <span *if="shown.length" class="edge" aria-hidden="true"></span>
    `})],Vh);var t1=[{href:"/connect",label:"menu.connect"},{href:"/controller",label:"menu.controller"},{href:"/ride",label:"menu.ride"},{href:"/capture",label:"menu.capture"},{href:"/settings",icon:"🌐",label:"menu.settings"},{href:"/about",label:"menu.about"}],Hh=class{constructor(){this.items=t1,this.path=location.pathname,this.ul=e=>{this.path=e.detail}}onInit(){document.body.addEventListener("routeChange",this.ul)}onDestroy(){document.body.removeEventListener("routeChange",this.ul)}};Hh=I([O("menu-items",{style:_`
        a {
            align-items: center;
            border-radius: var(--radius);
            color: var(--fg-color);
            display: flex;
            font-size: 1.1em;
            margin: 0.25rem;
            min-height: 44px;
            padding: 0 0.5em;
        }

        a:hover {
            background-color: var(--hover-background-color);
        }

        [aria-current] {
            background-color: var(--active-background-color);
            box-shadow: inset calc(3px * var(--forward)) 0 var(--link-color);
            font-weight: bold;
        }
    `,template:R`
        <a
            *for="item of items track item.href"
            href="{{item.href}}"
            aria-current="{{item.href === path ? 'page' : null}}"
            ><span
                ><i18n-label id="{{item.label}}"></i18n-label>
                <span *if="item.icon" aria-hidden="true"
                    >{{item.icon}}</span
                ></span
            ></a
        >
    `})],Hh);var Wh=class extends ${constructor(...e){super(...e),this.notices=[],this.page="",this.It=u(ys),this.Vt=u(We),this.c=u(X),this.dt=u(lr),this.ce=u(lo),this.i=u(J),this.ze=u(ho),this.o=u(Xe)}onInit(){this.l(pt([this.Vt.state(),u(Xt).activeFaults(),this.i.state(),this.c.status(),this.ze.selected(),this.o.state(),this.It.hint(),this.ce.error()]),([{cancelled:e,error:i,waiting:r,way:s},n,a,o,l,{phase:h,task:c,unreadable:d},p,f])=>{const g=Xk({bluetooth:s==="bluetooth"&&!this.It.isBridge,bridge:p,isBridge:this.It.isBridge,canReconnect:!!s,canRestartAdapter:this.page!=="connect"&&this.ce.hasAdapter,cancelled:e,closing:r,connectError:i,faults:n.map(T=>Ns(T,this.s)),restartError:f,settings:a,showsLocked:this.page==="write"||this.page===""&&l!=="dashboard",showsSettings:this.page==="",status:o,tab:l,write:this.page==="write"?null:h==="idle"||h==="comparing"?c==="problem"||!d?c:"unreadable":"running"},this.s),w=!!c&&["learning","memory","problem"].includes(c),k=({id:T})=>T!=="faults"&&(T!=="write"||w),b=T=>{switch(this.page){case"ride":return T.id==="bridge"||T.id==="write"&&w;case"remote":case"unlock":return k(T);case"firmware":return T.id!=="noAnswer"&&k(T);case"write":return T.id!=="restart";default:return!0}};this.notices=g.filter(b)})}act(e){({cancel:()=>this.Vt.cancel(),closeFile:()=>this.i.closeFile(),connect:()=>history.pushState({},"","/connect"),moveChannel:()=>{this.dt.selectUsualChannel(this.o.source().had),history.pushState({},"","/write")},reconnect:()=>this.Vt.reconnect(),restartAdapter:()=>this.ce.restartAdapter(),showFaults:()=>this.ze.select("dashboard"),showUnlock:()=>history.pushState({},"","/unlock"),showWrite:()=>history.pushState({},"","/write"),showVehicle:()=>this.i.showVehicle(),tryAgain:()=>this.c.search()})[e]()}close(e){e==="error"?this.c.clearError():e==="restart"?this.ce.clearError():e==="edits"?this.i.clearEditsNews():e==="keptEdits"?this.i.clearKeptEdits():e==="fileError"?this.i.clearFileError():this.Vt.clear()}};Wh=I([O("page-notices",{attr:["page"],style:_`
        :host {
            display: block;
        }

        .notice {
            align-items: center;
            border-inline-start: 6px solid var(--muted);
            display: flex;
            flex-wrap: wrap;
            gap: 0 0.5rem;
            padding: 0.125rem 0.25rem 0.125rem 0.5rem;
        }

        .info {
            background-color: var(--info-bg);
        }

        .warning {
            background-color: var(--warning-bg);
            border-inline-start-color: var(--warning);
        }

        .error {
            background-color: var(--danger-bg);
            border-inline-start-color: var(--danger);
        }

        .text {
            flex: 1 1 10rem;
            min-width: 0;
            overflow-wrap: anywhere;
            padding: 0.25rem 0;
        }

        .close {
            background: none;
            border-color: transparent;
            padding: 0;
        }
    `,template:R`
        <div
            *for="notice of notices track notice.id"
            class="notice {{notice.level}}"
            role="{{notice.level === 'info' ? 'status' : 'alert'}}"
        >
            <span class="text">{{notice.text}}</span>
            <button *if="notice.action" @click="act(notice.action)">
                {{text('action.' + notice.action)}}
            </button>
            <button *if="notice.other" @click="act(notice.other)">
                {{text('action.' + notice.other)}}
            </button>
            <button
                *if="notice.closable"
                class="close"
                aria-label="{{text('action.close')}}"
                @click="close(notice.id)"
            >
                ✕
            </button>
        </div>
    `})],Wh);var Gh=class{constructor(){this.id=""}};Gh=I([O("page-title",{attr:["id"],style:_`
        h1 {
            font-size: 1.5em;
            margin: 0 0 0.5rem;
        }
    `,template:R`<h1><i18n-label id="{{id}}"></i18n-label></h1>`})],Gh);var np=class{constructor(){this.ds=null}listenForEvents(){window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),this.ds=t,this.Hn()})}triggerSavedEvent(){this.ds&&(this.ds.prompt(),this.ds=null)}Hn(){document.body.appendChild(document.createElement("install-pwa"))}},qh=class{constructor(){this.zc=u(np)}onViewInit(){this.vr("show")}install(){this.zc.triggerSavedEvent(),this.vr("hide")}vr(e){this.drawer&&this.drawer[e]()}};qh=I([O("install-pwa",{style:_`
        .icon {
            display: block;
            width: 3em;
            height: 3em;
        }

        .install-text {
            flex: 1 1 7rem;
            padding: 0 0.3em;
        }
    `,template:R`
        <bottom-drawer #ref="drawer">
            <img class="icon" src="/pwa-64x64.png" alt="" />
            <div class="install-text">
                <i18n-label id="installPwa.message"></i18n-label>
            </div>
            <div class="install-button">
                <button @click="install()">
                    <i18n-label id="installPwa.action"></i18n-label>
                </button>
            </div>
        </bottom-drawer>
    `})],qh);var ap=class{constructor(){this.reason=null,this.Si=u(uo),this.xe=u(zu),this.gi=u(Su),this.u=u(ki),this.f=u(he),this.i=u(J),this.o=u(Xe),this.Qt=null,this.pl=t=>{t.preventDefault(),t.returnValue=!0}}listenForEvents(){pt([this.i.state(),this.u.state(),this.f.state(),this.o.state(),this.xe.state(),this.gi.state()]).subscribe(([t,e,i,{phase:r},s,n])=>{const a=eu(t)?"edits":null,o=Be(e)||Wi(i)?"recording":a,l=Qa(n)?"installing":o,h=r==="idle"?l:"writing";this.reason=ju(s)||co(s.result)?"firmware":h,this.reason?this.Qt||(this.Qt=this.Si.begin(),window.addEventListener("beforeunload",this.pl)):(this.Qt?.(),this.Qt=null,window.removeEventListener("beforeunload",this.pl))})}},jh=!1,e1=!1;function i1(t={}){const{immediate:e=!1,onNeedReload:i,onNeedRefresh:r,onOfflineReady:s,onRegistered:n,onRegisteredSW:a,onRegisterError:o}=t;let l,h,c;const d=async(f=!0)=>{await h,jh||c?.()};async function p(){if("serviceWorker"in navigator){if(l=await Ct(async()=>{const{Workbox:f}=await import("./workbox-window.prod.es5-Dxeuga9-.js");return{Workbox:f}},[]).then(({Workbox:f})=>new f("/sw.js",{scope:"/",type:"classic"})).catch(f=>{o?.(f)}),!l)return;if(c=()=>{l?.messageSkipWaiting()},!e1)if(jh)l.addEventListener("activated",f=>{(f.isUpdate||f.isExternal)&&(i?i():window.location.reload())}),l.addEventListener("installed",f=>{f.isUpdate||s?.()});else{let f=!1;const g=()=>{f=!0,l?.addEventListener("controlling",w=>{w.isUpdate&&(i?i():window.location.reload())}),r?.()};l.addEventListener("installed",w=>{typeof w.isUpdate>"u"?typeof w.isExternal<"u"&&w.isExternal?g():!f&&s?.():w.isUpdate||s?.()}),l.addEventListener("waiting",g)}l.register({immediate:e}).then(f=>{a?a("/sw.js",f):n?.(f)}).catch(f=>{o?.(f)})}}return h=p(),d}function r1(t,e={}){const i=e.intervalMs??36e5,r=e.minimumGapMs??9e5,s=e.document??document;let n=Date.now();const a=()=>{const h=typeof navigator<"u"&&navigator.onLine===!1;t.installing||h||(n=Date.now(),t.update().catch(()=>{}))},o=()=>{s.visibilityState==="visible"&&Date.now()-n>=r&&a()},l=setInterval(a,i);return s.addEventListener("visibilitychange",o),()=>{clearInterval(l),s.removeEventListener("visibilitychange",o)}}var op=class{constructor(){this.Si=u(uo),this.ft=u(Ku),this.fl=null}listenForEvents(){window.location.hostname==="localhost"||window.location.protocol==="http:"||(this.fl=i1({onNeedRefresh:()=>{this.Hn()},onNeedReload:()=>{this.Si.whenIdle(()=>window.location.reload())},onRegisteredSW:(t,e)=>{e&&r1(e)}}))}performUpdate(){const t=this.fl;t&&this.Si.whenIdle(()=>{t()})}Hn(){const t=this.ft.state().pipe(jt(po));t.pipe(Mn(e=>!e)).subscribe(()=>{const e=document.createElement("update-pwa");document.body.appendChild(e),t.pipe(Mn(i=>i)).subscribe(()=>e.remove())})}},zh=class{constructor(){this.rt=u(je),this.Kc=u(ap),this.Yc=u(op)}onViewInit(){this.drawer&&this.drawer.show()}reload(){this.Yc.performUpdate(),this.vr("hide");const{reason:e}=this.Kc;e&&this.rt.popI18n(`updatePwa.waiting.${e}`)}skip(){this.vr("hide")}vr(e){this.drawer&&this.drawer[e]()}};zh=I([O("update-pwa",{style:_`
        .update-text {
            display: flex;
            justify-content: center;
            padding: 0 0.3em;
        }

        /* Long texts and large text go below each other. */
        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            justify-content: space-around;
            margin-top: 0.25rem;
        }

        .drawer {
            width: 100%;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        }
    `,template:R`
        <bottom-drawer #ref="drawer">
            <div class="drawer">
                <div class="update-text">
                    <i18n-label id="updatePwa.message"></i18n-label>
                </div>
                <div class="buttons">
                    <button @click="reload()">
                        <i18n-label id="updatePwa.reload"></i18n-label>
                    </button>
                    <button @click="skip()">
                        <i18n-label id="updatePwa.skip"></i18n-label>
                    </button>
                </div>
            </div>
        </bottom-drawer>
    `})],zh);var Rn=({timeStamp:t})=>v()-Math.max(0,Math.round(performance.now()-t)),s1="/capture",n1=6e4,Kh=class extends ${constructor(){super(),this.active=!1,this.announcement="",this.canClose=!1,this.canGoBack=!1,this.canSkip=!1,this.hasScript=!1,this.icon="",this.isWarning=!1,this.label="",this.line="",this.missing="",this.news="",this.place="",this.time="",this.wideNews=this.ml(88,sp),this.Wn=new Map,this.ke=[],this.gl=e=>{this.active&&e.altKey&&!e.ctrlKey&&!e.metaKey&&e.code==="KeyM"&&!e.repeat&&(e.preventDefault(),this.u.markNext(Rn(e)))},this.Pe=0,this.u=u(ki),this.d=()=>{const e=this.u.snapshot(),{failed:i,info:r,lastSet:s,phase:n,result:a}=e;this.active=n==="recording",this.news=this.active&&s?this.ml(s.mark,s.time):"",this.Xc(e.script);const o=this.active?this.nt(e):null,l=this.active||n==="stopping"&&!!r;this.time=l&&r?ft(v()-r.started):"",this.missing=l&&r&&!o?this.Qc(r):"";const{closedCutOff:h}=this.u,c=this.ke.filter(p=>!h.includes(p.id));let d="";if(this.active?d=o??"recording":l?d="stopping":n==="idle"&&location.pathname!==s1&&(i?d=i==="start"?"notStarted":"ended":c.length&&(d=c.some(nu)?"cutOffUsb":"cutOff")),this.canClose=!!d&&!l,this.isWarning=!!d&&!["recording","stopping"].includes(d),this.icon=this.isWarning?"⚠":"●",this.label=d&&this.text(`capture.bar.${d}`),this.label)this.wl(this.missing?`${this.label}. ${this.missing}`:this.label);else if(n==="idle"&&a){const p=a==="stored"&&!r?.frames;this.wl(this.text(p?"capture.result.empty":`capture.announce.${a}`))}else this.Wn.clear(),this.announcement=""},this.l(pt([this.u.state(),this.u.list()]),([e,{unfinished:i}])=>{this.ke=Be(e)?[]:i,this.d()}),this.u.refresh(),document.addEventListener("keydown",this.gl),document.body.addEventListener("routeChange",this.d)}onDestroy(){super.onDestroy(),document.removeEventListener("keydown",this.gl),document.body.removeEventListener("routeChange",this.d)}back(){this.u.scriptBack()}close(){this.u.closedCutOff=this.ke.map(e=>e.id),this.u.clearError(),At()}mark(e){this.u.markNext(e.detail?this.Pe:Rn(e))}press(e){this.Pe=Rn(e)}restart(){const{id:e}=this.u.snapshot().script;this.u.chooseScript(e)}skip(){this.u.scriptSkip()}wl(e){const i=v(),r=this.Wn.get(e)??-1/0,s=[e,this.announcement].includes(this.text("capture.bar.disconnected"));e!==this.announcement&&(s||i-r>=n1?(this.Wn.set(e,i),this.announcement=e):this.announcement="")}nt(e){return e.interrupted?"disconnected":e.busErrors?"errors":e.quiet?e.info?.confirmsFrames&&!e.info.frames?"wrongSpeed":"quiet":e.lowSpace?"space":null}Xc({lines:e,marks:i,next:r}){const s=e[r];this.canGoBack=i.length>0,this.canSkip=!!s,this.hasScript=this.active&&e.length>0,this.place=s?`${r+1} / ${e.length}`:"",this.line=s?"text"in s?s.text:this.text(`capture.line.${s.id}`):this.text("capture.scriptDone")}ml(e,i){return this.text("capture.markSet",{mark:e,time:xt(i)})}Qc(e){const i=e.lost>0||e.lostUnknown>0;return qa(e).length?this.text(i?"capture.bar.lost":"capture.bar.maybe"):""}};Kh=I([O("recording-bar",{style:_`
        :host {
            display: block;
            flex: none;
        }

        .bar {
            align-items: center;
            background-color: var(--info-bg);
            border-top: 2px solid var(--link-color);
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem 0.5rem;
            padding: 0.25rem 0.5rem;
        }

        .text {
            /* With large text, the button goes below instead of cutting words. */
            flex: 999 1 8.5rem;
            line-height: 1.25;
            min-width: 0;
            overflow-wrap: anywhere;
        }

        .state {
            align-items: center;
            color: var(--fg-color);
            display: flex;
            flex-wrap: wrap;
            font-weight: bold;
            gap: 0 0.5rem;
            min-height: 44px;
        }

        .dot {
            color: var(--danger);
        }

        .warning {
            background-color: var(--warning-bg);
            border-top-color: var(--warning);
        }

        .warning .dot {
            color: var(--fg-color);
        }

        .show {
            text-decoration: underline;
        }

        .mark {
            flex: 1 1 50%;
            font-size: 1.3em;
            line-height: 1.2;
            min-height: 72px;
            /* For mark-label */
            position: relative;
            /* A second tap isn't for zooming. */
            touch-action: manipulation;
        }

        .mark:active {
            /* No filter: the edge in mark-label would only be as large as this. */
            background-color: color-mix(in srgb, var(--primary-bg), black 30%);
        }

        /* The space for the text is there before the first mark. */
        .news {
            display: grid;
            font-variant-numeric: tabular-nums;
        }

        /* What to do next. It is read from a distance. */
        .line {
            flex: 1 1 100%;
            font-size: min(1.6em, 9vw);
            font-weight: bold;
            line-height: 1.2;
            /* A very long one scrolls, so that the button stays in view. */
            max-height: 30vh;
            overflow-wrap: anywhere;
            overflow-y: auto;
        }

        .place {
            color: var(--muted);
            font-size: 0.6em;
            font-variant-numeric: tabular-nums;
        }

        .steps {
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem;
        }

        .news > * {
            grid-area: 1 / 1;
        }

        .size {
            visibility: hidden;
        }

        /* A phone on its side */
        @media (max-height: 500px) and (orientation: landscape) {
            .line {
                font-size: 1.3em;
            }

            .text {
                align-items: center;
                display: flex;
                flex-wrap: wrap;
                gap: 0 0.75rem;
            }

            /* Next to the buttons there is no space for it. */
            .news {
                order: 1;
            }
        }
    `,template:R`
        <div *if="label" class="bar {{isWarning ? 'warning' : ''}}">
            <div *if="hasScript" class="line" role="status">
                <span class="place">{{place}}</span> {{line}}
            </div>
            <div class="text">
                <a class="state" href="/capture"
                    ><span
                        ><span class="dot" aria-hidden="true">{{icon}}</span>
                        {{label}}</span
                    ><span *if="time">{{time}}</span
                    ><span *if="missing">⚠ {{missing}}</span
                    ><span *if="canClose" class="show"
                        >{{text('capture.bar.show')}}</span
                    ></a
                >
                <div class="news">
                    <span *if="active" class="size" aria-hidden="true"
                        >{{wideNews}}</span
                    >
                    <div role="status">{{news}}</div>
                </div>
                <div *if="hasScript" class="steps">
                    <button .disabled="!canGoBack" @click="back()">
                        {{text('capture.back')}}
                    </button>
                    <button *if="canSkip" @click="skip()">
                        {{text('capture.skip')}}
                    </button>
                    <button *if="!canSkip" @click="restart()">
                        {{text('capture.scriptAgain')}}
                    </button>
                </div>
            </div>
            <button
                *if="active"
                class="primary mark"
                aria-keyshortcuts="Alt+M"
                @pointerdown="press($event)"
                @click="mark($event)"
            >
                <mark-label
                    .label="text('capture.mark')"
                    .hint="text('capture.markKey')"
                ></mark-label>
            </button>
            <button *if="canClose" @click="close()">
                {{text('action.close')}}
            </button>
        </div>
        <div class="visually-hidden" role="status">{{announcement}}</div>
    `})],Kh);var Yh=class extends ${constructor(){super(),this.isProblem=!1,this.label="",this.time="",this.f=u(he),this.l(pt([this.f.state(),this.f.list(),this.f.controls]),([{error:e,info:i},r,s])=>{let n="";e?n="ride.bar.problem":i?n="ride.bar":es(r).length&&(n="ride.bar.cutOff"),this.isProblem=!!e||!i,this.time=i?ft(v()-i.started):"",this.label=n&&!s?this.text(n):""}),this.f.refresh()}show(){this.f.controlsWanted.next()}};Yh=I([O("ride-bar",{style:_`
        :host {
            display: block;
            flex: none;
        }

        a {
            align-items: center;
            background-color: var(--info-bg);
            border-top: 2px solid var(--link-color);
            color: var(--fg-color);
            display: flex;
            flex-wrap: wrap;
            font-weight: bold;
            gap: 0 0.5rem;
            min-height: 44px;
            padding: 0 0.5rem;
        }

        .problem {
            background-color: var(--warning-bg);
            border-top-color: var(--warning);
        }

        .dot {
            color: var(--danger);
        }

        .show {
            text-decoration: underline;
        }
    `,template:R`
        <a
            *if="label"
            class="{{isProblem ? 'problem' : ''}}"
            href="/ride"
            @click="show()"
            ><span
                ><span class="dot" aria-hidden="true"
                    >{{isProblem ? '⚠' : '●'}}</span
                >
                {{label}}</span
            ><span *if="time">{{time}}</span
            ><span class="show">{{text('capture.bar.show')}}</span></a
        >
    `})],Yh);var mo="-",a1=100,o1=30,l1=10,lp=({frames:t=0,messages:e=0,rows:i})=>Math.max(1e5,i*a1+e*o1+t*l1),ta=(t,e=t!==null&&t<100?1:0)=>t===null?mo:kt(Pt(t,e),"Wh"),Ki=({started:t},e)=>e("ride.title",{date:Pi(t),time:be(t)}),hp=({ended:t,saved:e,started:i})=>ft((t??e)-i),cp=(t,e,{speedUnit:i,text:r})=>({details:[hp(t),t.distance===null?r(t.fixes?"ride.distanceUnknown":"ride.noGps"):wt(t.distance,Dt[i].distance,1),t.positive===null?r(t.rows>t.fixes?"ride.energyUnknown":"ride.noController"):ta(t.positive),fi(lp(t),r),...t.imported?[r("ride.imported")]:[],...t.unfinished?[r("ride.cutOff")]:[]].join(", "),id:t.id,inOtherTab:e,note:t.note,title:Ki(t,r)}),dp=(t,e)=>[`${Ki(t,e.text)}, ${cp(t,!1,e).details}`,...t.exported?[]:[e.text("ride.notExported")]].join(". "),h1=(t,e,i)=>{const r=fi(t.reduce((s,n)=>s+lp(n),0),i);return e===null?i("ride.spaceUnknown",{used:r}):i("ride.space",{left:fi(e,i),used:r})},up=({events:t,fixes:e,info:i,samples:r},{distance:s,distanceTime:n,energyTime:a,highestSpeed:o,positive:l},h)=>{const c=(i.ended??i.saved)-i.started,d=g=>g>0&&c-g>1e4,p=(g,w)=>d(w)?[h(g,{all:ft(c),known:ft(w)})]:[],f=new Set([...nr(t).values()].map(g=>g.join()));return[...i.unfinished?[h("ride.warning.cutOff")]:[],...i.hidden?[i.hidden===1?h("ride.warning.hiddenOnce"):h("ride.warning.hidden",{count:i.hidden})]:[],...i.clockJumps?[h("ride.warning.clock")]:[],...p("ride.warning.distance",n),...e.length&&s===null?[h("ride.warning.noDistance")]:[],...s!==null&&o===null?[h("ride.warning.calculated")]:[],...p("ride.warning.energy",a),...r.length&&l===null?[h("ride.warning.noEnergy")]:[],...f.size>1?[h("ride.warning.settings")]:[],...i.leftOut?.includes("hills")&&!Cs(e)?[h("ride.warning.noHills")]:[]]},Ar=(t,e)=>Pt(t/Dt[e].speed.factor,1),pp=({info:t},e,{speedUnit:i,temperatureUnit:r,text:s})=>{const{distance:n,height:a,speed:o}=Dt[i],{distanceTime:l,heat:h,hills:c,perDistance:d,rpmPerSpeed:p}=e,{weight:f}=t,g=(y,N)=>({id:y,label:s(`ride.group.${y}`),numbers:Object.entries(N).map(([S,x])=>({id:S,label:s(`ride.number.${S}`,{distance:n.unit,margin:c1(r),speed:o.unit}),value:x??mo}))}),w=y=>y===void 0?null:kt(Pt(y/n.factor,1),`Wh/${n.unit}`),k=(y,N,S)=>y?s("ride.range",{high:Math.ceil(y.high*N),low:Math.floor(y.low*N),unit:S}):s("ride.tooRough"),b=y=>k(y,a.factor,a.unit),T=y=>f===null?null:k(y,_b(f,1),"Wh"),M=y=>{const{convert:N,unit:S}=As("°C",r);return kt(Pt(N(y),0),S)};return[g("ride",{duration:hp(t),distance:e.distance===null?null:wt(e.distance,n,2),averageSpeed:l?wt(e.distance/(l/1e3),o,1):null,highestSpeed:e.highestSpeed===null?null:wt(e.highestSpeed,o,1)}),g("energy",{positive:ta(e.positive),positivePer:w(d?.positive),negative:ta(e.negative),negativePer:w(d?.negative)}),g("heat",{...Object.fromEntries(h.flatMap(({highest:y,id:N,limit:S,near:x,over:V})=>[[`${N}Highest`,M(y)],[`${N}Limit`,S===null?null:M(S)],[`${N}Near`,x===null?null:ft(x)],[`${N}Over`,V===null?null:ft(V)]]))}),g("rpm",{rpmPerKmh:p&&Ar(p.middle,Hi.KMH),rpmPerMph:p&&Ar(p.middle,Hi.MPH),rpmSpread:p&&ls(`${Ar(p.low,i)} – ${Ar(p.high,i)}`),speedAt:p&&wt(1e3/p.middle,o,1)}),g("hills",{climb:c&&b(c.climb),descent:c&&b(c.descent),lift:c&&T(c.climb),drop:c&&T(c.descent)})].filter(y=>y.numbers.length)},ns=(t,e)=>t==="hills"&&!e.some(i=>i.hills)||t==="rpm"&&!e.some(i=>i.rpmPerSpeed),fp=(t,e,{speedUnit:i,text:r})=>{const{distance:s,height:n}=Dt[i],a=e.flatMap(o=>o.hills??[]);return t==="hills"?ns(t,e)?r("ride.help.hillsMissing"):r("ride.help.hills",{threshold:wt(Math.max(...a.map(o=>o.threshold)),n)}):t==="rpm"?r(ns(t,e)?"ride.help.rpmMissing":"ride.help.rpm"):t==="ride"?"":r(`ride.help.${t}`,{distance:s.unit})},c1=t=>t===di.FAHRENHEIT?kt(`${90/5}`,"°F"):kt("10","°C"),d1=["power","rpm","controllerTemp","motorTemp","current","voltage","batteryLevel"],Yi=({info:t},{distance:e},i)=>i==="time"?(t.ended??t.saved)-t.started:e??0,mp=(t,e,i,{speedUnit:r,temperatureUnit:s,text:n},a)=>{const{fixes:o,info:l,samples:h}=t,{height:c,speed:d}=Dt[r],p=a?.length??Yi(t,e,i),f=i==="time"?l.started:0,g=y=>i==="time"?void 0:Wb(y.map(N=>N.time),o,e),w=[...nr(t.events).values()],k=g(h),b=g(o),T=o.find(y=>y.altitude!==null)?.altitude??0,M=(y,N,S,x,V,P)=>{const C=rp(N,S,f,f+p,{places:V,scale:a?.scales[y],zones:P});return{chart:C,format:x,id:y,label:n(`metric.${y}`),last:C?x(C.points[C.points.length-1].average):mo}};return[M("gpsSpeed",o,{minRange:5,value:Bi},y=>wt(y,d,1),b),...d1.map(y=>{const N=pi.find(S=>S.id===y);return M(y,h,N,_s(N,s),k,db(y,w))}),M("elevation",o,{minRange:20,value:({altitude:y})=>y===null?null:y-T},y=>wt(y,c),b)].filter(y=>y.chart)},u1=(t,e)=>{const i={};for(const{chart:r,id:s}of t.flat()){const{high:n,low:a}=i[s]??r;i[s]={high:Math.max(n,r.high),low:Math.min(a,r.low)}}return{length:Math.max(...e),scales:i}},gp=({info:t},e,i,{speedUnit:r})=>({time:s,x:n})=>e==="time"?`${ft(s-t.started)} (${xt(s)})`:wt(n/300*i,Dt[r].distance,2),Xh=class extends ${constructor(){super(),this.axes=[],this.axis="time",this.changes=[],this.compareHelp=`${this.text("ride.compareFair")} ${this.text("ride.compareMissing")}`,this.charts=[],this.error="",this.fromText="",this.groups=[],this.rides=[],this.settingsText="",this.titles=[],this.toText="",this.wheres={},this.S=[],this.vl=[this.text("ride.first"),this.text("ride.second")],this.f=u(he);const e=u(Z);this.mt={speedUnit:e.speedUnit(),temperatureUnit:e.temperatureUnit(),text:this.s},this.l(this.f.state(),({error:i})=>{this.error=i??""})}onChange(e){e==="rides"&&this.rides.length&&this.it()}back(){this.f.clearError(),qt(this,"back")}chooseAxis(e){this.axis=e,this.br()}br(){const{axis:e}=this,{distance:i}=Dt[this.mt.speedUnit],r=a=>this.S.map(({analysis:o,ride:l})=>mp(l,o,e,this.mt,a)),s=u1(r(),this.S.map(a=>Yi(a.ride,a.analysis,e))),n=r(s);this.fromText=e==="time"?ft(0):wt(0,i),this.toText=e==="time"?ft(s.length):wt(s.length,i,1),this.wheres=Object.fromEntries(this.S.map(({ride:a},o)=>[o,gp(a,e,s.length,this.mt)])),this.charts=n[0].flatMap(a=>{const o=n[1].find(l=>l.id===a.id);return o?[{charts:[a,o].map(({chart:l,last:h},c)=>({chart:l,id:`${c}`,label:this.vl[c],last:h})),format:a.format,id:a.id,label:a.label}]:[]})}async it(){const e=[];for(const i of this.rides){const r=await this.f.load(i);if(!r)return;e.push(r)}e.sort((i,r)=>i.info.started-r.info.started),this.S=e.map(i=>({analysis:Rs(i),ride:i})),this.axes=["time","distance"].filter(i=>this.S.every(r=>Yi(r.ride,r.analysis,i)>0)).map(i=>({id:i,label:this.text(`ride.axis.${i}`)})),this.Ye(),this.Jc(),this.br(),this.titles=this.S.map(({analysis:i,ride:r},s)=>({id:`${s}`,label:this.vl[s],text:[Ki(r.info,this.s),r.info.note].filter(Boolean).join(", "),warnings:up(r,i,this.s)})),setTimeout(()=>this.heading?.focus())}Ye(){const e=this.S.map(({analysis:r,ride:s})=>pp(s,r,this.mt)),i=[...new Set(e.flat().map(r=>r.id))];this.groups=i.map(r=>{const s=e.map(a=>a.find(o=>o.id===r)),n=s.find(a=>a);return{help:fp(r,this.S.map(a=>a.analysis),this.mt),id:r,label:n.label,lacksData:ns(r,this.S.map(a=>a.analysis)),rows:n.numbers.map(a=>{const[o,l]=s.map(h=>h?.numbers.find(c=>c.id===a.id)?.value??"-");return{first:o,id:a.id,label:a.label,second:l}})}})}Jc(){const[e,i]=this.S.map(({ride:r})=>[...nr(r.events).values()][0]);if(!e||!i){this.settingsText=this.text("ride.settingsUnknown");return}this.changes=Is({current:i,entries:{},original:e},this.mt.temperatureUnit,this.s),this.settingsText=this.changes.length?"":this.text("ride.settingsSame")}};Xh=I([O("ride-compare",{prop:["rides"],style:_`
        :host {
            display: block;
        }

        h2 {
            font-size: 1.3em;
            margin: 0.75rem 0 0.25rem;
        }

        h3 {
            font-size: 1.1em;
            margin: 1.25rem 0 0.25rem;
        }

        p {
            margin: 0.25rem 0 0.5rem;
        }

        .text {
            max-width: 45rem;
        }

        .notice {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            padding: 0.25rem 0.5rem;
        }

        .error {
            background-color: var(--danger-bg);
            border-inline-start-color: var(--danger);
        }

        /* Large text on a small phone scrolls instead of cutting words. */
        .table {
            overflow-wrap: normal;
            overflow-x: auto;
        }

        table {
            border-collapse: collapse;
            font-variant-numeric: tabular-nums;
            max-width: 45rem;
            width: 100%;
        }

        td,
        th {
            border-bottom: var(--table-border);
            padding: 0.25rem 0.4rem 0.25rem 0;
            text-align: start;
            vertical-align: top;
        }

        tbody th {
            font-weight: normal;
        }

        td {
            font-weight: bold;
        }

        .pair {
            display: grid;
            gap: 0.25rem 0.75rem;
            grid-template-columns: repeat(
                auto-fit,
                minmax(min(20rem, 100%), 1fr)
            );
        }
    `,template:R`
        <button @click="back()">{{text('ride.compareBack')}}</button>
        <p *if="error" class="notice error" role="alert">{{error}}</p>
        <p *if="!titles.length && !error" role="status">
            {{text('ride.loading')}}
        </p>
        <div *if="titles.length">
            <h2 #ref="heading" tabindex="-1">{{text('ride.compareTitle')}}</h2>
            <div *for="title of titles track title.id" class="text">
                <b>{{title.label}}:</b> {{title.text}}
                <p
                    *for="warning of title.warnings track warning"
                    class="notice"
                >
                    ⚠ {{title.label}}: {{warning}}
                </p>
            </div>
            <more-help .help="compareHelp"></more-help>
            <h3>{{text('ride.settings')}}</h3>
            <p *if="settingsText">{{settingsText}}</p>
            <div *if="changes.length" class="table">
                <table>
                    <thead>
                        <tr>
                            <th>{{text('ride.value')}}</th>
                            <th>{{text('ride.first')}}</th>
                            <th>{{text('ride.second')}}</th>
                        </tr>
                    </thead>
                    <tbody *for="tab of changes track tab.id">
                        <tr *for="row of tab.rows track row.id">
                            <th scope="row">{{row.label}}</th>
                            <td>{{row.from}}</td>
                            <td>{{row.to}}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <section *for="group of groups track group.id">
                <h3>{{group.label}}</h3>
                <div class="table">
                    <table>
                        <thead>
                            <tr>
                                <th>{{text('ride.value')}}</th>
                                <th>{{text('ride.first')}}</th>
                                <th>{{text('ride.second')}}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr *for="row of group.rows track row.id">
                                <th scope="row">{{row.label}}</th>
                                <td>{{row.first}}</td>
                                <td>{{row.second}}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p *if="group.lacksData" class="text">{{group.help}}</p>
                <more-help
                    *if="group.help && !group.lacksData"
                    .help="group.help"
                ></more-help>
            </section>
            <h3>{{text('ride.charts')}}</h3>
            <choice-buttons
                *if="axes.length > 1"
                label="{{text('ride.axis')}}"
                .choices="axes"
                .selected="axis"
                @choose="chooseAxis($event.detail)"
            ></choice-buttons>
            <section *for="card of charts track card.id">
                <h3>{{card.label}}</h3>
                <div class="pair">
                    <div *for="part of card.charts track part.id">
                        <b>{{part.label}}</b>
                        <history-chart
                            .format="card.format"
                            .last="part.last"
                            .label="part.label + ', ' + card.label"
                            .from-text="fromText"
                            .to-text="toText"
                            .where="wheres[part.id]"
                            .chart="part.chart"
                        ></history-chart>
                    </div>
                </div>
            </section>
            <more-help .help="text('dashboard.legend')"></more-help>
        </div>
    `})],Xh);var p1=2e4,f1=700,Qh=class extends ${constructor(){super(),this.cutOff=!1,this.error="",this.hint="",this.isAsking=!1,this.isNotice=!1,this.numbers=[],this.phase="idle",this.result="",this.stored=0,this.a=u(Z),this.f=u(he),this.us=!1;const{controls:e}=this.f;e.next(e.value+1),u(ui).check(),this.l(pt([this.f.state(),u(X).status(),u(ui).state()]),([i,{state:r},{signal:s}])=>this.d(i,r,s)),this.l(this.f.list(),i=>{this.cutOff=es(i).length>0,i.all?.some(r=>r.id===this.stored)||(this.stored=0)})}onDestroy(){super.onDestroy(),this.ps();const{controls:e}=this.f;e.next(e.value-1)}ask(){this.isAsking=!0,this.us=!0,this.Zc=setTimeout(()=>this.us=!1,f1),this.ut=setTimeout(()=>{const{activeElement:e}=document,i=!!e&&[this.keepButton,this.storeButton].includes(e);this.keep(i)},p1),setTimeout(()=>{this.keepButton?.focus({preventScroll:!0}),this.question?.scrollIntoView({block:"nearest"})},0)}clearCutOff(){this.f.clearCutOff(),At()}clearError(){this.f.clearError()}keep(e=!0){this.ps(),e&&setTimeout(()=>this.stopButton?.focus(),0)}show(){qt(this,"show",this.stored)}start(){this.result="",this.stored=0,this.f.start()}async stop(){if(this.us)return;this.ps();const e=await this.f.stop();this.stored=e??0,this.f.snapshot().error||(this.result=this.text(e===null?"ride.empty":"ride.stored")),this.resultText?.focus({preventScroll:!0})}ps(){clearTimeout(this.ut),clearTimeout(this.Zc),this.isAsking=!1,this.us=!1}td({info:e},i,r){const s=ct(i),n=r==="good"||r==="weak",a=n||r==="lost"||r==="waiting";return e?.rows&&i!=="live"&&!n?"ride.lost":e&&e.rows>e.fixes&&!s?"ride.lost.controller":r==="checking"?null:s?a?e&&!n?"ride.noSignal":"ride.withGps":"ride.onlyController":a&&(!e||n)?"ride.onlyGps":r==="off"?"ride.nothing":`ride.nothing.${r}`}d(e,i,r){const{error:s,info:n,phase:a}=e,o=this.td(e,i,r);if(this.error=s??"",this.phase=a,this.hint=o?this.text(o):"",this.isNotice=!!o&&/^ride\.(lost|nothing)/.test(o),a!=="recording"&&this.isAsking&&this.ps(),n){const l=Dt[this.a.speedUnit()].distance;this.numbers=[{id:"time",value:ft(v()-n.started)},{id:"distance",value:n.distance===null?"-":wt(n.distance,l,1)},{id:"energy",value:n.positive===null?"-":kt(Pt(n.positive,0),"Wh")}]}}};Qh=I([O("ride-controls",{style:_`
        :host {
            display: block;
        }

        p {
            margin: 0.25rem 0 0.5rem;
        }

        .main {
            font-size: 1.3em;
            min-height: 64px;
            width: 100%;
        }

        .numbers {
            display: grid;
            gap: 0.25rem 0.75rem;
            grid-template-columns: repeat(auto-fit, minmax(6rem, 1fr));
            margin: 0.5rem 0;
        }

        dt {
            color: var(--muted);
        }

        dd {
            font-size: 1.3em;
            font-variant-numeric: tabular-nums;
            font-weight: bold;
            margin: 0;
        }

        .notice {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            margin-bottom: 0.5rem;
            padding: 0.25rem 0.5rem;
        }

        /* The second button is not where a finger just was. */
        .main + p {
            margin: 0.75rem 0;
        }

        .error {
            background-color: var(--danger-bg);
            border-inline-start-color: var(--danger);
        }
    `,template:R`
        <div *if="error" class="notice error">
            <span role="alert">{{error}}</span>
            <div>
                <button @click="clearError()">{{text('action.close')}}</button>
            </div>
        </div>
        <div *if="cutOff" class="notice">
            <span>⚠ {{text('ride.cutOffNews')}}</span>
            <div>
                <button @click="clearCutOff()">{{text('action.close')}}</button>
            </div>
        </div>
        <button *if="phase === 'idle'" class="primary main" @click="start()">
            {{text('ride.start')}}
        </button>
        <button
            *if="phase === 'recording' && !isAsking"
            #ref="stopButton"
            class="main"
            @click="ask()"
        >
            ● {{text('ride.stop')}}
        </button>
        <div
            *if="phase === 'recording' && isAsking"
            #ref="question"
            role="group"
            aria-label="{{text('ride.stopQuestion')}}"
        >
            <button #ref="keepButton" class="main" @click="keep()">
                {{text('ride.keep')}}
            </button>
            <p>{{text('ride.stopQuestion')}}</p>
            <button #ref="storeButton" class="main" @click="stop()">
                {{text('ride.stopStore')}}
            </button>
        </div>
        <p *if="phase === 'stopping'" role="status">
            {{text('ride.stopping')}}
        </p>
        <dl *if="phase === 'recording'" class="numbers">
            <div *for="number of numbers track number.id">
                <dt>{{text('ride.' + number.id)}}</dt>
                <dd>{{number.value}}</dd>
            </div>
        </dl>
        <p #ref="resultText" role="status" tabindex="-1">{{result}}</p>
        <p *if="stored">
            <button @click="show()">{{text('ride.showStored')}}</button>
        </p>
        <p *if="hint" class="{{isNotice ? 'notice' : ''}}">{{hint}}</p>
        <p *if="phase === 'recording'">{{text('ride.keepOpen')}}</p>
    `})],Qh);var Jh=class extends ${constructor(){super(),this.from=0,this.isEmpty=!1,this.isOpening=!1,this.opening="",this.rides=[],this.space="",this.O=u(Qt),this.f=u(he);const e=u(Z),i={speedUnit:e.speedUnit(),temperatureUnit:e.temperatureUnit(),text:this.s};this.l(pt([this.f.list(),this.f.state()]),([{all:r,held:s,space:n},a])=>{const o=(r??[]).filter(l=>!Wi(a)||l.id!==a.info?.id);this.isOpening=a.isOpening,this.opening=a.isOpening?this.text("ride.opening"):"",this.isEmpty=!!r&&!o.length,this.space=o.length?h1(o,n,this.s):"",this.rides=o.map(l=>({...cp(l,s.includes(l.id),i),deleteDetails:dp(l,i)}))}),this.f.refresh()}onViewInit(){if(this.from){const{host:e}=this[Y];(e.querySelector(`#ride-${this.from}`)??this.heading)?.focus()}}async openFile(){const e=await this.O.openRide();e!==null?this.show(e):this.isOpening||this[Y]?.host.scrollIntoView()}async remove(e){await this.f.remove(e),this.heading?.focus()}show(e){qt(this,"show",e)}};Jh=I([O("ride-list",{prop:["from"],style:_`
        :host {
            display: block;
            max-width: 45rem;
        }

        h2 {
            font-size: 1.2em;
            margin: 1rem 0 0.25rem;
        }

        h3 {
            font-size: 1em;
            margin: 0;
        }

        p {
            margin: 0.25rem 0 0.5rem;
        }

        .row {
            border-top: var(--table-border);
            padding: 0.5rem 0;
        }

        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem 0.5rem;
            margin-top: 0.25rem;
        }
    `,template:R`
        <ride-controls></ride-controls>
        <h2 #ref="heading" tabindex="-1">{{text('ride.list')}}</h2>
        <p *if="isEmpty">{{text('ride.none')}}</p>
        <p *if="space">{{space}}</p>
        <div
            *for="item of rides track item.id"
            class="row"
            role="group"
            aria-label="{{item.title}}"
        >
            <h3>{{item.title}}</h3>
            <div *if="item.note">{{item.note}}</div>
            <div>{{item.details}}</div>
            <div *if="item.inOtherTab">{{text('ride.inOtherTab')}}</div>
            <div *if="!item.inOtherTab" class="buttons">
                <button
                    id="ride-{{item.id}}"
                    aria-label="{{text('ride.openNamed', {title: item.title})}}"
                    @click="show(item.id)"
                >
                    {{text('ride.open')}}
                </button>
                <confirm-button
                    label="ride.delete"
                    question="ride.deleteQuestion"
                    action="ride.delete"
                    .details="item.deleteDetails"
                    @confirm="remove(item.id)"
                ></confirm-button>
            </div>
        </div>
        <button .disabled="isOpening" @click="openFile()">
            {{text('ride.openFile')}}
        </button>
        <p role="status">{{opening}}</p>
    `})],Jh);var Rr="speedometer",m1=["rpm","power","controllerTemp","motorTemp"],Zh=class extends ${constructor(){super(),this.accuracy="",this.announcement="",this.derived=!1,this.hasDial=!1,this.numbers=[],this.signal="off",this.signalClass="",this.signalText="",this.speed="",this.c=u(X),this.N=u(ui),this.et=u(Xt),this.bl=!1,this.a=u(Z),this.Gn=Dt[this.a.speedUnit()],this.W=u(Ke),this.unit=this.Gn.speed.unit,this.N.use(Rr),this.l(this.N.state(),e=>this.d(e)),this.l(this.c.live(),()=>this.Ye()),this.l(this.c.status(),()=>this.Ye())}onDestroy(){super.onDestroy(),this.N.release(Rr),this.yl(!1)}turnOff(){this.N.setEnabled(!1),At()}turnOn(){this.N.setEnabled(!0),At()}yl(e){e!==this.bl&&(this.bl=e,e?this.W.request(Rr):this.W.release(Rr))}d({fix:e,signal:i,speed:r}){const s=i==="good"||i==="weak";this.signal=i,this.hasDial=s||["checking","lost","waiting"].includes(i),this.yl(this.hasDial),this.speed=r===null?"–":Pt(r*this.Gn.speed.factor,0),this.accuracy=s&&e?this.text("gps.accuracy",{accuracy:wt(e.accuracy,this.Gn.height)}):"",this.derived=s&&r!==null&&!!e?.derived,this.announcement=this.text(`gps.signal.${s?"good":i}`),this.signalClass=s?i==="weak"?"weak":"":"none",this.signalText=this.text(`gps.signal.${i}`)+(s&&r===null?`. ${this.text("gps.unknownSpeed")}`:"")}Ye(){const e=this.a.temperatureUnit(),{history:i}=this.et;this.numbers=this.et.isLive()?pi.filter(r=>m1.includes(r.id)).map(r=>{const s=i.current(r)?.last;return{id:r.id,label:this.text(`metric.${r.id}`),value:s===void 0?"-":_s(r,e)(s)}}):[]}};Zh=I([O("ride-speedometer",{style:_`
        :host {
            container-type: inline-size;
            display: block;
            margin: 0 auto;
            max-width: 60rem;
        }

        h2 {
            font-size: 1.2em;
            margin: 0.5rem 0 0.25rem;
        }

        .dial {
            text-align: center;
        }

        /* Three digits fit next to each other, also in the largest text. The
           height is the one of the page, without the bars below it. */
        .speed {
            font-size: min(50cqw, 42cqh);
            font-variant-numeric: tabular-nums;
            font-weight: bold;
            line-height: 1;
        }

        .below {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0 0.5rem;
            justify-content: center;
        }

        .unit {
            font-size: min(12cqw, 2.5rem);
            font-weight: bold;
            line-height: 1.1;
        }

        .signal {
            border-radius: 1em;
            margin: 0.25rem 0;
            padding: 0 0.75em;
        }

        .weak {
            background-color: var(--warning-bg);
        }

        .none {
            background-color: var(--danger-bg);
            /* Long words still fit with large text. */
            font-size: min(1.3em, 6.5vw);
            font-weight: bold;
        }

        .numbers {
            display: grid;
            gap: 0.25rem 0.75rem;
            grid-template-columns: repeat(auto-fit, minmax(7.5rem, 1fr));
            margin: 0.5rem 0;
        }

        dt {
            color: var(--muted);
        }

        dd {
            font-size: 1.6em;
            font-variant-numeric: tabular-nums;
            font-weight: bold;
            line-height: 1.2;
            margin: 0;
        }

        p {
            margin: 0.5rem 0;
        }

        /* A phone on its side */
        @media (max-height: 500px) and (min-width: 600px) {
            .screen {
                display: grid;
                gap: 0 1rem;
                grid-template-columns: 1.2fr 1fr;
            }

            /* With the unit below the digits. If that leaves too little, then only
               the digits fit below the tabs. */
            .speed {
                font-size: min(
                    26cqw,
                    max(100cqh - 8.5rem, min(100cqh - 82px, 3rem))
                );
            }
        }
    `,template:R`
        <div *if="signal === 'off'">
            <h2>{{text('gps.title')}}</h2>
            <i18n-html id="gps.explainHtml"></i18n-html>
            <p>
                <button class="primary" @click="turnOn()">
                    {{text('gps.turnOn')}}
                </button>
            </p>
        </div>
        <div class="visually-hidden" role="status">{{announcement}}</div>
        <div class="screen">
            <div *if="signal !== 'off'" class="dial">
                <div *if="hasDial" class="speed">{{speed}}</div>
                <div class="below">
                    <div *if="hasDial" class="unit">{{unit}}</div>
                    <div class="signal {{signalClass}}">
                        <span>{{signalText}}</span>
                        <span *if="accuracy">({{accuracy}})</span>
                    </div>
                </div>
                <p *if="derived">{{text('gps.derived')}}</p>
                <button *if="signal === 'denied'" @click="turnOn()">
                    {{text('gps.retry')}}
                </button>
            </div>
            <div>
                <dl *if="numbers.length" class="numbers">
                    <div *for="number of numbers track number.id">
                        <dt>{{number.label}}</dt>
                        <dd>{{number.value}}</dd>
                    </div>
                </dl>
                <ride-controls></ride-controls>
            </div>
        </div>
        <button
            *if="signal !== 'off' && signal !== 'unsupported'"
            @click="turnOff()"
        >
            {{text('gps.turnOff')}}
        </button>
    `})],Zh);var g1=500,tc=20,ec=5e3,w1=t=>{try{return ws(t,2)}catch{return NaN}},ic=class extends ${constructor(){super(),this.axes=[],this.axis="time",this.chartHelp=`${this.text("dashboard.legend")} ${this.text("ride.chartHelp")}`,this.charts=[],this.deleteDetails="",this.error="",this.fromText="",this.groups=[],this.hasHills=!1,this.hasPlaces=!1,this.isSaving=!1,this.note="",this.other="",this.others=[],this.ride=0,this.places={hills:!1,positions:!1},this.selected=null,this.title="",this.toText="",this.warnings=[],this.weight="",this.weightError="",this.where=i=>"",this.yr=null,this.S=null,this.Bt=null,this.O=u(Qt),this.f=u(he),this.kl=()=>this.storeNote();const e=u(Z);this.mt={speedUnit:e.speedUnit(),temperatureUnit:e.temperatureUnit(),text:this.s},this.weightLabel=this.text("ride.weight",{unit:this.qn().unit}),this.l(this.f.state(),({error:i})=>{this.error=i??""}),this.l(this.f.list(),()=>this.Tl()),window.addEventListener("pagehide",this.kl)}onChange(e){e==="ride"&&this.ride&&this.it()}onDestroy(){this.storeNote(),super.onDestroy(),window.removeEventListener("pagehide",this.kl)}back(){this.f.clearError(),qt(this,"back")}choose(e){this.other=e}chooseAxis(e){this.axis=e,this.br()}compare(){qt(this,"compare",+this.other)}async enterWeight(e){const{factor:i,unit:r}=this.qn(),s=!e.trim(),n=w1(e)/i;if(!s&&!(n>=tc&&n<=ec)){this.weightError=this.text("ride.weightInvalid",{max:Math.floor(ec*i),min:Math.ceil(tc*i),unit:r});return}this.weightError="";const{info:a}=this.S;this.S.info={...a,weight:s?null:n},this.Ye(),await this.f.setWeight(a.id,this.S.info.weight)}include(e,i){this.places={...this.places,[e]:i}}pick(e){this.selected=e}async remove(){this.Bt=null,await this.f.remove(this.ride),this.back()}async save(){this.isSaving=!0;try{await this.storeNote();const{places:e}=this;this.Sl(),await this.O.saveRide(this.ride,e)}finally{this.isSaving=!1}}async storeNote(){clearTimeout(this.cr),this.cr=void 0;const e=this.Bt;this.Bt=null,e!==null&&this.S&&e!==this.S.info.note&&(this.S.info={...this.S.info,note:e},await this.f.setNote(this.S.info.id,e))}type(e){this.Bt=e.trim(),this.cr??=setTimeout(()=>this.storeNote(),g1)}br(){const e=this.S,i=this.yr,r=Yi(e,i,this.axis),{distance:s}=Dt[this.mt.speedUnit];this.selected=null,this.fromText=this.axis==="time"?ft(0):wt(0,s),this.toText=this.axis==="time"?ft(r):wt(r,s,1),this.where=gp(e,this.axis,r,this.mt),this.charts=mp(e,i,this.axis,this.mt)}async it(){const e=await this.f.load(this.ride);if(!e)return;const i=Rs(e);this.S=e,this.yr=i,this.axes=["time","distance"].filter(r=>Yi(e,i,r)>0).map(r=>({id:r,label:this.text(`ride.axis.${r}`)})),this.Sl(),this.hasHills=Cs(e.fixes),this.hasPlaces=Xa(e.fixes),this.note=e.info.note,this.warnings=up(e,i,this.s),this.Ye(),this.Tl(),this.br(),this.title=Ki(e.info,this.s),setTimeout(()=>this.heading?.focus())}Sl(){this.places={hills:!1,positions:!1}}Ye(){const{weight:e}=this.S.info;this.weight=e===null?"":`${+(e*this.qn().factor).toFixed(1)}`,this.groups=pp(this.S,this.yr,this.mt).map(i=>({...i,help:fp(i.id,[this.yr],this.mt),lacksData:ns(i.id,[this.yr])}))}Tl(){const{all:e,held:i}=this.f.listSnapshot(),r=e?.find(s=>s.id===this.ride)??this.S?.info??null;this.deleteDetails=r?dp(r,this.mt):"",this.others=(e??[]).filter(({ended:s,id:n})=>s!==null&&n!==this.ride&&!i.includes(n)).map(s=>({id:`${s.id}`,label:[Ki(s,this.s),s.note].filter(Boolean).join(", ")})),this.others.some(s=>s.id===this.other)||(this.other=this.others[0]?.id??"")}qn(){return Dt[this.mt.speedUnit].weight}};ic=I([O("ride-view",{prop:["ride"],style:_`
        :host {
            display: block;
        }

        h2 {
            font-size: 1.3em;
            margin: 0.75rem 0 0.25rem;
        }

        h3 {
            font-size: 1.1em;
            margin: 1.25rem 0 0.25rem;
        }

        h4 {
            font-size: 1em;
            margin: 0;
        }

        p {
            margin: 0.25rem 0 0.5rem;
        }

        .text {
            max-width: 45rem;
        }

        .numbers {
            display: grid;
            gap: 0.25rem 0.75rem;
            grid-template-columns: repeat(
                auto-fill,
                minmax(min(9rem, 100%), 1fr)
            );
            margin: 0.25rem 0;
        }

        dt {
            color: var(--muted);
        }

        dd {
            font-size: 1.2em;
            font-variant-numeric: tabular-nums;
            font-weight: bold;
            margin: 0;
        }

        .notice {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            padding: 0.25rem 0.5rem;
        }

        .error {
            background-color: var(--danger-bg);
            border-inline-start-color: var(--danger);
        }

        .buttons {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem 0.5rem;
        }

        /* The motor begins a new row. */
        .motorTempHighest {
            grid-column-start: 1;
        }

        .field {
            display: block;
            margin: 0.5rem 0;
        }

        .input,
        select {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            display: block;
            font: inherit;
            max-width: 100%;
            min-height: 44px;
            padding: 0 0.4rem;
        }

        .input::placeholder {
            color: var(--muted);
        }

        .note {
            width: 100%;
        }

        .weight {
            width: 8rem;
        }

        .check {
            align-items: center;
            display: flex;
            gap: 0.5rem;
            min-height: 44px;
        }

        .check input {
            flex: none;
            height: 1.4rem;
            width: 1.4rem;
        }

        .cards {
            display: grid;
            gap: 0.75rem;
            grid-template-columns: repeat(
                auto-fill,
                minmax(min(20rem, 100%), 1fr)
            );
            margin-top: 0.5rem;
        }

        .card {
            border: var(--table-border);
            border-radius: var(--radius);
            min-width: 0;
            padding: 0.5rem;
        }
    `,template:R`
        <button @click="back()">{{text('ride.back')}}</button>
        <p *if="error" class="notice error" role="alert">{{error}}</p>
        <p *if="!title && !error" role="status">{{text('ride.loading')}}</p>
        <div *if="title">
            <h2 #ref="heading" tabindex="-1">{{title}}</h2>
            <div class="text">
                <label class="field"
                    >{{text('ride.note')}}
                    <input
                        class="input note"
                        type="text"
                        maxlength="${500}"
                        autocomplete="off"
                        placeholder="{{text('ride.notePlaceholder')}}"
                        .value="note"
                        @input="type($event.target.value)"
                        @change="storeNote()"
                    />
                </label>
                <p *for="warning of warnings track warning" class="notice">
                    ⚠ {{warning}}
                </p>
            </div>
            <section *for="group of groups track group.id">
                <h3>{{group.label}}</h3>
                <dl class="numbers">
                    <div
                        *for="number of group.numbers track number.id"
                        class="{{number.id}}"
                    >
                        <dt>{{number.label}}</dt>
                        <dd>{{number.value}}</dd>
                    </div>
                </dl>
                <div *if="group.id === 'hills'">
                    <label class="field"
                        >{{weightLabel}}
                        <input
                            class="input weight"
                            type="text"
                            dir="ltr"
                            inputmode="decimal"
                            autocomplete="off"
                            .value="weight"
                            @change="enterWeight($event.target.value)"
                        />
                    </label>
                    <p *if="weightError" class="notice error" role="alert">
                        {{weightError}}
                    </p>
                </div>
                <p *if="group.lacksData" class="text">{{group.help}}</p>
                <more-help
                    *if="group.help && !group.lacksData"
                    .help="group.help"
                ></more-help>
            </section>
            <h3>{{text('ride.charts')}}</h3>
            <choice-buttons
                *if="axes.length > 1"
                label="{{text('ride.axis')}}"
                .choices="axes"
                .selected="axis"
                @choose="chooseAxis($event.detail)"
            ></choice-buttons>
            <div class="cards">
                <section *for="card of charts track card.id" class="card">
                    <h4>{{card.label}}</h4>
                    <history-chart
                        .format="card.format"
                        .last="card.last"
                        .label="card.label"
                        .from-text="fromText"
                        .to-text="toText"
                        .where="where"
                        .selected="selected"
                        .chart="card.chart"
                        @pick="pick($event.detail)"
                    ></history-chart>
                </section>
            </div>
            <more-help .help="chartHelp"></more-help>
            <div class="text">
                <h3>{{text('ride.compare')}}</h3>
                <p *if="!others.length">{{text('ride.compareNone')}}</p>
                <div *if="others.length" class="buttons">
                    <select
                        aria-label="{{text('ride.compareWith')}}"
                        @change="choose($event.target.value)"
                    >
                        <option
                            *for="choice of others track choice.id"
                            value="{{choice.id}}"
                            .selected="choice.id === other"
                        >
                            {{choice.label}}
                        </option>
                    </select>
                    <button @click="compare()">{{text('ride.compare')}}</button>
                </div>
                <h3>{{text('ride.file')}}</h3>
                <p id="places-help" class="notice">
                    ⚠ {{text('ride.placesHelp')}}
                </p>
                <label *if="hasHills" class="check"
                    ><input
                        type="checkbox"
                        aria-describedby="places-help"
                        .checked="places.hills"
                        @change="include('hills', $event.target.checked)"
                    />{{text('ride.includeHills')}}</label
                >
                <label *if="hasPlaces" class="check"
                    ><input
                        type="checkbox"
                        aria-describedby="places-help"
                        .checked="places.positions"
                        @change="include('positions', $event.target.checked)"
                    />{{text('ride.includePositions')}}</label
                >
                <div class="buttons">
                    <button .disabled="isSaving" @click="save()">
                        {{text('ride.save')}}
                    </button>
                    <confirm-button
                        label="ride.delete"
                        question="ride.deleteQuestion"
                        action="ride.delete"
                        .details="deleteDetails"
                        @confirm="remove()"
                    ></confirm-button>
                </div>
            </div>
        </div>
    `})],ic);var v1=t=>/^(Arrow|Page)|^(Home|End)$/.test(t)||t.length===1&&t!==" ",rc=class extends ${constructor(...e){super(...e),this.chosen="",this.described="",this.error="",this.full="",this.open=!1,this.remark="",this.unlimited=!1,this.dt=u(lr),this.jn=!1,this.zn=!1,this.Ee=!1,this.xl=""}onInit(){this.described=["range","note","error","remark","was","help"].map(e=>`${this.field.id}-${e}`).join(" "),this.d()}onChange(e){e==="field"&&this.field&&this.d()}onDestroy(){super.onDestroy(),this.field&&this.dt.commit(this.field.id)}check(e){this.ht(e?"1":"0"),this.commit()}choose(e){this.ht(e),this.zn||this.commit()}async commit(){this.Ee=!1,this.d();const e=await this.dt.commit(this.field.id);e&&(this.remark=e,this.xl=this.e()),e===null&&document.activeElement===document.body&&this.El()}key(e){this.zn=v1(e),e==="Enter"&&this.commit()}point(){this.zn=!1}press(e){this.jn=document.activeElement!==e}tap(e){this.jn&&e.selectionStart===e.selectionEnd&&e.select(),this.jn=!1}toggle(){this.open=!this.open}type(e){this.Ee=!0,this.ht(e)}undo(){this.remark="",this.Ee=!1,this.dt.undo(this.field.id),this.El()}ht(e){this.remark="",this.dt.enter(this.field.id,e)}El(){this[Y]?.host.querySelector(".name")?.focus()}d(){const{choices:e,converted:i,error:r,kind:s,range:n,text:a,value:o}=this.field;this.chosen=[...e,...this.field.unknownChoices].find(l=>l.value===a)?.label??"",this.full=i?o:"",this.unlimited=s==="number"&&!n,this.remark&&this.xl!==this.e()&&(this.remark=""),(!this.Ee||!r||this.error)&&(this.error=r)}e(){const{text:e,was:i}=this.field;return`${i} ${e}`}};rc=I([O("setting-field",{prop:["field"],style:_`
        :host {
            display: block;
        }

        .field {
            border-inline-start: 5px solid transparent;
            padding: 0 0.5rem 0 0.25rem;
        }

        .changed {
            border-inline-start-color: var(--link-color);
        }

        .main {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0 0.5rem;
            justify-content: flex-end;
        }

        .name {
            background: none;
            border: 0;
            border-radius: 0;
            /* The control goes below instead of cutting a long word. */
            flex: 1 1 min-content;
            gap: 0.4rem;
            justify-content: flex-start;
            max-width: 100%;
            min-width: min(6rem, 100%);
            padding: 0.125rem 0;
            position: relative;
            text-align: start;
        }

        .name:hover {
            background-color: var(--hover-background-color);
        }

        .name:focus-visible {
            outline-offset: -3px;
        }

        .title {
            line-height: 1.25;
            min-width: 0;
        }

        .below {
            display: block;
            font-size: 0.85em;
        }

        .control {
            align-items: center;
            display: flex;
            gap: 0.35rem;
            max-width: 100%;
            min-height: 48px;
        }

        .value {
            font-weight: bold;
            overflow-wrap: anywhere;
        }

        .number,
        .choice {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            font: inherit;
            font-weight: bold;
            min-height: 44px;
            min-width: 44px;
            padding: 0 0.4rem;
        }

        .number {
            text-align: end;
            width: 5.5rem;
        }

        /*
         * A closed list shows one line and cuts the rest, and the ends of some
         * texts are the only difference between them. So this shows the chosen
         * text, and the list is on top of it, but can't be seen.
         */
        .choice {
            align-items: center;
            display: flex;
            gap: 0.5rem;
            position: relative;
        }

        .choice:hover {
            background-color: var(--hover-background-color);
        }

        .choice:has(:focus-visible) {
            outline: 3px solid var(--link-color);
            outline-offset: 2px;
        }

        .choice::after {
            /* Not the short form. Fudgel would lose it, because of var(). */
            border-color: var(--fg-color);
            border-style: solid;
            border-width: 0 2px 2px 0;
            content: '';
            flex: none;
            height: 0.35rem;
            pointer-events: none;
            transform: rotate(45deg) translate(-2px, -2px);
            width: 0.35rem;
        }

        .chosen {
            line-height: 1.25;
            min-width: 0;
            padding: 0.25rem 0;
        }

        select {
            cursor: pointer;
            font: inherit;
            height: 100%;
            inset: 0;
            opacity: 0;
            position: absolute;
            width: 100%;
        }

        .invalid {
            border: 2px solid var(--danger);
        }

        /* Also without a unit, so that all numbers are in line. */
        .unit {
            min-width: 1.6rem;
        }

        .switch {
            cursor: pointer;
            justify-content: flex-end;
            min-width: 5rem;
        }

        .switch input {
            height: 1.5rem;
            margin: 0;
            width: 1.5rem;
        }

        .state {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0 0.5rem;
            justify-content: space-between;
        }

        .problem {
            background-color: var(--danger-bg);
            padding: 0.25rem 0.4rem;
        }

        .remark {
            background-color: var(--info-bg);
            padding: 0.25rem 0.4rem;
        }

        .help {
            overflow-wrap: anywhere;
            padding: 0.25rem 0 0.5rem;
        }

        .careful {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            margin: 0.4rem 0;
            padding: 0.25rem 0.5rem;
        }

        .careful > b {
            align-items: center;
            display: flex;
            gap: 0.4rem;
        }

        .original {
            font-size: 0.9em;
        }
    `,template:R`
        <div class="field {{field.changed ? 'changed' : ''}}">
            <div class="main">
                <button
                    class="name"
                    aria-expanded="{{open ? 'true' : 'false'}}"
                    @click="toggle()"
                >
                    <info-icon .careful="field.careful.length > 0"></info-icon>
                    <span class="title"
                        ><span id="{{field.id}}-label">{{field.label}}</span
                        ><span
                            *if="field.range"
                            id="{{field.id}}-range"
                            class="below note"
                            >{{field.range}}</span
                        ><span
                            *if="field.note"
                            id="{{field.id}}-note"
                            class="below note"
                            >{{field.note}}</span
                        ></span
                    >
                    <span class="visually-hidden"
                        >{{text(field.careful.length ? 'info.careful' :
                        'info.plain')}}</span
                    >
                </button>
                <div *if="field.kind === 'number'" class="control" dir="ltr">
                    <input
                        type="text"
                        class="number {{error ? 'invalid' : ''}}"
                        autocomplete="off"
                        inputmode="{{field.keyboard}}"
                        aria-labelledby="{{field.id}}-label {{field.id}}-unit"
                        aria-describedby="{{described}}"
                        aria-invalid="{{error ? 'true' : 'false'}}"
                        .value="field.text"
                        @pointerdown="press($event.target)"
                        @click="tap($event.target)"
                        @input="type($event.target.value)"
                        @keydown.enter="commit()"
                        @blur="commit()"
                    />
                    <span id="{{field.id}}-unit" class="unit"
                        >{{field.unit}}</span
                    >
                </div>
                <div *if="field.kind === 'choice'" class="control">
                    <div class="choice">
                        <span class="chosen" aria-hidden="true"
                            >{{chosen}}</span
                        >
                        <select
                            aria-labelledby="{{field.id}}-label"
                            aria-describedby="{{described}}"
                            @pointerdown="point()"
                            @keydown="key($event.key)"
                            @change="choose($event.target.value)"
                            @blur="commit()"
                        >
                            <option
                                *for="choice of field.choices track choice.value"
                                value="{{choice.value}}"
                                .selected="choice.value === field.text"
                            >
                                {{choice.label}}
                            </option>
                            <optgroup
                                *if="field.unknownChoices.length"
                                label="{{text('ports.unknownGroup')}}"
                            >
                                <option
                                    *for="choice of field.unknownChoices track choice.value"
                                    value="{{choice.value}}"
                                    .selected="choice.value === field.text"
                                >
                                    {{choice.label}}
                                </option>
                            </optgroup>
                        </select>
                    </div>
                </div>
                <label *if="field.kind === 'switch'" class="control switch">
                    <input
                        type="checkbox"
                        aria-labelledby="{{field.id}}-label"
                        aria-describedby="{{described}}"
                        .checked="field.text === '1'"
                        @change="check($event.target.checked)"
                    />
                    <span class="value"
                        >{{text(field.text === '1' ? 'option.on' :
                        'option.off')}}</span
                    >
                </label>
                <div *if="field.kind === 'readOnly'" class="control">
                    <span class="value">{{field.value}}</span>
                </div>
            </div>
            <div *if="error" id="{{field.id}}-error" class="problem">
                <span role="alert">⚠ {{error}}</span>
            </div>
            <!-- Always there, because a new one may not be announced. -->
            <div
                id="{{field.id}}-remark"
                class="{{remark ? 'remark' : ''}}"
                role="status"
            >
                {{remark}}
            </div>
            <div *if="field.changed" class="state">
                <span id="{{field.id}}-was"
                    >✎ {{error ? field.still : field.was}}</span
                >
                <button
                    aria-label="{{text('edit.undoField', {field: field.label})}}"
                    @click="undo()"
                >
                    {{text('edit.undo')}}
                </button>
            </div>
            <div *if="open" id="{{field.id}}-help" class="help">
                <div>{{field.help}}</div>
                <div
                    *for="risk of field.careful track risk.text"
                    class="careful"
                >
                    <b
                        ><info-icon .careful="true"></info-icon
                        ><span>{{risk.title}}</span></b
                    >
                    {{risk.text}}
                </div>
                <div *if="full" class="note">{{full}}</div>
                <div *if="unlimited" class="note">
                    {{text('edit.unlimited')}}
                </div>
                <div class="note original">{{field.original}}</div>
                <div *if="field.raw" class="note original">{{field.raw}}</div>
            </div>
        </div>
    `})],rc);var sc=class extends ${};sc=I([O("adapter-link",{style:_`
        :host {
            display: block;
        }

        a {
            align-items: center;
            display: inline-flex;
            gap: 0.4rem;
            min-height: 44px;
        }
    `,template:R`
        <a
            href="https://github.com/Revvia/can-bridge"
            rel="noopener noreferrer"
            target="_blank"
            ><info-icon></info-icon>{{text('install.about')}}</a
        >
    `})],sc);var nc=Promise.resolve(),ac=class{constructor(){this.fs=()=>{}}onInit(){const e=this.kr();e.show=()=>this.d(),e.hide=()=>this.Al()}onDestroy(){this.Ci&&clearTimeout(this.Ci),this.fs&&this.fs()}Al(){this.Ci&&clearTimeout(this.Ci),this.kr().style.bottom=`-${this.Rl()}px`,this.Ci=setTimeout(()=>this.ed(),2e3)}d(){nc=nc.then(()=>new Promise(e=>{this.fs=e;const i=this.kr().style;i.top="auto",i.bottom=`-${this.Rl()}px`,this.Ci=setTimeout(()=>{i.bottom="0",this.Ci=setTimeout(()=>{this.Al()},15e3)},400)}))}ed(){this.fs(),this.kr().remove()}kr(){return this[Y].host}Rl(){const e=this.kr().getBoundingClientRect();return Math.ceil(e.height+1)}};ac=I([O("bottom-drawer",{style:_`
        :host {
            top: 200vh;
            position: fixed;
            display: flex;
            transition: bottom 0.5s ease-in-out 0s;
            z-index: 10;
            left: 50%;
            transform: translate(-50%);
        }

        .tab {
            border-top-left-radius: var(--radius-l);
            border-top-right-radius: var(--radius-l);
            /* Each side is separate. Overriding one side of a shorthand that
               uses var() loses the other sides when Fudgel scopes the CSS. */
            border-top: 1px solid var(--border);
            border-left: 1px solid var(--border);
            border-right: 1px solid var(--border);
            padding-top: var(--space-3);
            padding-left: var(--space-4);
            padding-right: var(--space-4);
            padding-bottom: calc(var(--space-3) + env(safe-area-inset-bottom));
            background-color: var(--surface);
            box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.25);
            display: flex;
            align-items: center;
            /* With large text, a button goes below. */
            flex-wrap: wrap;
            gap: var(--space-3);
            max-width: 100vw;
            min-width: min(22rem, 92vw);
            box-sizing: border-box;
        }
    `,template:R`
        <div class="tab">
            <slot></slot>
        </div>
    `,useShadow:!0})],ac);var oc=class{constructor(){this.choices=[],this.disabled=!1,this.label="",this.selected=""}choose(e){qt(this,"choose",e)}};oc=I([O("choice-buttons",{attr:["label"],prop:["choices","disabled","selected"],style:_`
        .choices {
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem;
        }

        .selected {
            background-color: var(--active-background-color);
            border-color: var(--link-color);
            box-shadow: inset 0 0 0 2px var(--link-color);
            font-weight: bold;
        }
    `,template:R`
        <div class="choices" role="group" aria-label="{{label}}">
            <button
                *for="choice of choices track choice.id"
                class="{{choice.id === selected ? 'selected' : ''}}"
                aria-pressed="{{choice.id === selected ? 'true' : 'false'}}"
                .disabled="disabled"
                @click="choose(choice.id)"
            >
                <bdi>{{choice.label}}</bdi>
            </button>
        </div>
    `})],oc);var lc=class extends ${constructor(...e){super(...e),this.action="",this.details="",this.disabled=!1,this.label="",this.question="",this.z=u(Ee)}async ask(){await this.z.ask({action:this.text(this.action),...this.details&&{details:this.details},question:this.text(this.question),title:this.text(this.label)})&&qt(this,"confirm")}};lc=I([O("confirm-button",{attr:["label","question","action"],prop:["details","disabled"],style:_`
        :host {
            display: inline-block;
        }
    `,template:R`
        <button .disabled="disabled" @click="ask()">{{text(label)}}</button>
    `})],lc);var b1=700,y1=({altKey:t,ctrlKey:e,key:i,metaKey:r})=>!t&&!e&&!r&&(i.length===1&&i!==" "||/^(Arrow|Backspace|Delete|Page|Home|End|Process|Unidentified)/.test(i)),hc=class extends ${constructor(...e){super(...e),this.dialog=null,this.heading=null,this.keep=null,this.left=0,this.question={action:"",question:"",title:""},this.Cl=!1,this.Kn=0}onViewInit(){this.Kn=performance.now(),this.Et(),this.dialog?.showModal(),this.left&&(this.ut=setInterval(()=>this.Et(),200),this.keep?.focus({preventScroll:!0}))}onDestroy(){clearInterval(this.ut),super.onDestroy()}cancel(){this.ge(!1)}confirm(e=!0){this.Et(),!this.left&&performance.now()-this.Kn>=b1&&this.ge(e)}key(e){y1(e)&&this.heading?.focus({preventScroll:!0})}Et(){const e=(performance.now()-this.Kn)/1e3;this.left=Math.max(0,Math.ceil((this.question.wait??0)-e)),this.left||clearInterval(this.ut)}ge(e){this.Cl||(this.Cl=!0,clearInterval(this.ut),this.dialog?.close(),qt(this,"answer",e))}};hc=I([O("confirm-dialog",{prop:["question"],style:_`
        dialog {
            background-color: var(--surface);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            max-width: min(30rem, calc(100vw - 1rem));
            overflow-wrap: anywhere;
            padding: 1rem;
        }

        dialog::backdrop {
            background-color: #000000a0;
        }

        h2 {
            font-size: 1.1em;
            margin: 0 0 0.5rem;
        }

        /* It would look like something to type in. */
        h2:focus-visible {
            outline: none;
        }

        p {
            margin: 0 0 1rem;
        }

        .warning {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            padding: 0.25rem 0.5rem;
        }

        .question {
            white-space: pre-line;
        }

        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            justify-content: flex-end;
        }
    `,template:R`
        <dialog
            #ref="dialog"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-warning confirm-details confirm-question confirm-note confirm-wait"
            @cancel.prevent="cancel()"
            @close="cancel()"
            @keydown="key($event)"
        >
            <h2 #ref="heading" id="confirm-title" tabindex="-1" autofocus>
                {{question.title}}
            </h2>
            <p *if="question.warning" id="confirm-warning" class="warning">
                {{question.warning}}
            </p>
            <p *if="question.details" id="confirm-details">
                <b>{{question.details}}</b>
            </p>
            <p id="confirm-question" class="question">{{question.question}}</p>
            <p *if="question.note" id="confirm-note">{{question.note}}</p>
            <p *if="question.link">
                <a
                    href="{{question.link.url}}"
                    rel="noopener noreferrer"
                    target="_blank"
                    >{{question.link.text}}</a
                >
            </p>
            <div *if="question.wait">
                <p id="confirm-wait" class="visually-hidden">
                    {{text('confirm.wait', {count: question.wait})}}
                </p>
                <!-- It changes every second, so it isn't read out. -->
                <p aria-hidden="true">
                    {{text(left ? 'confirm.left' : 'confirm.ready', {count:
                    left})}}
                </p>
                <div class="visually-hidden" role="status">
                    {{left ? '' : text('confirm.ready')}}
                </div>
            </div>
            <div class="buttons">
                <button #ref="keep" @click="cancel()">
                    {{question.cancel || text('action.keep')}}
                </button>
                <button *if="question.other" @click="confirm('other')">
                    {{question.other}}
                </button>
                <button class="danger" .disabled="left > 0" @click="confirm()">
                    {{question.action}}
                </button>
            </div>
        </dialog>
    `})],hc);var k1="M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 11v5.5M12 7.5v.01",T1="M12 3 2 20.5h20ZM12 13v4M12 9.5v.01",cc=class{constructor(){this.careful=!1,this.circle=k1,this.triangle=T1}};cc=I([O("info-icon",{prop:["careful"],style:_`
        :host {
            display: inline-flex;
            flex: none;
        }

        svg {
            fill: none;
            height: 1.5rem;
            stroke: var(--link-color);
            stroke-linecap: round;
            stroke-linejoin: round;
            stroke-width: 2;
            width: 1.5rem;
        }

        .careful {
            fill: var(--warning-bg);
            stroke: var(--warning);
        }
    `,template:R`
        <svg
            class="{{careful ? 'careful' : ''}}"
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path d="{{careful ? triangle : circle}}"></path>
        </svg>
    `})],cc);var dc=class extends ${constructor(...e){super(...e),this.help=""}};dc=I([O("more-help",{prop:["help"],style:_`
        :host {
            display: block;
            max-width: 40rem;
        }

        summary {
            align-items: center;
            color: var(--link-color);
            cursor: pointer;
            display: flex;
            gap: 0.4rem;
            min-height: 44px;
        }

        summary::-webkit-details-marker {
            display: none;
        }

        p {
            margin: 0 0 0.5rem;
        }
    `,template:R`
        <details>
            <summary><info-icon></info-icon>{{text('info.more')}}</summary>
            <p>{{help}}</p>
        </details>
    `})],dc);var uc=class extends ${constructor(...e){super(...e),this.label="controller.title",this.selected="",this.tabs=[]}onChange(e){e==="selected"&&this.Ri()}onViewInit(){this.Ri()}choose(e){qt(this,"choose",e)}key(e){const i=ok(this.tabs,this.selected,e.key,Zp());i&&(e.preventDefault(),this.choose(i),this.Ol(i)?.focus({preventScroll:!0}))}Ol(e){return this[Y].host.querySelector(`#tab-${e}`)}Ri(){const e=this.Ol(this.selected),i=e?.parentElement;e&&i&&(i.scrollLeft=e.offsetLeft-i.offsetLeft-(i.clientWidth-e.offsetWidth)/2)}};uc=I([O("tab-bar",{attr:["label"],prop:["tabs","selected"],style:_`
        :host {
            border-bottom: var(--table-border);
            display: block;
        }

        .tabs {
            display: flex;
            /* The fade at the end shows that there is more. */
            mask-image: linear-gradient(
                var(--to-end),
                black calc(100% - 1.5rem),
                transparent
            );
            overflow-x: auto;
            overscroll-behavior-x: contain;
            padding-inline-end: 1.5rem;
            scrollbar-width: none;
        }

        button {
            background: none;
            border: 0;
            border-bottom: 4px solid transparent;
            border-radius: 0;
            flex: none;
            min-height: 46px;
            padding: 0.25rem 0.7rem;
        }

        button:hover {
            background-color: var(--hover-background-color);
        }

        button:focus-visible {
            outline-offset: -3px;
        }

        .selected {
            border-bottom-color: var(--link-color);
            font-weight: bold;
        }
    `,template:R`
        <div
            class="tabs"
            role="tablist"
            aria-label="{{text(label)}}"
            @keydown="key($event)"
        >
            <button
                *for="id of tabs"
                id="tab-{{id}}"
                class="{{id === selected ? 'selected' : ''}}"
                role="tab"
                aria-controls="tab-panel"
                aria-selected="{{id === selected ? 'true' : 'false'}}"
                tabindex="{{id === selected ? '0' : '-1'}}"
                @click="choose(id)"
            >
                {{text('tab.' + id)}}
            </button>
        </div>
    `})],uc);var wp=()=>{document.querySelector("app-root")?.remove(),document.body.append(document.createElement("app-root"))},S1=()=>{wp(),setTimeout(()=>{const t=document.querySelector("language-choice select");t?t.focus():At()})},x1=async()=>{su(u(Z).lightDarkMode.getItem()),u(X),u(Xt),u(np).listenForEvents(),u(ap).listenForEvents(),u(op).listenForEvents();const{language:t,languages:e}=navigator,i=u(dt);await i.init(e?.length?e:[t||""]),wp(),i.changed().subscribe(S1)};Ip("app-router");var pc="redirect";try{const t=sessionStorage.getItem(pc);sessionStorage.removeItem(pc),t&&t!==location.href&&history.pushState(null,"",t)}catch{}await x1();
