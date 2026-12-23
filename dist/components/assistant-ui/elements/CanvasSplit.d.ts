import type { JSX } from "react";
import type { ComponentProps } from "react";
export declare function CanvasSplit({ layout, children, ...props }: ICanvasSplitProps): JSX.Element;
export declare function CanvasSplitThread({ ...props }: CanvasSplitThreadProps): JSX.Element;
export declare function CanvasSplitMessage({ speaker, ...props }: ICanvasSplitMessageProps): JSX.Element;
export declare function CanvasSplitDocument({ ...props }: CanvasSplitDocumentProps): JSX.Element;
export declare function CanvasSplitHeader({ title, version, saved, onCopy, onClose, ...props }: ICanvasSplitHeaderProps): JSX.Element;
export declare function CanvasSplitBody({ writing, children, ...props }: ICanvasSplitBodyProps): JSX.Element;
export declare function CanvasSplitLine({ heading, ...props }: ICanvasSplitLineProps): JSX.Element;
interface ICanvasSplitMessageProps extends Omit<ComponentProps<"div">, "className" | "style"> {
    speaker: "user" | "assistant";
}
interface ICanvasSplitHeaderProps extends Omit<Omit<ComponentProps<"div">, "children" | "title">, "className" | "style"> {
    title: string;
    version: number;
    saved: boolean;
    onCopy?: () => void;
    onClose?: () => void;
}
interface ICanvasSplitBodyProps extends Omit<ComponentProps<"div">, "className" | "style"> {
    writing?: boolean;
}
interface ICanvasSplitLineProps extends Omit<ComponentProps<"p">, "className" | "style"> {
    heading?: boolean;
}
interface ICanvasSplitProps extends Omit<ComponentProps<"div">, "className" | "style"> {
    /**
     * - `card`: a framed demo-sized card.
     * - `fill`: fills its container as a page layout; the thread and document panes scroll independently and stack
     *   below a 48rem container width.
     */
    layout?: "card" | "fill";
}
type CanvasSplitThreadProps = Omit<ComponentProps<"div">, "className" | "style">;
type CanvasSplitDocumentProps = Omit<ComponentProps<"div">, "className" | "style">;
export {};
