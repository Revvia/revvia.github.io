# Translating Revvia

The English texts are in `en-us*.ts` in this folder. Every other language has a folder, such as `tr`, with a file for each of the English ones, the same IDs and the same order. A translator only changes the files in the folder of one language, so many can work at the same time.

| File                                                               | What is in it                                                                                           |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `README.md`                                                        | Who made and checked it, the glossary, and words that a native speaker has to decide                    |
| `index.ts`, `adapter.ts`, `capture.ts`, `controller.ts`, `ride.ts` | The texts. Those of `en-us-remote.ts`, `en-us-firmware.ts` and `en-us-unlock.ts` are in `controller.ts` |
| `terms.ts`                                                         | The terms of use. Only there when they are translated                                                   |
| `info.ts`                                                          | Name and direction. `isUnfinished` hides the language, except on the development server                 |
| `check.ts`                                                         | For the tests: the words for "not", and texts that are the same as in English on purpose                |
| `english.json`                                                     | For the tests: which English text each translation belongs to. Only `npm run translated` writes it      |

The English texts are short, and don't say how sure a claim is or who tried it. The [documentation](https://revvia.github.io/docs/) does that.

## Translating a language

1. Read "Rules" and "Plurals" below. Then fill in the glossary in the `README.md` of your language, and use those words everywhere.
2. Translate the safety texts first: everything that starts with `safety.`, `risk.`, `faultHelp.`, `dangerous.`, `firmware.`, `unlock.`, `write.`, `notice.write.`, `problem.firmware`, `problem.unlock` or `problem.write`, then the others in `isSafety()` in `test/translations.test.ts`. Never copy the texts of another language into yours: a missing text is shown in English, a copied one in the wrong language.
3. Translate all other texts, in the order of the English files. Keep the comments between them.
4. Run `npx prettier --write src/lang/<language>`, `npm run translated -- <language> new` and `npm test`. The test lists what is still missing, as soon as that is less than half. If it misses a "not" that is there, add the word in `check.ts`.
5. Look at every page: `npm install`, `npm start`, then open the address that it says and choose the language in the App Settings. Open a settings file on the File tab, change something, and look at the page for writing. Open a ride file on the Ride page. Use a small screen (375 px) and large text (200 %) too. The header, the tabs, the buttons and the bar below the page have little room, so use short words there.
6. Translate the terms of use, see below. Then add `export { terms } from './terms';` to `index.ts`, as in `tr`.
7. A second translator checks everything, see "What the tests can't find".
8. Delete `isUnfinished` in `info.ts` and update the `README.md` of the language. Whoever merges it adds the language to the README of the project.

**A language that has no folder yet:** copy one without texts, change the names in it, and add it to `ALL_LANGUAGES` in `src/i18n/languages.ts`.

## When a text changes

`english.json` in the folder of a language has two marks for every translated text: one of the English text that was translated, and one of the translation. `npm test` fails when either of them changed, and names the IDs.

- **The English text changed:** translate it again, or delete the translation. Then English is shown until somebody translates it. Never leave the old one: it can say that something is safe that isn't any more.
- **Only the translation changed:** compare it with the English text again.

Then say that you did that: `npm run translated -- tr edit.riskNote ports.intro`. It wants the IDs, so that nobody marks all of them by accident. `new` stands for all that have no mark yet.

## What the tests can't find

The tests find missing placeholders, tags, links and numbers, wrong names of buttons, English warnings, texts of another language, and most warnings that lost a "not". They only count such words. They can't tell whether a sentence means the same: swapped texts, "above" instead of "below", a "not" at the wrong place, or a warning that became weaker. Only a second translator finds those, who reads every safety text and translates the terms back.

## Rules

