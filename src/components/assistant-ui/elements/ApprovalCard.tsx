import { useId, type ComponentProps, type JSX, type ReactNode } from "react";
import { CheckCheckIcon, CheckIcon, TerminalIcon, TimerIcon, XIcon } from "lucide-react";

import { Button } from "../../Button.js";
import { useReceiptFocus } from "../hooks/useReceiptFocus.js";
import type { ILabelValue } from "../../../options/types.js";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
import { RowIcon } from "./RowIcon.js";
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
      className={cn(card, "max-w-sm gap-3")}
    >
      <div className="flex items-start gap-2">
        <RowIcon text="base">
          {icon ?? (
            <TerminalIcon
              aria-hidden="true"
              className={variant === "destructive" ? "size-4 text-destructive" : "size-4"}
            />
          )}
        </RowIcon>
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
      <div className="flex min-h-5 flex-wrap items-center justify-end gap-2">
        {state === "request" ? (
          <>
            {onDeny ? (
              <Button variant="outline" onClick={onDeny}>
                <XIcon aria-hidden="true" data-icon="inline-start" />
                {denyLabel}
              </Button>
            ) : null}
            {onAlwaysAllow ? (
              <Button variant="outline" onClick={onAlwaysAllow}>
                <CheckCheckIcon aria-hidden="true" data-icon="inline-start" />
                {alwaysAllowLabel}
              </Button>
            ) : null}
            {onAllowForSession ? (
              <Button variant="outline" onClick={onAllowForSession}>
                <TimerIcon aria-hidden="true" data-icon="inline-start" />
                {allowForSessionLabel}
              </Button>
            ) : null}
            {onAllowOnce ? (
              <Button variant={variant === "destructive" ? "destructive" : "default"} onClick={onAllowOnce}>
                <CheckIcon aria-hidden="true" data-icon="inline-start" />
                {allowOnceLabel}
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
            <RowIcon>
              {state === "denied" ? (
                <XIcon aria-hidden="true" className="size-4" />
              ) : (
                <TaskStateIcon state={state === "running" ? "working" : "done"} />
              )}
            </RowIcon>
            <span className="min-w-0 break-words">{statusLabel ?? receiptText[state]}</span>
          </div>
        )}
      </div>
    </div>
  );
}
