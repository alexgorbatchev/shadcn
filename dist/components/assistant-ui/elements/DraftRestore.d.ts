import type { JSX } from "react";
import type { ComponentProps } from "react";
export declare function DraftRestore({ draft, savedAt, onRestore, onDiscard, ...props }: IDraftRestoreProps): JSX.Element;
interface IDraftRestoreProps extends Omit<Omit<ComponentProps<"div">, "children" | "draft" | "savedAt" | "onRestore" | "onDiscard">, "className" | "style"> {
    draft: string;
    savedAt: string;
    onRestore?: () => void;
    onDiscard?: () => void;
}
export {};