- **Never make a warning weaker or stronger.** People change motor controllers with this. Keep "may", "can" and "probably": they say what nobody knows for sure. Keep who says it, such as "A manual says". Don't leave out anything, also when it seems to be said twice.
- When something is unclear, ask instead of guessing. A missing text is shown in English, which is better than a wrong one.
- When a text names a button, a tab, a page or a part of a page, use exactly the text that is there. `npm test` checks the ones that it knows (`NAMED` in `test/translations.test.ts`). In a language with cases, keep the name unchanged and in quotes, and put a word such as "button" before it.
- Be polite and simple. Short sentences, no slang, and the words that people use who build electric vehicles.
- `{name}` is replaced by a value. Keep all of them. They can be in another place in the sentence. Values have no grammar, so write the sentence in a way that needs no ending on them, such as "Undo: {field}".
- Some texts are put into others: `{changes}` is `changes.one`, `changes.many` or `changes.some`, and `{size}`, `{used}` and `{left}` are `capture.megabytes`.
- When the English text starts with a space, the translation has to as well.
- `edit.range` has a unit after it, such as "0 to 100 %".
- Write numbers with the digits 0 to 9, also in Arabic, Japanese and Chinese, and never as a word where English has digits.
- Numbers in a text have the decimal sign of the language. But settings always have a point, on the screen and in what the user types, so the texts about fields say "point".
- These stay as they are: units (km/h, RPM, V, A), names of products and models, "Revvia CAN Bridge", commands and file names, and names from the original software in quotes, such as "Secure boot". People look for those in the original software.
- `portPartOriginal.*` keeps the English "Page 5". Texts of the original software, such as "Page 2, Low(%) left, 低速", are not in the language files, because they are only for finding a setting there.

## Plurals

A language can have more texts for one ID, for some numbers. Add `#`, the name of the placeholder and the category of [Intl.PluralRules](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules) to the ID. The text without it is for all other numbers. In Russian, for example:

```ts
'changes.many': '{count} изменений',
'changes.many#count.few': '{count} изменения',
'changes.many#count.one': '{count} изменение',
```

Only add those that differ from the normal text. If a text has two numbers, use the one that the word belongs to. These have a number with a word that can change: `capture.recordingDetails`, `capture.deleteDetails` and `capture.result.*` (`frames`), `changes.many` (`count`), `changes.some` (`total`), `confirm.wait` (`count`), `problem.fileCount` (`count`), `ride.warning.hidden` (`count`), `write.interrupted` (`total`) and `write.missingMany` (`count`). `changes.one` and `write.missingOne` are only for exactly 1. Where a form is difficult, write the sentence with the number at the end instead.

## The terms of use

They are in `terms.ts` of a language, and not with its other texts. They have rules of their own:

- Translate them completely and exactly: the same sections in the same order, nothing added, left out, softened or made stricter. The legal meaning is more important than a nice style.
- A second translator, who didn't make the translation, checks every version of it. They translate it back to English without looking at the English text, and then both are compared, sentence by sentence. Do this again after every change, also a small one.
- Never make `terms.ts` before they are translated and checked, and never copy it from another language.
- The app says above them that this is a translation made with machine help, and that the English text applies if they differ. The English terms are one tap away. Don't remove that.
- `version` is the `TERMS_VERSION` that was translated, and `english` is the hash of those English terms. A translation that belongs to another version, or doesn't have the same parts, isn't shown at all. Then everybody sees the English terms, never a mixture.
- When the English terms change, `npm test` fails until `TERMS_VERSION` is increased. That makes all translations outdated. Only change `version` and `english` of a translation after it was translated and checked again. After every change of a translation, `npm run translated -- <language> terms`.
- A translation is no reason to increase `TERMS_VERSION`. Nobody has to agree again because of another language.

## Glossary

The words of each language are in the `README.md` of its folder.

