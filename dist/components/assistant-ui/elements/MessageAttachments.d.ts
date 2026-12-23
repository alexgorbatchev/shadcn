import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface IMessageAttachmentItem {
    id: string;
    name: string;
    size: string;
    kind: "image" | "document" | "file";
    pages?: number;
    image?: string;
}
export declare function MessageAttachments({ attachments, onOpen, ...props }: IMessageAttachmentsProps): JSX.Element;
interface IMessageAttachmentsProps extends Omit<ComponentProps<"div">, "children" | "attachments" | "onOpen" | "className" | "style"> {
    attachments: readonly IMessageAttachmentItem[];
    onOpen?: (id: string) => void;
}
export {};
