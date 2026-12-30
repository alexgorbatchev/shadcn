import { type PropsWithChildren, type ReactElement, type ReactNode } from "react";
/** What a `PrintDocument` and each `PrintSection` in it take. */
interface IPrintDocumentProps {
    title: string;
    /** One line under the title, such as the dates the document or the section covers. */
    description?: ReactNode;
    children?: ReactNode;
}
/**
 * What the page prints instead of itself. Nothing shows on screen. While it is mounted, every way of printing the page,
 * from `window.print()` to the browser's own command, prints this document alone on white paper, in the light palette
 * and at one text size whatever the app's theme and density. Its parts flow as blocks, because browsers other than
 * Chromium break flex and grid containers between pages poorly.
 */
declare function PrintDocument({ title, description, children }: IPrintDocumentProps): ReactElement | null;
/** A titled part of a `PrintDocument`. Its title never ends a page without the first of its content. */
declare function PrintSection({ title, description, children }: IPrintDocumentProps): ReactElement;
interface IPrintEntryProps {
    /** A short mark before the entry, such as its number. */
    marker?: ReactNode;
    /** A column before the title, such as a time. Pass an empty string to keep the column where one entry has no value. */
    lead?: ReactNode;
    title: string;
    /** A value at the end of the title's line, such as a price. */
    trailing?: ReactNode;
    children?: ReactNode;
}
/** One record in a `PrintSection`. A page break never splits it. */
declare function PrintEntry({ marker, lead, title, trailing, children }: IPrintEntryProps): ReactElement;
/**
 * A line between two entries, such as the way from one to the next. It stays on the page of the entry above it, or, right
 * under a section's title, on the page of the entry below it.
 */
declare function PrintNote({ children }: PropsWithChildren): ReactElement;
interface IPrintLinkProps {
    /** What the address is for, such as "Book". */
    label: string;
    href: string;
}
/** An address written out so it can be used from paper. In a saved PDF it is also a link. */
declare function PrintLink({ label, href }: IPrintLinkProps): ReactElement;
export { PrintDocument, PrintSection, PrintEntry, PrintNote, PrintLink };
export type { IPrintDocumentProps, IPrintEntryProps, IPrintLinkProps };
