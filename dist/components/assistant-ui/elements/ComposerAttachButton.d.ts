import type { JSX } from "react";
import { type ComponentProps } from "react";
export declare function ComposerAttachButton({ ...props }: ComposerAttachButtonProps): JSX.Element;
type ComposerAttachButtonProps = Omit<ComponentProps<"button">, "children" | "className" | "style">;
export {};
