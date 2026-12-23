import type { JSX } from "react";
import { type ComponentProps } from "react";
export declare function Composer({ ...props }: ComposerProps): JSX.Element;
type ComposerProps = Omit<ComponentProps<"div">, "className" | "style">;
export {};
