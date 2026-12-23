/** Batch document, portal, font and geometry changes into animation-frame checks. */
export declare function observeLayoutChanges(ownerDocument: Document, selector: string, checkLayout: (elements: Element[], schedule: () => void) => void): () => void;
