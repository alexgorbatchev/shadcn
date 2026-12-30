import { useId, type ComponentProps, type JSX, type ReactNode } from "react";
import { CheckCheckIcon, CheckIcon, TerminalIcon, TimerIcon, XIcon } from "lucide-react";

import { Button } from "../../Button.js";
import { IconText } from "../../IconText.js";
import { useDensity } from "../../../hooks/useDensity.js";
import { useReceiptFocus } from "../hooks/useReceiptFocus.js";
import type { ILabelValue } from "../../../options/types.js";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
import { IconSlot } from "../../IconSlot.js";
import { TaskStateIcon } from "./TaskStateIcon.js";

export type ApprovalState = "request" | "running" | "done" | "denied";

export interface IApprovalCardProps extends Omit<ComponentProps<"div">, "children" | "title" | "className" | "style"> {
  state: ApprovalState;
  title: string;
  /** Context for an active permission request. After a decision, the receipt describes the outcome. */
  subtitle: string;
  command?: string;
  description?: string;
  details?: readonly ILabelValue[];
  variant?: "default" | "destructive";
  icon?: ReactNode;
  onAllowOnce?: () => void;
  onAllowForSession?: () => void;
  onAlwaysAllow?: () => void;
  onDeny?: () => void;
  allowOnceLabel?: string;
  allowForSessionLabel?: string;
  alwaysAllowLabel?: string;
  denyLabel?: string;
  statusLabel?: string;
}

const receiptText: Record<Exclude<ApprovalState, "request">, string> = {
  running: "Approved, running",
  done: "Finished",
  denied: "Denied",
};

export function ApprovalCard({
  state,
  title,
  subtitle,
  command,
  description,
  details,
  variant = "default",
  icon,
  onAllowOnce,
  onAllowForSession,
  onAlwaysAllow,
  onDeny,
  allowOnceLabel = "Allow once",
  allowForSessionLabel = "Allow for session",
  alwaysAllowLabel = "Always allow",
  denyLabel = "Deny",
  statusLabel,
  ...props
}: IApprovalCardProps): JSX.Element {
  const titleId = useId();
  const descriptionId = useId();
  const isTouch = useDensity() === "touch";
  const { receiptRef, focusHandlers } = useReceiptFocus<HTMLDivElement>(props);

  return (
    <div
      {...props}
      {...focusHandlers}
      role="group"
      data-testid="ApprovalCard"
      data-slot="approval-card"
      data-scroll="none"
      data-variant={variant}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      className={cn(card, "@container max-w-sm gap-3")}
    >
      <div className="flex items-start gap-2">
        <IconSlot text="base">
          {icon ?? (
            <TerminalIcon
              aria-hidden="true"
              className={variant === "destructive" ? "size-4 text-destructive" : "size-4"}
            />
          )}
        </IconSlot>
        <div className="flex min-w-0 flex-col">
          <p id={titleId} className="text-base font-medium">
            {title}
          </p>
          {state === "request" && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        </div>
      </div>
      {description ? (
        <p id={descriptionId} className="text-sm">
          {description}
        </p>
      ) : null}
      {command ? (
        <pre className="rounded-sm border border-border bg-secondary p-2 text-sm whitespace-pre-wrap break-words">
          {command}
        </pre>
      ) : null}
      {details?.length ? (
        <dl className="flex flex-col gap-1 rounded-sm border border-border bg-secondary p-2">
          {details.map((detail, index) => (
            <div
              key={`${detail.label}-${index}`}
              className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-2 text-sm"
            >
              <dt className="text-muted-foreground">{detail.label}</dt>
              <dd className="break-words">{detail.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      <div
        className={
          state === "request"
            ? cn(
                "grid gap-2 @min-[20rem]:justify-end",
                // Larger labels rarely share one line on a phone, so what does not fit continues on the next.
                isTouch ? "@min-[20rem]:flex @min-[20rem]:flex-wrap" : "@min-[20rem]:grid-flow-col",
              )
            : "flex min-h-5 items-center justify-end"
        }
      >
        {state === "request" ? (
          <>
            {onDeny ? (
              <Button variant="outline" size="content" align="start" onClick={onDeny}>
                <IconText startEnhancer={<XIcon aria-hidden="true" />}>{denyLabel}</IconText>
              </Button>
            ) : null}
            {onAlwaysAllow ? (
              <Button variant="outline" size="content" align="start" onClick={onAlwaysAllow}>
                <IconText startEnhancer={<CheckCheckIcon aria-hidden="true" />}>{alwaysAllowLabel}</IconText>
              </Button>
            ) : null}
            {onAllowForSession ? (
              <Button variant="outline" size="content" align="start" onClick={onAllowForSession}>
                <IconText startEnhancer={<TimerIcon aria-hidden="true" />}>{allowForSessionLabel}</IconText>
              </Button>
            ) : null}
            {onAllowOnce ? (
              <Button
                variant={variant === "destructive" ? "destructive" : "default"}
                size="content"
                align="start"
                onClick={onAllowOnce}
              >
                <IconText startEnhancer={<CheckIcon aria-hidden="true" />}>{allowOnceLabel}</IconText>
              </Button>
            ) : null}
          </>
        ) : (
          <div
            key={state}
            ref={receiptRef}
            tabIndex={-1}
            role="status"
            className="flex items-start gap-2 text-sm text-muted-foreground outline-none"
          >
            <IconSlot>
              {state === "denied" ? (
                <XIcon aria-hidden="true" className="size-4" />
              ) : (
                <TaskStateIcon state={state === "running" ? "working" : "done"} />
              )}
            </IconSlot>
            <span className="min-w-0 break-words">{statusLabel ?? receiptText[state]}</span>
          </div>
        )}
      </div>
    </div>
  );
}