| English                                 | What it means here                                                          |
| --------------------------------------- | --------------------------------------------------------------------------- |
| controller                              | The Votol motor controller. Never the person who drives, and not a program  |
| driver (software)                       | A program of the system for a device, such as gs_usb                        |
| rider, driver                           | The person                                                                  |
| vehicle                                 | Any electric vehicle, not only a motorcycle                                 |
| original software                       | EM_v3-40, the program of Votol                                              |
| settings                                | The values in the controller                                                |
| live data                               | Values that the controller sends while connected                            |
| dashboard                               | The tab with live data                                                      |
| display, speedometer                    | The one of the vehicle                                                      |
| fault                                   | Something the controller reports as wrong                                   |
| problem report                          | The file with everything sent and received                                  |
| author                                  | Who makes Revvia                                                            |
| to store                                | To keep on this device, in the browser                                      |
| to save                                 | To make a file                                                              |
| to record, recording                    | CAN frames or a ride                                                        |
| to upload                               | To send to the internet. For firmware: to put it into the controller        |
| to discard                              | To forget changes that were not used                                        |
| to undo                                 | To go back to the value before                                              |
| battery                                 | The large one that drives the vehicle                                       |
| battery current, bus current            | Between battery and controller                                              |
| phase current                           | Between controller and motor                                                |
| voltage                                 |                                                                             |
| rated voltage                           | What it is made for                                                         |
| overvoltage, undervoltage               | Above or below the limit                                                    |
| overcurrent                             |                                                                             |
| limit                                   | A value that must not be passed                                             |
| throttle                                | The control for the speed: a grip, a lever or a pedal. Use a word for all   |
| closed throttle, full throttle          | Not used, used all the way                                                  |
| gear: low, mid, high, sport             | Speed levels, not a gearbox                                                 |
| motor with a gearbox                    | Has real gears                                                              |
| reverse                                 | Driving backwards                                                           |
| park                                    | Standing with the drive locked                                              |
| side stand                              |                                                                             |
| brake lever, brake switch               |                                                                             |
| regenerative braking, regen             | Braking with the motor, which charges the battery                           |
| flux weakening                          | Faster than the rated speed, with less torque                               |
| pole pairs                              | Of the magnets in the motor                                                 |
| Hall sensor                             | Measures the position of the motor                                          |
| to run away                             | The motor turns without control                                             |
| driven wheel                            | The wheel that the motor turns                                              |
| hub motor, mid-drive motor              | In the wheel, in the frame                                                  |
| soft start                              | Gentle acceleration from standing                                           |
| safe start                              | A switch has to be used first. "Safety switch" must not mean a security key |
| walk assist                             | The motor helps when pushing                                                |
| cruise control                          | Keeps the speed                                                             |
| speed limiter                           |                                                                             |
| hill descent control, hill hold control |                                                                             |
| limp home                               | Slow driving after a fault                                                  |
| main relay, pre-charge                  | Connects the battery, fills the capacitors first                            |
| port                                    | A pin of the controller with a function. Also the USB port                  |
| function (of a port)                    |                                                                             |
| momentary                               | A button that springs back                                                  |
| active high, active low                 | Which voltage means "on"                                                    |
| calibration                             | Correcting a measured value                                                 |
| CAN bus                                 |                                                                             |
| CAN ID                                  |                                                                             |
| serial port                             | How the computer shows some adapters                                        |
| to confirm (frames)                     | What every active device on the CAN bus does                                |
| to disturb (the CAN bus)                | The messages of others get lost. Not to break the wires                     |
| to only listen, listen-only             |                                                                             |
| frame                                   | One message on the CAN bus                                                  |
| adapter                                 | Between the vehicle and the phone or computer                               |
| board                                   | The bare AtomS3-Lite, before it is an adapter                               |
| light                                   | The colored LED on the adapter                                              |
| firmware                                | The program in the adapter or the controller                                |
| to install                              | To put a firmware on the adapter                                            |
| to overwrite                            | What was there before is lost                                               |
| plug                                    |                                                                             |
| serial connector                        | The one of the controller                                                   |
| terminating resistor                    | 120 ohms at the end of the bus                                              |
| mark                                    | A moment that the user marks while recording                                |
| ride                                    | From start to stop                                                          |
| elevation                               | Height above the sea                                                        |
| hill, climb, descent                    |                                                                             |
| key interlock                           | A function that keeps the motor from running                                |
| position                                | From GPS                                                                    |
| graph                                   |                                                                             |
| tab, page                               | Of the app                                                                  |
| backup                                  | A file with the settings                                                    |
| terms of use                            |                                                                             |
| to restart, restart                     | To turn the controller off and on                                           |
| to write, a write                       | To send settings to the controller, not to a file                           |
| to read back                            | To read the settings again after writing                                    |
| self-learning                           | The controller turns the motor by itself to measure it                      |
| brand                                   | A setting with a number for the maker of the vehicle                        |
| factory mode                            | A write then stores no settings                                             |
| data without a known meaning            |                                                                             |
