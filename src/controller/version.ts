// Such as "2026-12-26 (032aab2)", from the time and the commit of the build
export const versionText = (buildDate: string, commit: string) =>
    `${buildDate.slice(0, 10)} (${commit.slice(0, 7)})`;
