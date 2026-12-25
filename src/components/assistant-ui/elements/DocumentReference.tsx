import { Button } from "../../Button.js";
import type { JSX } from "react";
import type { ComponentProps } from "react";
import { FileTextIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
import { RowIcon } from "./RowIcon.js";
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
  // several anchors can cite one page, and only one of them is the current item
  const currentIndex = anchors.findIndex((anchor) => anchor.page === activePage);
  return (
    <div
      data-testid="DocumentReference"
      data-slot="document-reference"
      className={cn(card, "max-w-sm gap-3")}
      {...props}
    >
      <div className="flex items-start gap-2.5">
        <RowIcon text="base">
          <FileTextIcon aria-hidden="true" className="size-4 text-muted-foreground" />
        </RowIcon>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-base font-medium">{title}</span>
          <span className={"text-sm text-muted-foreground"}>
            {pages} pages · {anchors.length} cited
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        {anchors.map((anchor, i) => {
          const isCurrent = i === currentIndex;
          const content = (
            <span className="flex w-full min-w-0 flex-col gap-1">
              <span className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-base text-foreground tabular-nums">p. {anchor.page}</span>
                {isCurrent && <span className="text-sm font-medium text-primary">Current page</span>}
              </span>
              <q className="border-s-2 border-border ps-2 text-sm leading-relaxed font-normal break-words text-muted-foreground">
                {anchor.quote}
              </q>
            </span>
          );
          return onJump ? (
            <Button
              key={`${anchor.page}-${i}`}
              type="button"
              aria-current={isCurrent ? "page" : undefined}
              onClick={() => onJump(anchor.page)}
              variant="ghost"
              align="start"
              size="content"
              fullWidth
              className={isCurrent ? "bg-secondary" : undefined}
            >
              {content}
            </Button>
          ) : (
            <div
              key={`${anchor.page}-${i}`}
              aria-current={isCurrent ? "page" : undefined}
              className="px-control-x py-2"
            >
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
