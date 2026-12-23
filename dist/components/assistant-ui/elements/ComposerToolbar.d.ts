import type { JSX } from "react";
import { type ComponentProps } from "react";
export declare function ComposerToolbar({ ...props }: ComposerToolbarProps): JSX.Element;
type ComposerToolbarProps = Omit<ComponentProps<"div">, "className" | "style">;
export {};
