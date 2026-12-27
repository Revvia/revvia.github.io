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

// For something new further down. A screen reader reads it, and the next Tab goes
// on from there. Returns false when it isn't there.
export const focusNew = (page: ParentNode | undefined, selector: string) => {
    const element = page?.querySelector<HTMLElement>(selector);

    if (element) {
        element.tabIndex = -1;
        element.focus({ preventScroll: true });
        element.scrollIntoView();
    }

    return !!element;
};
