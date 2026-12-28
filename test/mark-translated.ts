import { currentMarks, marksFile, readMarks, updateMarks } from './translated';
import { ALL_LANGUAGES } from '../src/i18n/languages';
import { writeFileSync } from 'node:fs';

// npm run translated -- <language> <IDs, or "new">
// Say with this that a translation fits its English text. Look at them first.
const [tag, ...ids] = process.argv.slice(2);

try {
    if (!tag || !ALL_LANGUAGES[tag] || tag === 'en-US') {
        throw new Error(`Not a translated language: ${tag}`);
    }

    const marks = updateMarks(
        readMarks(tag),
        currentMarks(await ALL_LANGUAGES[tag].load()),
        ids
    );
    writeFileSync(marksFile(tag), `${JSON.stringify(marks, null, 4)}\n`);
    process.stdout.write(`${Object.keys(marks).length} texts are marked\n`);
} catch (error) {
    process.stderr.write(`${(error as Error).message}\n`);
    process.exitCode = 1;
}
