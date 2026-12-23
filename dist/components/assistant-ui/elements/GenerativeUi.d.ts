import type { ReactNode } from "react";
import type { GenerativeUILibrary, GenerativeUIRenderContext } from "@assistant-ui/generative-ui/react";
/** `MarkdownTextPrimitive` cannot be reused here: it reads from message-part context, not a prop string. */
export declare const styledGenerativeUILibrary: GenerativeUILibrary;
export interface IGenerativeUiProps {
    node: unknown;
    context?: GenerativeUIRenderContext;
}
export declare function GenerativeUi({ node, context }: IGenerativeUiProps): ReactNode;
