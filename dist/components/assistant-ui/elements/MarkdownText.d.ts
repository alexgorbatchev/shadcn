import { type CodeHeaderProps, type MarkdownTextPrimitiveProps, memoizeMarkdownComponents } from "@assistant-ui/react-markdown";
import { type ComponentProps, type JSX } from "react";
import type { TextMessagePartProps } from "@assistant-ui/react";
import { type MarkdownLinkHandler } from "./MarkdownLinkContext.js";
type MarkdownTextSize = "sm" | "base";
interface IMarkdownTextProps extends Partial<TextMessagePartProps> {
    components?: Parameters<typeof memoizeMarkdownComponents>[0];
    componentsByLanguage?: MarkdownTextPrimitiveProps["componentsByLanguage"];
    /** Changes the Markdown before it is parsed, for example to link names the app knows. */
    preprocess?: MarkdownTextPrimitiveProps["preprocess"];
    /** Runs when a link is followed. Call `event.preventDefault()` for a link the app handles itself. */
    onLinkClick?: MarkdownLinkHandler | undefined;
    /** Size of the running text: `sm` (the default) beside dense content, or `base` where the text is what people came for. */
    size?: MarkdownTextSize;
}
export declare function MarkdownText({ components, componentsByLanguage, preprocess, onLinkClick, size, }: IMarkdownTextProps): JSX.Element;
export declare function MarkdownTextContainer(props: MarkdownTextContainerProps): JSX.Element;
type MarkdownTextContainerProps = Omit<ComponentProps<"div">, "className" | "style">;
export declare function MarkdownTextCodeHeader({ language, code }: CodeHeaderProps): JSX.Element;
export {};
