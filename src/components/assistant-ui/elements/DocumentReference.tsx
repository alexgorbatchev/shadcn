import { Button } from "../../Button.js";
import type { JSX } from "react";
import type { ComponentProps } from "react";
import { FileTextIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { field, mono, paper } from "./constants.js";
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
      className={cn(paper, "flex w-full max-w-sm flex-col gap-3 rounded-md p-3.5")}
      {...props}
    >
      <div className="flex items-start gap-2.5">
        <RowIcon text="base">
          <FileTextIcon aria-hidden="true" className="size-4 text-muted-foreground" />
        </RowIcon>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-base font-medium">{title}</span>
          <span className={cn(mono, "text-muted-foreground")}>
            {pages} pages · {anchors.length} cited
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        {anchors.map((anchor, i) => {
          const active = anchor.page === activePage;
          const content = (
            <span className="flex w-full min-w-0 flex-col gap-1">
              <span className="font-mono text-base text-foreground">p. {anchor.page}</span>
              <q className="border-s-2 border-border ps-2 text-sm leading-relaxed font-normal break-words text-muted-foreground">
                {anchor.quote}
              </q>
            </span>
          );
          return onJump ? (
            <Button
              key={`${anchor.page}-${i}`}
              type="button"
              aria-current={i === currentIndex || undefined}
              onClick={() => onJump(anchor.page)}
              variant="ghost"
              align="start"
              size="content"
              fullWidth
              className={active ? "bg-secondary" : undefined}
            >
              {content}
            </Button>
          ) : (
            <div
              key={`${anchor.page}-${i}`}
              aria-current={i === currentIndex || undefined}
              className={cn("rounded-sm border px-control-x py-2", active ? field : "border-transparent")}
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
