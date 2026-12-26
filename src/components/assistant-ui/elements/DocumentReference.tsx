import { Button } from "../../Button.js";
import type { JSX } from "react";
import type { ComponentProps } from "react";
import { FileTextIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
import { IconSlot } from "../../IconSlot.js";
export interface IDocumentAnchor {
  page: number;
  quote: string;
}
export function DocumentReference({
  title,
  pages,
  anchors,
  activePage,
  onJump,
  ...props
}: IDocumentReferenceProps): JSX.Element {
  return (
    <div
      data-testid="DocumentReference"
      data-slot="document-reference"
      className={cn(card, "max-w-sm gap-3")}
      {...props}
    >
      <div className="flex items-start gap-2.5">
        <IconSlot text="base">
          <FileTextIcon aria-hidden="true" className="size-4 text-muted-foreground" />
        </IconSlot>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-base font-medium">{title}</span>
          <span className="text-sm text-muted-foreground">
            {pages} pages · {anchors.length} cited
          </span>
          <span className="mt-1 text-sm font-medium text-foreground">Current page {activePage}</span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        {anchors.map((anchor, i) => {
          const content = (
            <span className="flex w-full min-w-0 flex-col gap-1">
              <span className="text-base text-foreground tabular-nums">p. {anchor.page}</span>
              <q className="border-s-2 border-border ps-2 text-sm leading-relaxed font-normal break-words text-muted-foreground">
                {anchor.quote}
              </q>
            </span>
          );
          return onJump ? (
            <Button
              key={`${anchor.page}-${i}`}
              type="button"
              onClick={() => onJump(anchor.page)}
              variant="ghost"
              align="start"
              size="content"
              fullWidth
            >
              {content}
            </Button>
          ) : (
            <div key={`${anchor.page}-${i}`} className="px-control-x py-2">
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}
interface IDocumentReferenceProps extends Omit<
  ComponentProps<"div">,
  "children" | "title" | "pages" | "anchors" | "activePage" | "onJump" | "className" | "style"
> {
  title: string;
  pages: number;
  anchors: readonly IDocumentAnchor[];
  activePage: number;
  onJump?: (page: number) => void;
}
