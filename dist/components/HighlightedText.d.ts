import type { ComponentProps, ReactElement } from "react";
/** A term to mark: a string matches whole words, `{ text, prefix: true }` also matches words that start with it. */
type HighlightTerm = string | {
    text: string;
    prefix?: boolean;
};
type HighlightedTextProps = Omit<ComponentProps<"span">, "children"> & {
    /** The text to show. */
    text: string;
    /** The terms to mark, matched regardless of case at word boundaries. */
    terms: readonly HighlightTerm[];
};
/**
 * Text with the words a search matched marked, such as a search result's passage. Each match is a native `<mark>`, so
 * assistive technology and forced colours treat it as highlighted text; the rest of the text is left as it is.
 */
declare function HighlightedText({ text, terms, className, ...props }: HighlightedTextProps): ReactElement;
export { HighlightedText };
export type { HighlightedTextProps, HighlightTerm };
