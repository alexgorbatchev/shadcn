import { type JSX } from "react";
import { type ShikiHighlighterProps as ReactShikiHighlighterProps } from "react-shiki/core";
/**
 * Props for the ShikiHighlighter component
 */
export type ShikiHighlighterProps = Omit<ReactShikiHighlighterProps, "children" | "theme" | "className" | "style"> & {
    theme?: ReactShikiHighlighterProps["theme"];
    code: string;
    highlightLines?: readonly number[] | undefined;
    /** Skips tokenization and renders the plain code while `true`. */
    streaming?: boolean;
};
/**
 * ShikiHighlighter component, using react-shiki
 *
 * Skips tokenization while `streaming` and renders the plain code in the
 * same container, so streaming costs no Shiki work and settling is a color
 * change rather than a layout shift.
 */
export declare function ShikiHighlighter({ code, language, theme, addDefaultStyles: _addDefaultStyles, showLanguage: _showLanguage, delay, // the part settles before smooth streaming finishes draining, so code keeps changing for a few frames
streaming, highlightLines, ...options }: ShikiHighlighterProps): JSX.Element;
export declare namespace ShikiHighlighter {
    var displayName: string;
}
