// A controller uses one of eight CAN channels, which are sets of IDs. Whoever asks on
// another one gets no answer. See /docs/en/protocol/can/#channels.
export const CHANNELS = 'ABCDEFGH';
export const USUAL_CHANNEL = 'A';

// How much lower the IDs of requests and answers are than on channel A
export const idOffset = (channel: string) => 2 * CHANNELS.indexOf(channel);
