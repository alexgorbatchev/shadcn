import type { JSX } from "react";
import { type ComponentProps } from "react";
export declare function ComposerActions({ ...props }: ComposerActionsProps): JSX.Element;
type ComposerActionsProps = Omit<ComponentProps<"div">, "className" | "style">;
export {};
