import { Button } from "../../Button.js";
import type { JSX } from "react";
import type { ComponentProps } from "react";
import { ArrowUpRightIcon, FileTextIcon, ImageIcon, PaperclipIcon, type LucideIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { field } from "./constants.js";
import { IconSlot } from "../../IconSlot.js";
export interface IMessageAttachmentItem {
  id: string;
  name: string;
  size: string;
  kind: "image" | "document" | "file";
  pages?: number;
  image?: string;
}
const KIND_ICONS: Record<IMessageAttachmentItem["kind"], LucideIcon> = {
  image: ImageIcon,
  document: FileTextIcon,
  file: PaperclipIcon,
};
export function MessageAttachments({ attachments, onOpen, ...props }: IMessageAttachmentsProps): JSX.Element {
  // One thumbnail widens the leading slot of every row, so the names stay in one column.
  const hasThumbnail = attachments.some((item) => item.kind === "image" && item.image);
  return (
    <div
      data-testid="MessageAttachments"
      data-slot="message-attachments"
      className="flex w-full max-w-sm flex-col gap-1.5"
      {...props}
    >
      {attachments.map((item) => {
        const KindIcon = KIND_ICONS[item.kind];
        const thumbnail = item.kind === "image" ? item.image : undefined;
        const EndIcon = onOpen ? ArrowUpRightIcon : thumbnail ? KindIcon : undefined;
        const content = (
          <span className="flex w-full min-w-0 items-start gap-2.5">
            <span
              data-slot="message-attachment-visual"
              className={cn("flex shrink-0 justify-center", hasThumbnail ? "w-10" : "w-4")}
            >
              {thumbnail ? (
                <img src={thumbnail} alt="" className="size-10 rounded-sm object-cover" />
              ) : (
                <IconSlot text="base">
                  <KindIcon aria-hidden="true" className="size-4 text-muted-foreground" />
                </IconSlot>
              )}
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="truncate text-base text-foreground">{item.name}</span>
              <span className="text-sm truncate font-normal text-muted-foreground">
                {item.size}
                {item.pages !== undefined && ` · ${item.pages} pages`}
              </span>
            </span>
            {EndIcon ? (
              <IconSlot text="base">
                <EndIcon aria-hidden="true" className="size-4 text-muted-foreground" />
              </IconSlot>
            ) : null}
          </span>
        );
        return onOpen ? (
          <Button
            variant="outline"
            size="content"
            align="start"
            fullWidth
            key={item.id}
            type="button"
            onClick={() => onOpen(item.id)}
          >
            {content}
          </Button>
        ) : (
          <div
            key={item.id}
            className={cn(field, "fade-in animate-in fill-mode-both rounded-sm px-control-x py-2 duration-300")}
          >
            {content}
          </div>
        );
      })}
    </div>
  );
}
interface IMessageAttachmentsProps extends Omit<
  ComponentProps<"div">,
  "children" | "attachments" | "onOpen" | "className" | "style"
> {
  attachments: readonly IMessageAttachmentItem[];
  onOpen?: (id: string) => void;
}
