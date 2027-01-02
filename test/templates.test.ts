import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { pageTitleId } from '../src/controller/pages';

// TypeScript doesn't look inside templates, so a handler that doesn't exist is
// only noticed when somebody presses the button.
const src = new URL('../src/', import.meta.url);
const files = readdirSync(src, { recursive: true, encoding: 'utf8' }).filter(
    (name) => name.endsWith('.component.ts')
);
const read = (file: string) => readFileSync(new URL(file, src), 'utf8');

describe('event handlers in templates', () => {
    for (const file of files) {
        const code = read(file);
        const names = new Set(
            [...code.matchAll(/\s@[\w.-]+="(\w+)\(/g)].map((match) => match[1])
        );

        for (const name of names) {
            it(`${file} has ${name}()`, () => {
                assert.match(
                    code,
                    new RegExp(`^\\s*(?:async )?${name}\\([^;]*\\{$`, 'm')
                );
            });
        }
    }
});

it('every link leads to a page, and every page has a title', () => {
    const root = read('app-root.component.ts');
    const routes = [...root.matchAll(/<div path="(\/\w+)"/g)].map((x) => x[1]);
    assert.ok(routes.length >= 10);

    for (const route of routes) {
        assert.ok(pageTitleId(route), route);
    }

    for (const file of files) {
        for (const [, link] of read(file).matchAll(
            /(?:href="|pushState\(\{\}, '', ')(\/\w+)["']/g
        )) {
            assert.ok(routes.includes(link), `${file}: ${link}`);
        }
    }
});

// These need the plugin for the PWA, so no test can run this file.
it('the app is made again for another language', () => {
    const code = readFileSync(new URL('bootstrap.ts', src), 'utf8');
    assert.match(code, /\.changed\(\)\.subscribe\(showAppAgain\)/);
});

// Fudgel copies the styles through the browser's text for them. A short form
// with var() is empty there, when a part of it is set again after it.
it('no style sets a part of a short form with var() again', () => {
    for (const file of files) {
        for (const [rule] of read(file).matchAll(/\{[^{}]*\}/g)) {
            assert.doesNotMatch(
                rule,
                /^\s*(border|background|font|margin|padding): [^;]*var\([^;]*;[^]*^\s*\1-(?!radius)/m,
                file
            );
        }
    }
});

// A browser shows nothing for an element that nobody registered, and no error.
// index.ts exports every file with a component, some through a module.
it('every element in a template is registered', () => {
    const registered = new Set<string>();
    const visit = (url: URL) => {
        const code = readFileSync(url, 'utf8');

        for (const [, tag] of code.matchAll(
            /^(?:@Component|defineRouterComponent)\('([\w-]+)'/gm
        )) {
            registered.add(tag);
        }

        for (const [, path] of code.matchAll(
            /^export \* from '(\.[^']+)';/gm
        )) {
            visit(new URL(`${path}.ts`, url));
        }
    };
    visit(new URL('index.ts', src));
    assert.ok(registered.size > 30);

    for (const file of files) {
        for (const [, template] of read(file).matchAll(/html`([^]*?)`/g)) {
            for (const [, tag] of template.matchAll(/<([a-z]+-[\w-]*)/g)) {
                assert.ok(registered.has(tag), `${file} uses ${tag}`);
            }
        }
    }
});

// What the user can't do without, and what no other test would miss
describe('bindings', () => {
    for (const [file, bindings] of Object.entries({
        'app-changes.component.ts': [
            /\*if="row\.problem" class="problem">\{\{row\.problem\}\}/,
            /\*if="row\.risk" class="risk">/,
            /\{\{row\.risk\}\}/,
            /\*if="missing">\{\{missing\}\}/,
            /@click="undo\(row\.id\)"/,
            /@click="save\(\)">\s*\{\{text\('file\.saveSettings'\)\}\}/,
        ],
        'app-write.component.ts': [
            /class="danger"\s+\.disabled="!isReady"\s+@click="write\(\)"/,
            /\*if="row\.needsTick \|\| row\.risk" class="risk">/,
            /\*if="row\.needsTick" class="check"/,
            /\*if="isTickedAgain" class="warning">/,
            /\*if="row\.edited">\{\{row\.edited\}\}/,
            /\{\{row\.risk\}\}/,
            /@change="tick\('field:' \+ row\.id, \$event\.target\.checked\)"/,
            /@change="tick\('check:' \+ check\.id, \$event\.target\.checked\)"/,
            /\{\{check\.text\}\}/,
            /\*if="outcome\.isFactory">\s*<a\s+href="\{\{repairPage\}\}"/,
            /<p>\{\{failure\.text\}\}<\/p>/,
            /\*if="showsOutcome" class="\{\{outcome\.level\}\}"/,
            /<h2 class="outcome">\{\{outcome\.title\}\}/,
            /<p>\{\{text\('write\.prepare'\)\}\}<\/p>/,
            /\*if="canUndo"\s+class="undo"[^]*@click="undo\(row\.id\)"/,
            /<h2 class="failure">\{\{text\('write\.failed\.' \+ failure\.id\)\}\}/,
            /\*if="question" class="warning">[^]*<p>\{\{question\}\}<\/p>/,
            /\*if="asksOff" @click="answer\(true, true\)">\s*\{\{text\('write\.isSameOff'\)\}\}/,
            /\*if="asksOff" @click="answer\(true, false\)">\s*\{\{text\('write\.isSameOn'\)\}\}/,
            /\*if="!asksOff" @click="answerSame\(\)">\s*\{\{text\('write\.isSame'\)\}\}/,
            /@click="answer\(false\)">\s*\{\{text\('write\.isAnother'\)\}\}/,
            /\*for="other of outcome\.others">\{\{other\}\}/,
            /class="\{\{button\.isPrimary \? 'primary' : ''\}\}"\s+@click="press\(button\.id\)"\s*>\s*\{\{button\.label\}\}/,
            /\*if="isAnother">\{\{text\('write\.notConnected'\)\}\}/,
            /\*if="isOtherOpen" class="problem">[^]*text\('write\.otherOpen'\)[^]*@click="showOther\(\)"/,
            /\*if="unreadable" class="problem">[^]*text\('write\.unreadable\.' \+ unreadable\)[^]*@click="putAside\(\)"/,
            /\*if="canBeBlind && !blind"[^]*@click="setBlind\(true\)">\s*\{\{text\('write\.blind'\)\}\}/,
            /@click="setBlind\(false\)">\s*\{\{text\('write\.notBlind'\)\}\}/,
            /\*if="phase === 'idle' && !isFormFolded" class="form">/,
            /\*if="isFormFolded" @click="unfoldForm\(\)"/,
            /\*if="form\.origin">\{\{form\.origin\}\}/,
            /\*if="form\.unknownStays">\s*\{\{text\(blind \? 'write\.unknownBlind' : 'write\.unknownStays'\)\}\}/,
            /\*if="cannot">\{\{cannot\}\}/,
            /<span \*if="row\.from"\s*>\{\{row\.from\}\}/,
            /<b>\{\{row\.to\}\}<\/b>/,
            /\*if="row\.unusual">⚠ \{\{text\('write\.unusual'\)\}\}/,
            /\.checked="ticked\.includes\('check:' \+ check\.id\)"/,
            /\.checked="ticked\.includes\('field:' \+ row\.id\)"/,
            /@click="open\(backup\.id\)"/,
            /@click="save\(backup\.id\)"/,
            /@click="saveNow\(\)">\s*\{\{text\('write\.saveNow'\)\}\}/,
            /\*for="detail of outcome\.details">\{\{detail\}\}/,
            /\*if="form\.can" class="check"[^]*\.checked="form\.withCan"\s+@change="setCan\(\$event\.target\.checked\)"/,
            /\*if="form\.calibration" class="check"[^]*\.checked="form\.withCalibration"\s+@change="setCalibration\(\$event\.target\.checked\)"/,
            /\*if="!hasLocks" class="warning">\s*\{\{text\('write\.noLocks'\)\}\}/,
            /@click="showMissing\(\)"/,
            /\*if="blind">\s*<p class="risk">\{\{text\('write\.blindHelp'\)\}\}/,
            /\*for="step of outcome\.steps">\{\{step\}\}/,
        ],
        'app-capture.component.ts': [
            /<adapter-link><\/adapter-link>/,
            /<docs-link page="guides\/recording"><\/docs-link>/,
            /\*if="error" class="notice error">\s*<span role="alert">\{\{error\}\}/,
            /@click="start\(\)"\s*>\s*\{\{text\('capture\.start'\)\}\}/,
            /@click="stop\(\)">\s*\{\{text\('capture\.stop'\)\}\}/,
            /@click="stop\(\)">\{\{text\('action\.cancel'\)\}\}/,
            /\*for="problem of problems[^>]*>\s*⚠ \{\{problem\}\}/,
            /\*for="choice of result\.saves[^>]*@click="save\(result\.id, choice\.withPositions\)"/,
            /<h2 #ref="listHeading" tabindex="-1">/,
            /@input="type\(mark\.id, \$event\.target\.value\)"\s+@change="storeNote\(\)"\s+@blur="leaveNote\(\)"/,
            /\.details="item\.deleteDetails"/,
            /<i18n-html id="capture\.contentsHtml">/,
            /role="alertdialog"\s+aria-labelledby="capture-question"[^]*<p id="capture-question">⚠ \{\{question\.text\}\}<\/p>[^]*@click="agree\(\)">\s*\{\{text\('capture\.continue'\)/,
            // Before each button that makes a file with positions
            /<p \*if="result\.hasPositions" class="notice">\s*\{\{text\('capture\.positionsHelp'\)[^]*result\.saves/,
            /<div \*if="item\.saves\.length > 1">\s*\{\{text\('capture\.positionsHelp'\)[^]*item\.saves track/,
            /class="result \{\{result\.isEmpty \? 'empty' : ''\}\}"/,
            /\.value="mark\.note"/,
            /@click="setUndone\(mark\.id, !mark\.undone\)"/,
            /<button\s+\*if="marks\.length"\s+class="newest"\s+@click="showNewest\(\)">\s*\{\{text\('capture\.markNote', \{mark: marks\[marks\.length - 1\]\.id\}\)\}\}/,
            /id="note-\{\{mark\.id\}\}"/,
            /@confirm="remove\(item\.id\)"/,
            /<button\s+\*if="deletable\.length"\s+\.disabled="saving \|\| isDeleting"\s+@click="removeAll\(\)"/,
            /\*for="choice of item\.saves[^>]*\.disabled="saving \|\| isDeleting"\s+@click="save\(item\.id, choice\.withPositions\)"/,
            /\.disabled="isDeleting"\s+@click="open\(item\.id\)"/,
            /<p role="status">\s*\{\{isDeleting \? text\('capture\.deletingAll'\) : ''\}\}/,
            /<p \*if="cut\.isUsb">⚠ \{\{text\('capture\.unfinishedUsb'\)\}\}/,
            /@click="keep\(cut\.id\)"/,
            /\*if="source === 'bluetooth'">\s*\{\{text\('capture\.connectingHelp'\)/,
            /\*if="!marks\.length && phase === 'recording' && !hasLines">\s*\{\{text\('capture\.marksHelp'\)/,
            /class="\{\{choice\.withPositions \? '' : 'primary'\}\}"/,
        ],
        'capture-options.component.ts': [
            /<p \*if="isOwn \|\| hasLines">\{\{text\('capture\.scriptHelp'\)/,
            /<p \*if="!connected">\s*<a href="\/connect">/,
            /@change="chooseScript\(\$event\.target\.value\)"/,
            /\*if="isOwn"[^>]*\.value="ownScript"\s+@input="writeScript\(\$event\.target\.value\)"\s+@change="useScript\(\)"/,
            /\.checked="hasGps"\s+@change="setGps\(\$event\.target\.checked\)"/,
            /<p \*if="signal" role="status">\{\{signal\}\}/,
        ],
        'shared/choice-buttons.component.ts': [/\.disabled="disabled"/],
        'app-remote.component.ts': [
            /class="level">[^]*text\('remote\.level'\)[^]*\.disabled="!shown\.canChangeLevel"\s+\.selected="level"\s+@choose="setLevel\(\$event\.detail\)"[^]*class="danger stop"/,
            /\.disabled="!connected \|\| !isReady"\s+@click="start\(\)"/,
            /\.checked="isReady"\s+@change="setReady\(\$event\.target\.checked\)"/,
            /class="danger stop"\s+@pointerdown="stop\(\)"\s+@click="stop\(\)"/,
            /\.disabled="!shown\.canPress"\s+@pointerdown="point\(button\.id, \$event\)"\s+@pointerup="release\(\)"\s+@pointercancel="release\(\)"\s+@lostpointercapture="release\(\)"\s+@pointermove="move\(\$event\)"\s+@mouseup="release\(\)"\s+@keydown="pressKey\(button\.id, \$event\)"\s+@keyup="release\(\)"\s+@blur="blur\(button\.id\)"/,
            /touch-action: none;/,
            /\*if="shown\.changesGear">\{\{text\('remote\.gear'\)\}\}/,
            /\*if="shown\.mayTurn"[^>]*>\s*<b>⚠ \{\{text\('remote\.mayTurn'\)\}\}/,
            /\{\{shown\.status\}\}/,
            /\*if="shown\.hasOldFault">\{\{text\('remote\.oldFault'\)\}\}/,
            /text\('remote\.dangerWheel'\)[^]*text\('remote\.dangerSwitch'\)[^]*text\('remote\.dangerIgnored'\)/,
        ],
        'app-settings.component.ts': [
            /<language-choice><\/language-choice>/,
            /@choose="chooseAfterWriting\(\$event\.detail\)"/,
            /@choose="chooseProof\(\$event\.detail\)"/,
        ],
        'app-welcome.component.ts': [
            /<language-choice><\/language-choice>/,
            /<terms-text><\/terms-text>/,
        ],
        'i18n/language-choice.component.ts': [
            /@change="choose\(\$event\.target\)"/,
            /\.selected="item\.id === selected"/,
            /<div role="status">\s*<span \*if="isLoading">\{\{text\('language\.loading'\)\}\}/,
            /<div \*if="isMissing && !isLoading">[^]*language\.failed[^]*@click="retry\(\)"/,
        ],
        'i18n/terms-text.component.ts': [
            /<p \*if="isForeign">\{\{text\(note\)\}\}<\/p>/,
            /<button \*if="hasTranslation" @click="toggle\(\)">/,
            /<div #ref="terms" lang="\{\{language\}\}" dir="\{\{direction\}\}">/,
        ],
        'mark-label.component.ts': [
            // Without this, a press on the old confirmation can set no mark.
            /:host \{[^}]*\n\s*pointer-events: none;/,
            // A new element for each mark, so that the next one is noticed. The
            // recording bar already tells screen readers.
            /\*for="mark of shown track mark\.id"\s+class="set"\s+aria-hidden="true"/,
            /class="size" aria-hidden="true"/,
        ],
        'recording-bar.component.ts': [
            /<mark-label\s+\.label="text\('capture\.mark'\)"/,
            /\*if="hasScript" class="line" role="status">[^]*\{\{line\}\}/,
            /\.disabled="!canGoBack" @click="back\(\)"/,
            /\*if="canSkip" @click="skip\(\)"/,
            /@pointerdown="press\(\$event\)"\s+@click="mark\(\$event\)"/,
            /<div role="status">\{\{news\}\}/,
            /@click="close\(\)"/,
            // It is there before its text, and also without the bar.
            /<\/div>\s*<div class="visually-hidden" role="status">\{\{announcement\}\}/,
        ],
        'ride-compare.component.ts': [
            /\*for="warning of title\.warnings[^>]*>\s*⚠ \{\{title\.label\}\}: \{\{warning\}\}/,
            /<p \*if="group\.lacksData" class="text">\{\{group\.help\}\}/,
            /<more-help\s+\*if="group\.help && !group\.lacksData"\s+\.help="group\.help"/,
        ],
        'ride-controls.component.ts': [
            /<span role="alert">\{\{error\}\}/,
            /@click="start\(\)"/,
            // The button at the place of the first one changes nothing.
            /\*if="phase === 'recording' && !isAsking"[^>]*@click="ask\(\)"/,
            /aria-label="\{\{text\('ride\.stopQuestion'\)\}\}"\s*>\s*<button #ref="keepButton" class="main" @click="keep\(\)">[^]*#ref="storeButton" class="main" @click="stop\(\)"/,
            /isAsking"\s+#ref="question"/,
            /class="\{\{isNotice \? 'notice' : ''\}\}">\{\{hint\}\}/,
            /<div \*if="cutOff" class="notice">\s*<span>⚠ \{\{text\('ride\.cutOffNews'\)\}\}/,
        ],
        'ride-list.component.ts': [
            /question="ride\.deleteQuestion"/,
            /\.details="item\.deleteDetails"\s+@confirm="remove\(item\.id\)"/,
            /\*if="!item\.inOtherTab" class="buttons"/,
            /<button \.disabled="isOpening" @click="openFile\(\)">/,
            /<p role="status">\{\{opening\}\}/,
        ],
        'ride-speedometer.component.ts': [
            // The explanation is before the button that asks.
            /<i18n-html id="gps\.explainHtml"><\/i18n-html>[^]*@click="turnOn\(\)"/,
            /class="speed">\{\{speed\}\}/,
            /<p \*if="derived">\{\{text\('gps\.derived'\)\}\}/,
        ],
        'ride-view.component.ts': [
            /\*for="warning of warnings[^>]*>\s*⚠ \{\{warning\}\}/,
            // The warning is always there, also when there is nothing to choose.
            /<p id="places-help" class="notice">\s*⚠ \{\{text\('ride\.placesHelp'\)\}\}/,
            /<label \*if="hasHills" class="check"\s*><input\s+type="checkbox"\s+aria-describedby="places-help"\s+\.checked="places\.hills"\s+@change="include\('hills', \$event\.target\.checked\)"/,
            /<label \*if="hasPlaces" class="check"\s*><input\s+type="checkbox"\s+aria-describedby="places-help"\s+\.checked="places\.positions"\s+@change="include\('positions', \$event\.target\.checked\)"/,
            /\.details="deleteDetails"/,
        ],
        'app-throttle.component.ts': [
            /⚠ \{\{text\('throttle\.safety'\)\}\}[^]*text\('throttle\.wires'\)/,
            /@input="type\('supply', 1, \$event\.target\.value\)"\s+@change="finish\(\)"/,
            /role="group"\s+aria-label="\{\{column\.label\}\}"/,
            /@input="type\(column\.id, row, \$event\.target\.value\)"\s+@change="finish\(\)"/,
            /<div role="status">\s*<p \*if="problem" class="notice">\{\{problem\}\}<\/p>\s*<p \*if="spread" class="notice">⚠ \{\{spread\}\}<\/p>\s*<p \*if="conclusion">\{\{conclusion\}\}/,
            /text\('throttle\.now', \{value: row\.now\}\)\}\}\s*<b>\{\{row\.verdict\}\}/,
            /text\('throttle\.suggested', \{value: row\.suggested\}\)/,
            /<div \*if="canUse">[^]*@click="use\(\)"/,
        ],
        'controller-dangerous.component.ts': [
            /href="\/remote"/,
            /href="\/firmware"/,
        ],
        'app-firmware.component.ts': [
            /text\('firmware\.dangerFile'\)[^]*text\('firmware\.dangerFail'\)[^]*text\('firmware\.dangerReady'\)/,
            /\.disabled="!canStart" @click="start\(\)"/,
            /\*if="hasAdapter && isSilent"[^>]*>\s*⚠ \{\{text\('firmware\.silent'\)\}\}/,
            /\*if="canCancel">\s*<button @click="cancel\(\)"/,
            /\*if="isBroken">\s*\{\{text\(isDirect \? 'firmware\.retryDirect' :\s*'firmware\.retry'\)\}\}/,
            /\*if="isConfirmed">\{\{text\('firmware\.confirmed'\)\}\}/,
            /<progress \*if="hasProgress" max="1" value="\{\{progress\}\}">/,
            // While it updates, and after that
            /<progress \*if="!hasProgress"><\/progress>\s*<p \*if="hasSignals">\{\{text\('firmware\.signals'\)\}\}/,
            /<p \*if="hasSignals">\{\{text\('firmware\.signals'\)\}\}<\/p>\s*<button @click="again\(\)"/,
        ],
        'app-unlock.component.ts': [
            /⚠ \{\{text\('unlock\.limitRisk'\)\}\}[^]*text\('unlock\.others'\)/,
            /\.disabled="limit === null"\s+@click="start\(\)"/,
            /@input="type\(\$event\.target\.value\)"\s+@change="finish\(\)"/,
            /<progress><\/progress>\s*<p>\{\{text\('unlock\.keep'\)\}\}/,
            /<p \*if="!isUnlocked">\s*<a class="button" href="\/write"/,
            /<p \*if="mayHaveMagic">\{\{text\('unlock\.undervoltageRisk'\)\}\}/,
            /<p \*if="needsPage">\s*<button @click="showWrite\(\)">/,
        ],
        'controller-settings.component.ts': [
            /<p \*if="group\.id === 'throttle'"[^>]*>\s*<a class="button" href="\/throttle"/,
        ],
        'setting-field.component.ts': [
            /class="field \{\{field\.changed \? 'changed' : ''\}\}"/,
            // One button with the icon, the name, and the icon in words
            /<button\s+class="name"\s+aria-expanded="\{\{open \? 'true' : 'false'\}\}"\s+@click="toggle\(\)"\s*>\s*<info-icon \.careful="field\.careful\.length > 0"><\/info-icon>\s*<span class="title"[^]*?<span class="visually-hidden"\s*>\{\{text\(field\.careful\.length \? 'info\.careful' :\s*'info\.plain'\)\}\}<\/span\s*>\s*<\/button>/,
            /\*for="risk of field\.careful track risk\.text"\s+class="careful"\s*>\s*<b\s*><info-icon \.careful="true"><\/info-icon\s*><span>\{\{risk\.title\}\}<\/span><\/b\s*>\s*\{\{risk\.text\}\}/,
            /\.value="field\.text"\s+@pointerdown="press\(\$event\.target\)"\s+@click="tap\(\$event\.target\)"\s+@input="type\(\$event\.target\.value\)"\s+@keydown\.enter="commit\(\)"\s+@blur="commit\(\)"/,
            /@change="choose\(\$event\.target\.value\)"\s+@blur="commit\(\)"/,
            /\*if="error"[^>]*>\s*<span role="alert">⚠ \{\{error\}\}/,
            /\*if="unlimited"/,
            /\*if="full" class="note">\{\{full\}\}/,
            /<optgroup\s+\*if="field\.unknownChoices\.length"/,
            // It has to be there before its text, to be announced.
            /<div\s+id="\{\{field\.id\}\}-remark"[^>]*role="status"\s*>\s*\{\{remark\}\}/,
        ],
        'shared/info-icon.component.ts': [
            /aria-hidden="true"/,
            /class="\{\{careful \? 'careful' : ''\}\}"/,
            /<path d="\{\{careful \? triangle : circle\}\}">/,
        ],
        'controller-ports.component.ts': [
            /⚠ \{\{text\('ports\.outputRisk'\)\}\}/,
        ],
        'app-connect.component.ts': [
            /<adapter-link><\/adapter-link>\s*<a class="button" href="\/adapter">/,
            /<docs-link page="guides\/connecting"><\/docs-link>/,
        ],
        'shared/confirm-dialog.component.ts': [
            /<button #ref="keep" @click="cancel\(\)">\s*\{\{question\.cancel \|\| text\('action\.keep'\)\}\}/,
            /<button \*if="question\.other" @click="confirm\('other'\)">\s*\{\{question\.other\}\}/,
            /<button\s+class="danger"\s+\.disabled="left > 0"\s+@click="confirm\(\)"\s*>\s*\{\{question\.action\}\}/,
            // The seconds are only shown, and the end of them is said once.
            /<p id="confirm-wait" class="visually-hidden">\s*\{\{text\('confirm\.wait'/,
            /<p aria-hidden="true">\s*\{\{text\(left \? 'confirm\.left' : 'confirm\.ready'/,
            /role="status">\s*\{\{left \? '' : text\('confirm\.ready'\)\}\}/,
            /href="\{\{question\.link\.url\}\}"/,
            /@cancel\.prevent="cancel\(\)"/,
            /@keydown="key\(\$event\)"/,
            // The focus must not start on a button.
            /<h2 #ref="heading" id="confirm-title" tabindex="-1" autofocus>/,
            /aria-describedby="confirm-warning confirm-details confirm-question confirm-note confirm-wait"/,
            /id="confirm-question"[^>]*>\s*\{\{question\.question\}\}/,
            /id="confirm-note">\s*\{\{question\.note\}\}/,
            /id="confirm-warning" class="warning">\s*\{\{question\.warning\}\}/,
        ],
    })) {
        const code = read(file);

        for (const binding of bindings) {
            it(`${file} has ${binding.source.slice(0, 60)}`, () =>
                assert.match(code, binding));
        }
    }

    it('only one element of the question gets the focus', () => {
        const code = read('shared/confirm-dialog.component.ts');
        assert.equal(code.match(/\sautofocus\b/g)!.length, 1);
    });
});
