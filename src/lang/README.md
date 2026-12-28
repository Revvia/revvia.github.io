# Translating Revvia

The English texts are in `en-us*.ts` in this folder. Every other language has a folder, such as `tr`, with a file for each of the English ones, the same IDs and the same order.

## Adding a language

1. Copy the folder `tr`, translate the texts, and rename `trRide` and the others. Start with the safety texts: everything that starts with `safety.`, `risk.`, `faultHelp.` and `dangerous.`, then `connect.wiringSafety`, `connect.wiringMetacycle`, `capture.safetyHtml` and `gps.notice`.
2. Add it to `LANGUAGES` in `src/i18n/languages.ts`, with its name in the language itself and its direction.
3. Add a column to the glossary below first, and use those words everywhere.
4. Run `npm test`. It fails for unknown IDs, empty texts, and other placeholders, tags or links than in English. It lists texts that are missing. Those are shown in English, so a language doesn't have to be complete.
5. Look at every page on a small phone (375 px) and with large text. The header, the tabs and the bar below the page have little room.
6. Add the language to the README of the project.

## Rules

- **Never make a warning weaker or stronger.** People change motor controllers with this. Keep "may", "can" and "probably": they say what nobody knows for sure. Keep who says it, such as "A manual says". Don't leave out anything, also when it seems to be said twice.
- When something is unclear, ask instead of guessing. A missing text is shown in English, which is better than a wrong one.
- When a text names a button, a tab or a page, use exactly the text of that button. `npm test` checks the ones that it knows (`NAMED` in `test/translations.test.ts`).
- Be polite and simple. Short sentences, no slang, and the words that people use who build electric motorcycles.
- `{name}` is replaced by a value. Keep all of them. They can be in another place in the sentence. Values have no grammar, so write the sentence in a way that needs no ending on them, such as "Undo: {field}".
- Some texts are put into others: `{changes}` is `changes.one`, `changes.many` or `changes.some`, `{size}`, `{used}` and `{left}` are `capture.megabytes`, and `{step}` is the name of a step.
- `edit.range` has a unit after it, such as "0 to 100 %".
- Numbers in a text have the decimal sign of the language. But settings always have a point, on the screen and in what the user types, so the texts about fields say "point".
- These stay as they are: units (km/h, RPM, V, A), names of products and models, "Revvia Adapter", "BLE Adapter", commands and file names, and names from the original software in quotes, such as "Secure boot". People look for those in the original software.
- Texts of the original software, such as "Page 2, Low(%) left, 低速", are not in the language files, because they are only for finding a setting there.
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
- The app says above them that this is a translation made with machine help, and that the English text applies if they differ. The English terms are one tap away. Don't remove that.
- `version` is the `TERMS_VERSION` that was translated, and `english` is the hash of those English terms. A translation that belongs to another version, or doesn't have the same parts, isn't shown at all. Then everybody sees the English terms, never a mixture.
- When the English terms change, `npm test` fails until `TERMS_VERSION` is increased. That makes all translations outdated. Only change `version` and `english` of a translation after it was translated and checked again.
- A translation is no reason to increase `TERMS_VERSION`. Nobody has to agree again because of another language.

## State

| Language       | Made by | Checked by a native speaker | Terms translated back by a second translator |
| -------------- | ------- | --------------------------- | -------------------------------------------- |
| Turkish (`tr`) | Machine | No                          | No                                           |

## Glossary

