import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { NO_SCRIPT, OWN_SCRIPT, scripts } from '../src/recording/scripts';
import { enUS } from '../src/lang/en-us';
import { fieldNames, fields } from '../src/fields';
import { fieldOptions } from '../src/controller/field-values';
import { flags, knownFaultBits } from '../src/controller/faults';
import { metrics } from '../src/controller/history';
import {
    explainedFunctions,
    portFunctionNames,
} from '../src/controller/port-functions';
import { settingsTabs } from '../src/controller/layout';
import { drawRide, rideNumbers } from '../src/ride/show-ride';
import { simulateRide } from './ride-simulation';
import { analyzeRide } from '../src/ride/analysis';
import { SpeedUnit } from '../src/ride/units';
import { TemperatureUnit } from '../src/controller/temperature';
import { tabIds } from '../src/controller/tabs';

const src = new URL('../src/', import.meta.url);
const code = readdirSync(src, { recursive: true, encoding: 'utf8' })
    .filter((x) => x.endsWith('.ts') && !x.startsWith('lang'))
    .map((x) => readFileSync(new URL(x, src), 'utf8'))
    .join('\n');
// The parts of a union of texts in the code: type X = 'a' | 'b';
const union = (type: string) =>
    [
        ...new RegExp(`type ${type} =([^;]*);`)
            .exec(code)![1]
            .matchAll(/'(\w+)'/g),
    ].map((x) => x[1]);
const settingFields = fieldNames.filter((x) => !x.startsWith('port'));
// Everything that a ride with all data shows
const rideTexts: string[] = [];
const ride = simulateRide({ seconds: 60 });
const rideFormat = {
    speedUnit: SpeedUnit.KMH,
    temperatureUnit: TemperatureUnit.CELSIUS,
    text: (id: string) => {
        rideTexts.push(id);

        return id;
    },
};
rideNumbers(ride, analyzeRide(ride), rideFormat);
drawRide(ride, analyzeRide(ride), 'time', rideFormat);

