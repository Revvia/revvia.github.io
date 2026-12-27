export enum LightDarkMode {
    // Auto is the default
    DARK = 'DARK',
    LIGHT = 'LIGHT',
}

// The style sheet has the colors for these classes.
export const showLightDarkMode = (mode: LightDarkMode | null) => {
    const { classList } = document.documentElement;
    classList.toggle('dark', mode === LightDarkMode.DARK);
    classList.toggle('light', mode === LightDarkMode.LIGHT);
};
