import type { JSX } from "react";
import { type ComponentProps } from "react";
export declare function ComposerAttachments({ ...props }: ComposerAttachmentsProps): JSX.Element;
type ComposerAttachmentsProps = Omit<ComponentProps<"div">, "className" | "style">;
export {};
