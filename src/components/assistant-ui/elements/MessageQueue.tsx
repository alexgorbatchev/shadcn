import { IconText } from "../../IconText.js";
import { StatusDot } from "../../StatusDot.js";
import { Button } from "../../Button.js";
import type { JSX } from "react";
import type { ComponentProps } from "react";
import { ArrowUpIcon, XIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { card, field, mono } from "./constants.js";
export interface IQueuedMessage {
  id: string;
  text: string;
}
export function MessageQueue({ running, queued, onCancel, ...props }: IMessageQueueProps): JSX.Element {
  return (
    <div
      data-testid="MessageQueue"
      data-slot="message-queue"
      className={cn("flex w-full max-w-sm flex-col gap-2")}
      {...props}
    >
      <div className={cn(card, "flex-row items-center gap-2.5")}>
        <span className="relative flex size-2 shrink-0">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60 motion-reduce:hidden" />
          <StatusDot className="relative" />
        </span>
        <span className="text-foreground/90 min-w-0 flex-1 truncate text-base">{running}</span>
        <span className={"shrink-0 text-sm text-muted-foreground"}>running</span>
      </div>

      {queued.length > 0 && (
        <div className="flex items-baseline justify-between px-1">
          <span className={"text-sm text-muted-foreground"}>{queued.length} queued</span>
          <span className={"text-sm text-muted-foreground"}>sends when this finishes</span>
        </div>
      )}

      <ul className="flex flex-col gap-1.5">
        {queued.map((message, index) => (
          <li
            key={message.id}
            className={cn(
              field,
              "fade-in slide-in-from-bottom-1 animate-in fill-mode-both flex items-center gap-2.5 rounded-md py-1 ps-panel-sm pe-1 duration-300",
            )}
          >
            <span className={cn(mono, "text-muted-foreground w-3 shrink-0 tabular-nums")}>{index + 1}</span>
            <IconText
              line="text"
              truncate
              endEnhancer={<ArrowUpIcon aria-hidden="true" className="size-3.5 text-foreground" />}
              className="text-muted-foreground flex-1 gap-2.5 text-base"
            >
              {message.text}
            </IconText>
            {onCancel && (
              <Button
                type="button"
                aria-label={`Remove "${message.text}" from the queue`}
                onClick={() => onCancel(message.id)}
                variant="ghost"
                size="icon"
              >
                <XIcon aria-hidden="true" />
              </Button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
interface IMessageQueueProps extends Omit<
  Omit<ComponentProps<"div">, "children" | "running" | "queued" | "onCancel">,
  "className" | "style"
> {
  running: string;
  queued: readonly IQueuedMessage[];
  onCancel?: (id: string) => void;
}
