import type { ReactElement } from "react";
import { type ShikiHighlighterProps } from "react-shiki";
import { type SyntaxHighlighterProps as AUIProps } from "@assistant-ui/react-markdown";
/**
 * Props for the SyntaxHighlighter component
 */
export type HighlighterProps = Omit<ShikiHighlighterProps, "children" | "theme"> & {
    theme?: ShikiHighlighterProps["theme"];
} & Pick<AUIProps, "language" | "code"> & Partial<Pick<AUIProps, "node" | "components">>;
/**
 * SyntaxHighlighter component, using react-shiki
 * Use it by passing to `defaultComponents` in `markdown-text.tsx`
 *
 * Skips tokenization while the message part is streaming and renders the
 * plain code in the same container, so streaming costs no Shiki work and
 * settling is a color change rather than a layout shift.
 *
 * @example
 * const defaultComponents = memoizeMarkdownComponents({
 *   SyntaxHighlighter,
 *   h1: //...
 *   //...other elements...
 * });
 */
export declare function SyntaxHighlighter({ node: _node, components: _components, ...props }: HighlighterProps): ReactElement;
export declare namespace SyntaxHighlighter {
    var displayName: string;
}
