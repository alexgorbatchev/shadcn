import { type CodeHeaderProps, type MarkdownTextPrimitiveProps, memoizeMarkdownComponents } from "@assistant-ui/react-markdown";
import { type ComponentProps, type JSX } from "react";
import type { TextMessagePartProps } from "@assistant-ui/react";
interface IMarkdownTextProps extends Partial<TextMessagePartProps> {
    components?: Parameters<typeof memoizeMarkdownComponents>[0];
    componentsByLanguage?: MarkdownTextPrimitiveProps["componentsByLanguage"];
}
export declare function MarkdownText({ components, componentsByLanguage }: IMarkdownTextProps): JSX.Element;
export declare function MarkdownTextContainer(props: MarkdownTextContainerProps): JSX.Element;
type MarkdownTextContainerProps = Omit<ComponentProps<"div">, "className" | "style">;
export declare function MarkdownTextCodeHeader({ language, code }: CodeHeaderProps): JSX.Element;
export {};