// IDs that the code puts together from parts
const composed = [
    ...union('ControllerState').map((x) => `state.${x}`),
    ...union('NoticeAction').map((x) => `action.${x}`),
    ...union('SettingsView').map((x) => `source.${x}`),
    ...['discarded', 'fileDiscarded', 'kept'].map((x) => `edits.${x}`),
    ...union('RiskId').map((x) => `risk.${x}`),
    ...union('CarefulWhen').map((x) => `careful.${x}`),
    ...union('CannotWrite').map((x) => `write.cannot.${x}`),
    ...union('WriteCheck').map((x) => `write.check.${x}`),
    ...union('WriteButton').map((x) => `write.button.${x}`),
    ...['ask', 'restart'].map((x) => `settings.afterWriting.${x}`),
    ...union('SaveProblem').map((x) => `saved.${x}`),
    ...union('Origin').map((x) => `write.origin.${x}`),
    ...['all', 'some'].map((x) => `write.unreadable.${x}`),
    ...['comparing', 'reading', 'restarting', 'sending', 'verifying'].map(
        (x) => `write.phase.${x}`
    ),
    ...['running', 'unreadable', ...union('WriteTask')].map(
        (x) => `notice.write.${x}`
    ),
    ...union('WriteVerdict').map((x) => `write.verdict.${x}`),
    ...['stored', 'kept'].flatMap((x) => [
        `write.verdict.${x}Accepted`,
        `write.verdict.${x}Back`,
    ]),
    ...['compare', 'interrupted', 'notRestarted', 'refused', 'restart'].map(
        (x) => `write.failed.${x}`
    ),
    ...['Fud', 'Io', 'La', 'Program', 'Sw'].flatMap((x) => [
        `portPart.${x}`,
        `portPartHelp.${x}`,
        `portPartOriginal.${x}`,
    ]),
    ...union('FirmwarePhase')
        .filter((x) => x !== 'done' && x !== 'idle')
        .map((x) => `firmware.phase.${x}`),
    ...union('FirmwareResult').map((x) => `firmware.result.${x}`),
    ...union('RemoteReasonId').map((x) => `remote.reason.${x}`),
    ...union('RemotePhase')
        .filter((x) => x !== 'done')
        .map((x) => `remote.phase.${x}`),
    'remote.phase.reading',
    ...union('VoltageVerdict').map((x) => `throttle.verdict.${x}`),
    ...[
        ...union('ReadingProblem').filter((x) => x !== 'missing'),
        'number',
    ].map((x) => `throttle.problem.${x}`),
    'notice.connecting',
    'notice.reconnecting',
    ...tabIds.map((x) => `tab.${x}`),
    ...settingsTabs.flatMap((x) => x.groups.map((y) => `group.${y.id}`)),
    ...settingFields.flatMap((x) => [`field.${x}`, `fieldHelp.${x}`]),
    ...fieldNames.flatMap((x) => Object.values(fieldOptions(fields[x]) || {})),
    ...Object.keys(portFunctionNames).map((x) => `portFunction.${x}`),
    ...explainedFunctions.map((x) => `portFunctionHelp.${x}`),
    ...['94', '30', 'both'].map((x) => `ports.nothing.${x}`),
    ...knownFaultBits.map((x) => `fault.${x}`),
    // The brake isn't a problem, so there is nothing to check.
    ...knownFaultBits.filter(Boolean).map((x) => `faultHelp.${x}`),
    ...flags.map((x) => `flag.${x.id}`),
    ...metrics.map((x) => `metric.${x.id}`),
    ...['qCurrent', 'dCurrent', 'qVoltage', 'dVoltage'].map(
        (x) => `metric.${x}`
    ),
    ...union('SourceKind').flatMap((x) => [
        `capture.source.${x}`,
        `capture.unsupported.${x}`,
    ]),
    ...['time', 'frames', 'rate', 'missing', 'live', 'positions'].map(
        (x) => `capture.${x}`
    ),
    ...union('WarningId').map((x) => `capture.warning.${x}`),
    ...[
        'cutOff',
        'cutOffUsb',
        'disconnected',
        'ended',
        'errors',
        'notStarted',
        'quiet',
        'wrongSpeed',
        'recording',
        'space',
        'stopping',
    ].map((x) => `capture.bar.${x}`),
    ...['stored', 'short'].flatMap((x) => [
        `capture.announce.${x}`,
        `capture.result.${x}`,
    ]),
    ...[NO_SCRIPT, OWN_SCRIPT, ...scripts.map((x) => x.id)].map(
        (x) => `capture.script.${x}`
    ),
    ...scripts.flatMap((x) => x.lines).map((x) => `capture.line.${x}`),
    ...union('BridgeHint').map((x) => `notice.bridge.${x}`),
    ...union('GpsSignal').map((x) => `gps.signal.${x}`),
    ...['speedometer', 'rides'].map((x) => `tab.${x}`),
    ...['time', 'distance', 'energy'].map((x) => `ride.${x}`),
    ...['time', 'distance'].map((x) => `ride.axis.${x}`),
    ...['energy', 'heat'].map((x) => `ride.help.${x}`),
    ...['denied', 'lost', 'unsupported', 'waiting'].map(
        (x) => `ride.nothing.${x}`
    ),
    ...rideTexts,
    ...['danger', 'warning'].flatMap((x) => [
        `chart.${x}`,
        `chart.${x}Reached`,
    ]),
    ...['unplug', 'plug', 'hold', 'choose'].map((x) => `install.step.${x}`),
    ...['press', 'base', 'light', 'pair', 'paired', 'use'].map(
        (x) => `install.after.${x}`
    ),
    ...[
        ...union('InstallStep'),
        'loading',
        'done',
        // Sent, but not compared yet
        'verifying',
    ].map((x) => `install.state.${x}`),
    ...union('UnlockStep').map((x) => `unlock.step.${x}`),
    ...union('UnlockResult').map((x) => `unlock.result.${x}`),
    ...[...union('CannotUnlock'), 'edits'].map((x) => `unlock.cannot.${x}`),
    ...union('UnsavedReason').map((x) => `updatePwa.waiting.${x}`),
    ...[0, 1, 2, 3].map((x) => `gear.${x}`),
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((x) => `status.${x}`),
];

test('every text that is used exists', () => {
    const written = [
        ...code.matchAll(/text\(\s*'([\w.]+)'\s*[,)]/gi),
        ...code.matchAll(/\bget\('([\w.]+)'/g),
        ...code.matchAll(/popI18n\('([\w.]+)'/g),
        ...code.matchAll(/<(?:i18n|page|confirm)-[^>]*?\sid="([\w.]+)"/g),
        ...code.matchAll(/\s(?:label|question|action)="([\w.]+)"/g),
    ].map((x) => x[1]);
    assert.ok(written.length > 60, `${written.length}`);
    assert.deepEqual(
        [...new Set([...written, ...composed])].filter((x) => !enUS[x]),
        []
    );
});

test('every text is used', () => {
    const used = new Set(composed);
    // test/layout.test.ts checks the problems.
    const unused = Object.keys(enUS).filter(
        (id) =>
            !used.has(id) &&
            !id.startsWith('problem.') &&
            !code.includes(`'${id}'`) &&
            !code.includes(`"${id}"`)
    );
    assert.deepEqual(unused, []);
});

test('nothing says that this can not change a controller', () => {
    for (const [id, value] of Object.entries(enUS)) {
        assert.doesNotMatch(
            value,
            /only reads|not possible yet|is planned|doesn't change the controller|does not change the controller yet\.$/i,
            id
        );
    }
});
