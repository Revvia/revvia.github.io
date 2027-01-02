// How a fact is known. The page "How we know" has the long version.
export const kinds = {
    vehicle: 'Recorded on a vehicle',
    bench: 'Bench',
    recorded: 'Recorded by others',
    firmware: 'Firmware',
    software: 'Votol software',
    code: "Others' code",
    claim: 'Claim',
    guess: 'Guess',
};

export type Kind = keyof typeof kinds;
