// Puts the focus on the title of the page, for when it would get lost with the
// link or button that was used. The Tab key skips the title.
export const focusHeading = (page: ParentNode | null = document) => {
    const heading = page?.querySelector<HTMLElement>('h1');

    if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
    }
};

// The same, for a page that shows something else now. What is new is at its top.
export const showTop = (page: ParentNode | null = document) => {
    focusHeading(page);
    page?.querySelector('h1')?.scrollIntoView();
};
