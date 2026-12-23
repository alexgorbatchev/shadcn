import type { JSX } from "react";
import { type ComponentProps } from "react";
import type { IComposerAttachment } from "./composer/types.js";
export declare function ComposerAttachmentChip({ attachment, onRemove, ...props }: IComposerAttachmentChipProps): JSX.Element;
interface IComposerAttachmentChipProps extends Omit<Omit<ComponentProps<"div">, "children">, "className" | "style"> {
    attachment: IComposerAttachment;
    onRemove?: (name: string) => void;
}
export {};
