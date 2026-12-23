import type { ReactElement } from "react";
import { type SyntaxHighlighterProps } from "@assistant-ui/react-markdown";
import { MermaidZoom } from "../elements/MermaidZoom.js";
export type MermaidDiagramProps = SyntaxHighlighterProps;
/**
 * Use it by passing to `componentsByLanguage` for mermaid in `markdown-text.tsx`.
 *
 * @example
 * const MarkdownTextImpl = () => {
 *   return (
 *     <MarkdownTextPrimitive
 *       remarkPlugins={[remarkGfm]}
 *       className="aui-md"
 *       components={defaultComponents}
 *       componentsByLanguage={{
 *         mermaid: {
 *           SyntaxHighlighter: MermaidDiagram
 *         },
 *       }}
 *     />
 *   );
 * };
 */
export declare const MermaidDiagram: import("react").NamedExoticComponent<SyntaxHighlighterProps> & {
    readonly type: ({ code, node: _node, components: _components, language: _language, }: MermaidDiagramProps) => ReactElement;
} & {
    Zoom: typeof MermaidZoom;
};
