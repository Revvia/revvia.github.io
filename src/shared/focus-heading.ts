// Puts the focus on the title of the page, for when it would get lost with the
// link or button that was used. The Tab key skips the title.
export const focusHeading = (page: ParentNode | null = document) => {
    const heading = page?.querySelector<HTMLElement>('h1');

    if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
    }
};