| English                                 | What it means here                                                         | Turkish                                     |
| --------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------- |
| controller                              | The Votol motor controller. Never the person who drives, and not a program | motor sürücüsü                              |
| driver (software)                       | A program of the system for a device, such as gs_usb                       | aygıt sürücüsü                              |
| rider, driver                           | The person                                                                 | kullanıcı                                   |
| vehicle                                 | Any electric vehicle, not only a motorcycle                                | araç                                        |
| original software                       | EM_v3-40, the program of Votol                                             | orijinal yazılım                            |
| settings                                | The values in the controller                                               | ayarlar                                     |
| live data                               | Values that the controller sends while connected                           | canlı veriler                               |
| dashboard                               | The tab with live data                                                     | gösterge paneli                             |
| display, speedometer                    | The one of the vehicle                                                     | gösterge, hız göstergesi                    |
| fault                                   | Something the controller reports as wrong                                  | arıza                                       |
| problem report                          | The file with everything sent and received                                 | sorun raporu                                |
| author                                  | Who makes Revvia (in the terms: yazar)                                     | geliştirici                                 |
| to store                                | To keep on this device, in the browser                                     | saklamak                                    |
| to save                                 | To make a file                                                             | kaydetmek                                   |
| to record, recording                    | CAN frames or a ride                                                       | kaydetmek, kayıt                            |
| to upload                               | To send to the internet. For firmware: to put it into the controller       | yüklemek; yazılım yükleme                   |
| to discard                              | To forget changes that were not used                                       | vazgeçmek, silmek                           |
| to undo                                 | To go back to the value before                                             | geri almak                                  |
| battery                                 | The large one that drives the vehicle                                      | batarya                                     |
| battery current, bus current            | Between battery and controller                                             | batarya akımı (bara akımı)                  |
| phase current                           | Between controller and motor                                               | faz akımı                                   |
| voltage                                 |                                                                            | voltaj                                      |
| rated voltage                           | What it is made for                                                        | nominal voltaj                              |
| overvoltage, undervoltage               | Above or below the limit                                                   | aşırı voltaj, düşük voltaj                  |
| overcurrent                             |                                                                            | aşırı akım                                  |
| limit                                   | A value that must not be passed                                            | sınır                                       |
| throttle                                | The handle for the speed                                                   | gaz kolu                                    |
| closed throttle, full throttle          | Not turned, turned all the way                                             | kapalı gaz kolu, tam gaz                    |
| gear: low, mid, high, sport             | Speed levels, not a gearbox                                                | vites: düşük, orta, yüksek, spor            |
| motor with a gearbox                    | Has real gears                                                             | dişli kutulu motor                          |
| reverse                                 | Driving backwards                                                          | geri, geri vites                            |
| park                                    | Standing with the drive locked                                             | park                                        |
| side stand                              |                                                                            | yan ayak                                    |
| brake lever, brake switch               |                                                                            | fren kolu, fren anahtarı                    |
| regenerative braking, regen             | Braking with the motor, which charges the battery                          | rejeneratif frenleme                        |
| flux weakening                          | Faster than the rated speed, with less torque                              | akı zayıflatma                              |
| pole pairs                              | Of the magnets in the motor                                                | kutup çifti                                 |
| Hall sensor                             | Measures the position of the motor                                         | Hall sensörü                                |
| to run away                             | The motor turns without control                                            | kontrolden çıkmak                           |
| driven wheel                            | The wheel that the motor turns                                             | tahrik tekerleği                            |
| hub motor, mid-drive motor              | In the wheel, in the frame                                                 | hub motor, orta motor                       |
| soft start                              | Gentle acceleration from standing                                          | yumuşak kalkış                              |
| safe start                              | A switch has to be used first                                              | güvenli başlatma                            |
| walk assist                             | The motor helps when pushing                                               | itme desteği                                |
| cruise control                          | Keeps the speed                                                            | hız sabitleyici                             |
| speed limiter                           |                                                                            | hız sınırlayıcı                             |
| hill descent control, hill hold control |                                                                            | yokuş iniş kontrolü, yokuşta tutma kontrolü |
| limp home                               | Slow driving after a fault                                                 | eve dönüş modu                              |
| main relay, pre-charge                  | Connects the battery, fills the capacitors first                           | ana röle, ön şarj                           |
| port                                    | A pin of the controller with a function. Also the USB port                 | port                                        |
| function (of a port)                    |                                                                            | işlev                                       |
| momentary                               | A button that springs back                                                 | yaylı buton                                 |
| active high, active low                 | Which voltage means "on"                                                   | yüksek seviyede etkin, düşük seviyede etkin |
| calibration                             | Correcting a measured value                                                | kalibrasyon                                 |
| CAN bus                                 |                                                                            | CAN hattı                                   |
| CAN ID                                  |                                                                            | CAN kimliği                                 |
| frame                                   | One message on the CAN bus                                                 | çerçeve                                     |
| adapter                                 | Between the vehicle and the phone or computer                              | adaptör                                     |
| plug                                    |                                                                            | fiş                                         |
| serial connector                        | The one of the controller                                                  | seri bağlantı soketi                        |
| terminating resistor                    | 120 ohms at the end of the bus                                             | sonlandırma direnci                         |
| mark                                    | A moment that the user marks while recording                               | işaret                                      |
| ride                                    | From start to stop                                                         | sürüş                                       |
| elevation                               | Height above the sea                                                       | yükseklik                                   |
| hill                                    |                                                                            | yokuş                                       |
| position                                | From GPS                                                                   | konum                                       |
| graph                                   |                                                                            | grafik                                      |
| tab, page                               | Of the app                                                                 | sekme, sayfa                                |
| backup                                  | A file with the settings                                                   | yedek                                       |
| terms of use                            |                                                                            | kullanım koşulları                          |
