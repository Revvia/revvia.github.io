# Translating Revvia

The English texts are in `en-us*.ts` in this folder. Every other language has a folder, such as `tr`, with a file for each of the English ones, the same IDs and the same order.

## Adding a language

1. Add a column to the glossary below first, and use those words everywhere.
2. Make a folder with the same files as `tr`, but without any texts, and without `terms.ts` and its line in `index.ts`. Never start with the texts of another language: what isn't translated yet would be shown in that one. A missing text is shown in English.
3. Add it to `LANGUAGES` in `src/i18n/languages.ts`, with its name in the language itself and its direction. Add its words for "not" to `NOT` in `test/translations.test.ts`.
4. Translate. Start with the safety texts: everything that starts with `safety.`, `risk.`, `faultHelp.` and `dangerous.`, then the others in `isSafety()` in `test/translations.test.ts`. A language doesn't have to be complete.
5. Run `npm run translated -- <language> new`, then `npm test`. See below for what the tests find.
6. Look at every page: `npm install`, `npm start`, then open the address that it says and choose the language in the App Settings. Open a settings file on the File tab and a ride file on the Ride page to see most texts without a vehicle. Use a small screen (375 px) and large text too. The header, the tabs and the bar below the page have little room.
7. Translate the terms of use, see below, and add the language to "State" below and to the README of the project.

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
- When a text names a button, a tab, a page or a part of a page, use exactly the text that is there. `npm test` checks the ones that it knows (`NAMED` in `test/translations.test.ts`).
- Be polite and simple. Short sentences, no slang, and the words that people use who build electric motorcycles.
- `{name}` is replaced by a value. Keep all of them. They can be in another place in the sentence. Values have no grammar, so write the sentence in a way that needs no ending on them, such as "Undo: {field}".
- Some texts are put into others: `{changes}` is `changes.one`, `changes.many` or `changes.some`, `{size}`, `{used}` and `{left}` are `capture.megabytes`, and `{step}` is the name of a step.
- When the English text starts with a space, the translation has to as well.
- `edit.range` has a unit after it, such as "0 to 100 %".
- Numbers in a text have the decimal sign of the language. But settings always have a point, on the screen and in what the user types, so the texts about fields say "point".
- These stay as they are: units (km/h, RPM, V, A), names of products and models, "Revvia Adapter", "BLE Adapter", commands and file names, and names from the original software in quotes, such as "Secure boot". People look for those in the original software.
- `portPartOriginal.*` keeps the English "Page 5". Texts of the original software, such as "Page 2, Low(%) left, 低速", are not in the language files, because they are only for finding a setting there.
- `ENGLISH_ONLY` in `src/i18n/languages.ts` has the texts that go into files. The author has to read those, so they are not translated.

## Plurals

A language can have more texts for one ID, for some numbers. Add `#`, the name of the placeholder and the category of [Intl.PluralRules](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules) to the ID. The text without it is for all other numbers. In Russian, for example:

```ts
'changes.many': '{count} изменений',
'changes.many#count.few': '{count} изменения',
'changes.many#count.one': '{count} изменение',
```

## The terms of use

They are in `terms.ts` of a language, and not with its other texts. They have rules of their own:

- Translate them completely and exactly: the same sections in the same order, nothing added, left out, softened or made stricter. The legal meaning is more important than a nice style.
- A second translator, who didn't make the translation, checks every version of it. They translate it back to English without looking at the English text, and then both are compared, sentence by sentence. Do this again after every change, also a small one.
- Never make `terms.ts` before they are translated and checked, and never copy it from another language.
- The app says above them that this is a translation made with machine help, and that the English text applies if they differ. The English terms are one tap away. Don't remove that.
- `version` is the `TERMS_VERSION` that was translated, and `english` is the hash of those English terms. A translation that belongs to another version, or doesn't have the same parts, isn't shown at all. Then everybody sees the English terms, never a mixture.
- When the English terms change, `npm test` fails until `TERMS_VERSION` is increased. That makes all translations outdated. Only change `version` and `english` of a translation after it was translated and checked again. After every change of a translation, `npm run translated -- <language> terms`.
- A translation is no reason to increase `TERMS_VERSION`. Nobody has to agree again because of another language.

