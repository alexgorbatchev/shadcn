import { Button } from "../../Button.js";
import type { JSX } from "react";
import { type ComponentProps } from "react";
import {
  CheckIcon,
  FileArchiveIcon,
  FileImageIcon,
  FileTextIcon,
  Loader2Icon,
  XIcon,
  type LucideIcon,
} from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { field } from "./constants.js";
import { RowIcon } from "./RowIcon.js";
import { Progress } from "../../Progress.js";
import type { IComposerAttachment } from "./composer/types.js";
export function ComposerAttachmentChip({ attachment, onRemove, ...props }: IComposerAttachmentChipProps): JSX.Element {
  const AttachmentGlyph = ATTACHMENT_ICONS[attachment.kind ?? "text"];
  return (
    <div
      data-testid="ComposerAttachmentChip"
      data-slot="composer-attachment"
      data-state={attachment.state}
      role={attachment.state === "error" ? "alert" : undefined}
      className={cn(field, "relative flex items-center gap-2 overflow-hidden rounded-sm px-control-x py-1.5")}
      {...props}
    >
      <span className="flex min-w-0 flex-1 items-start gap-2">
        <RowIcon text="sm">
          <AttachmentGlyph aria-hidden="true" className="size-4 text-muted-foreground" />
        </RowIcon>
        <span className="flex flex-col">
          <span className="max-w-36 truncate text-sm font-medium text-foreground">{attachment.name}</span>
          <span className={cn("text-xs", attachment.state === "error" ? "text-destructive" : "text-muted-foreground")}>
            {attachment.meta}
          </span>
        </span>
      </span>
      <>
        {attachment.state === "uploading" ? (
          <RowIcon text="sm" className="self-start">
            <Loader2Icon aria-hidden="true" className="size-4 animate-spin motion-reduce:animate-none" />
          </RowIcon>
        ) : attachment.state === "done" && onRemove ? (
          <Button
            type="button"
            aria-label={`Remove ${attachment.name}`}
            onClick={() => onRemove(attachment.name)}
            variant="ghost"
            size="icon-sm"
          >
            <XIcon aria-hidden="true" />
          </Button>
        ) : attachment.state === "done" ? (
          <RowIcon text="sm" className="self-start">
            <CheckIcon aria-hidden="true" className="size-4 text-success" />
          </RowIcon>
        ) : null}
      </>
      {attachment.state === "uploading" && (
        <Progress
          aria-label={`Uploading ${attachment.name}`}
          value={attachment.progress ?? 0}
          className="absolute inset-x-0 bottom-0"
        />
      )}
    </div>
  );
}
interface IComposerAttachmentChipProps extends Omit<Omit<ComponentProps<"div">, "children">, "className" | "style"> {
  attachment: IComposerAttachment;
  onRemove?: (name: string) => void;
}
const ATTACHMENT_ICONS: Record<NonNullable<IComposerAttachment["kind"]>, LucideIcon> = {
  image: FileImageIcon,
  text: FileTextIcon,
  archive: FileArchiveIcon,
};
