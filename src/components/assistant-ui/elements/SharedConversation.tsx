import { Button } from "../../Button.js";
import type { JSX } from "react";
import type { IConversationTurn } from "./types.js";
type SharedConversationProps = Omit<
  ComponentProps<"div">,
  "children" | "title" | "sharedBy" | "sharedAt" | "turns" | "onContinue"
> & {
  title: string;
  sharedBy: string;
  sharedAt: string;
  turns: readonly ISharedTurn[];
  onContinue?: () => void;
};
import type { ComponentProps } from "react";
import { ArrowRightIcon, LinkIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { paper } from "./constants.js";
import { IconSlot } from "../../IconSlot.js";
import { UserBubble } from "./UserBubble.js";
export type ISharedTurn = IConversationTurn;
export function SharedConversation({
  title,
  sharedBy,
  sharedAt,
  turns,
  onContinue,
  className,
  ...props
}: SharedConversationProps): JSX.Element {
  return (
    <div
      data-testid="SharedConversation"
      data-slot="shared-conversation"
      className={cn(cn(paper, "flex w-full max-w-sm flex-col overflow-hidden rounded-md"), className)}
      {...props}
    >
      <div className="flex items-start gap-2.5 p-panel-sm">
        <IconSlot text="base">
          <LinkIcon aria-hidden="true" className="size-4" />
        </IconSlot>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-base font-medium">{title}</span>
          <span className={"truncate text-sm text-muted-foreground"}>
            shared by {sharedBy} · {sharedAt}
          </span>
        </div>
      </div>

      <div className="border-border flex flex-col gap-2.5 border-t p-panel-sm">
        {turns.map((turn) =>
          turn.role === "user" ? (
            <UserBubble key={turn.id}>{turn.text}</UserBubble>
          ) : (
            <p key={turn.id} className="text-sm leading-relaxed">
              {turn.text}
            </p>
          ),
        )}
      </div>

      <div className="border-border flex flex-wrap items-center justify-between gap-2 border-t p-panel-sm">
        <span className={"text-sm text-muted-foreground"}>read only</span>
        <Button type="button" onClick={onContinue} variant="default">
          <ArrowRightIcon aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180" />
          Continue in your own chat
        </Button>
      </div>
    </div>
  );
}