## State

| Language       | Made by | Checked by a native speaker | Terms translated back by a second translator                                                                  |
| -------------- | ------- | --------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Turkish (`tr`) | Machine | No                          | Version 1: yes, by machine, on 2026-12-27. Version 2 (new: SETTINGS): not yet, so the English terms are shown |

## Glossary

| English                                 | What it means here                                                                                                   | Turkish                                     |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| controller                              | The Votol motor controller. Never the person who drives, and not a program                                           | motor sürücüsü                              |
| driver (software)                       | A program of the system for a device, such as gs_usb                                                                 | aygıt sürücüsü                              |
| rider, driver                           | The person                                                                                                           | kullanıcı                                   |
| vehicle                                 | Any electric vehicle, not only a motorcycle                                                                          | araç                                        |
| original software                       | EM_v3-40, the program of Votol                                                                                       | orijinal yazılım                            |
| settings                                | The values in the controller                                                                                         | ayarlar                                     |
| live data                               | Values that the controller sends while connected                                                                     | canlı veriler                               |
| dashboard                               | The tab with live data                                                                                               | gösterge paneli                             |
| display, speedometer                    | The one of the vehicle                                                                                               | gösterge, hız göstergesi                    |
| fault                                   | Something the controller reports as wrong                                                                            | arıza                                       |
| problem report                          | The file with everything sent and received                                                                           | sorun raporu                                |
| author                                  | Who makes Revvia (in the terms: yazar)                                                                               | geliştirici                                 |
| to store                                | To keep on this device, in the browser                                                                               | saklamak                                    |
| to save                                 | To make a file                                                                                                       | kaydetmek                                   |
| to record, recording                    | CAN frames or a ride                                                                                                 | kaydetmek, kayıt                            |
| to upload                               | To send to the internet. For firmware: to put it into the controller                                                 | yüklemek; yazılım yükleme                   |
| to discard                              | To forget changes that were not used                                                                                 | vazgeçmek, silmek                           |
| to undo                                 | To go back to the value before                                                                                       | geri almak                                  |
| battery                                 | The large one that drives the vehicle                                                                                | batarya                                     |
| battery current, bus current            | Between battery and controller                                                                                       | batarya akımı (bara akımı)                  |
| phase current                           | Between controller and motor                                                                                         | faz akımı                                   |
| voltage                                 |                                                                                                                      | voltaj                                      |
| rated voltage                           | What it is made for                                                                                                  | nominal voltaj                              |
| overvoltage, undervoltage               | Above or below the limit                                                                                             | aşırı voltaj, düşük voltaj                  |
| overcurrent                             |                                                                                                                      | aşırı akım                                  |
| limit                                   | A value that must not be passed                                                                                      | sınır                                       |
| throttle                                | The handle for the speed                                                                                             | gaz kolu                                    |
| closed throttle, full throttle          | Not turned, turned all the way                                                                                       | kapalı gaz kolu, tam gaz                    |
| gear: low, mid, high, sport             | Speed levels, not a gearbox                                                                                          | vites: düşük, orta, yüksek, spor            |
| motor with a gearbox                    | Has real gears                                                                                                       | dişli kutulu motor                          |
| reverse                                 | Driving backwards                                                                                                    | geri, geri vites                            |
| park                                    | Standing with the drive locked                                                                                       | park                                        |
| side stand                              |                                                                                                                      | yan ayak                                    |
| brake lever, brake switch               |                                                                                                                      | fren kolu, fren anahtarı                    |
| regenerative braking, regen             | Braking with the motor, which charges the battery                                                                    | rejeneratif frenleme                        |
| flux weakening                          | Faster than the rated speed, with less torque                                                                        | akı zayıflatma                              |
| pole pairs                              | Of the magnets in the motor                                                                                          | kutup çifti                                 |
| Hall sensor                             | Measures the position of the motor                                                                                   | Hall sensörü                                |
| to run away                             | The motor turns without control                                                                                      | kontrolden çıkmak                           |
| driven wheel                            | The wheel that the motor turns                                                                                       | tahrik tekerleği                            |
| hub motor, mid-drive motor              | In the wheel, in the frame                                                                                           | hub motor, orta motor                       |
| soft start                              | Gentle acceleration from standing                                                                                    | yumuşak kalkış                              |
| safe start                              | A switch has to be used first. That one is "emniyet anahtarı", not "güvenlik anahtarı", which is also a security key | güvenli başlatma                            |
| walk assist                             | The motor helps when pushing                                                                                         | itme desteği                                |
| cruise control                          | Keeps the speed                                                                                                      | hız sabitleyici                             |
| speed limiter                           |                                                                                                                      | hız sınırlayıcı                             |
| hill descent control, hill hold control |                                                                                                                      | yokuş iniş kontrolü, yokuşta tutma kontrolü |
| limp home                               | Slow driving after a fault                                                                                           | eve dönüş modu                              |
| main relay, pre-charge                  | Connects the battery, fills the capacitors first                                                                     | ana röle, ön şarj                           |
| port                                    | A pin of the controller with a function. Also the USB port                                                           | port                                        |
| function (of a port)                    |                                                                                                                      | işlev                                       |
| momentary                               | A button that springs back                                                                                           | yaylı buton                                 |
| active high, active low                 | Which voltage means "on"                                                                                             | yüksek seviyede etkin, düşük seviyede etkin |
| calibration                             | Correcting a measured value                                                                                          | kalibrasyon                                 |
| CAN bus                                 |                                                                                                                      | CAN hattı                                   |
| CAN ID                                  |                                                                                                                      | CAN kimliği                                 |
| serial port                             | How the computer shows some adapters                                                                                 | seri port                                   |
| to confirm (frames)                     | What every active device on the CAN bus does                                                                         | onaylamak                                   |
| to disturb (the CAN bus)                | Not "hattı bozmak", which can mean to break the wires                                                                | CAN hattındaki iletişimi bozmak             |
| to only listen, listen-only             |                                                                                                                      | yalnızca dinlemek, yalnızca dinleme modu    |
| frame                                   | One message on the CAN bus                                                                                           | çerçeve                                     |
| adapter                                 | Between the vehicle and the phone or computer                                                                        | adaptör                                     |
| plug                                    |                                                                                                                      | fiş                                         |
| serial connector                        | The one of the controller                                                                                            | seri bağlantı soketi                        |
| terminating resistor                    | 120 ohms at the end of the bus                                                                                       | sonlandırma direnci                         |
| mark                                    | A moment that the user marks while recording                                                                         | işaret                                      |
| ride                                    | From start to stop                                                                                                   | sürüş                                       |
| elevation                               | Height above the sea                                                                                                 | yükseklik                                   |
| hill, climb, descent                    |                                                                                                                      | yokuş, tırmanış, iniş                       |
| key interlock                           | A function that keeps the motor from running. The word is unsure, see below                                          | kontak blokajı                              |
| position                                | From GPS                                                                                                             | konum                                       |
| graph                                   |                                                                                                                      | grafik                                      |
| tab, page                               | Of the app                                                                                                           | sekme, sayfa                                |
| backup                                  | A file with the settings                                                                                             | yedek                                       |
| terms of use                            |                                                                                                                      | kullanım koşulları                          |

**For a native speaker who knows Votol to decide:** "motor sürücüsü" or "kontrolcü" for controller, "eve dönüş modu" for limp home, "park tutma algılama" for park hold detection, "kontak blokajı" for key interlock, "sönümleme" for damping, "zayıf akı" for weak flux, "yumuşak düşük voltaj" for soft undervoltage, and "sürme devresi arızası" (`fault.19`).
