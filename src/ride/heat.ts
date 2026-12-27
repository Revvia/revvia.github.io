import { FieldName, fields } from '../fields';
import { readField, Settings } from '../controller/field-values';
import type { Sample } from '../controller/history';
import { sampleStep } from './counters';

// In °C below the limit
export const NEAR_LIMIT = 10;

// The first limit of each, where the controller begins to reduce the power
const SENSORS = [
    { field: 'controllerTempLimit', id: 'controllerTemp' },
    { field: 'motorHighTemp', id: 'motorTemp' },
] as const satisfies { field: FieldName; id: keyof Sample }[];

export interface Heat {
    highest: number;
    id: 'controllerTemp' | 'motorTemp';
    // In °C, from the settings. Null when they were not read.
    limit: number | null;
    // In ms, less than NEAR_LIMIT below the limit. Null when nobody knows.
    near: number | null;
    // In ms, at the limit or above it
    over: number | null;
}

export const findHeat = (
    samples: Sample[],
    settings: Map<number, Settings>
): Heat[] =>
    samples.length
        ? SENSORS.map(({ field, id }) => {
              const limits = new Map(
                  [...settings].map(([connection, x]) => [
                      connection,
                      // Without a limit, nothing is near it.
                      readField(x, fields[field]) || null,
                  ])
              );
              const heat: Heat = {
                  highest: -Infinity,
                  id,
                  limit: limits.get(samples[0].connection) ?? null,
                  near: null,
                  over: null,
              };
              let last: Sample | null = null;

              for (const sample of samples) {
                  const step = sampleStep(last, sample);
                  const limit = limits.get(sample.connection) ?? null;
                  heat.highest = Math.max(heat.highest, sample[id]);

                  if (step !== null && limit !== null) {
                      // The time until this one had the value before it.
                      const value = last![id];
                      heat.near ??= 0;
                      heat.over ??= 0;

                      if (value >= limit) {
                          heat.over += step;
                      } else if (value >= limit - NEAR_LIMIT) {
                          heat.near += step;
                      }
                  }

                  last = sample;
              }

              return heat;
          })
        : [];
