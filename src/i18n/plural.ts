import { Count } from './format';
import type { TextValues } from './fill-text';

// English has "1 change" and "2 changes" as two texts. Other languages have more
// forms, and need them in more places. So a language can add a text for some
// numbers next to the normal one. Its ID has the name of the number and the
// category from Intl.PluralRules after it:
//
//     'changes.many': '{count} изменений',
//     'changes.many#count.few': '{count} изменения',
//     'changes.many#count.one': '{count} изменение',

// The parts of such an ID
export const VARIANT = /^(.+)#(\w+)\.(zero|one|two|few|many|other)$/;

export const pluralId = (
    id: string,
    values: TextValues,
    rules: Intl.PluralRules,
    has: (id: string) => boolean
) => {
    for (const [name, value] of Object.entries(values)) {
        const number = value instanceof Count ? value.value : value;

        if (typeof number === 'number') {
            const variant = `${id}#${name}.${rules.select(number)}`;

            if (has(variant)) {
                return variant;
            }
        }
    }

    return id;
};
