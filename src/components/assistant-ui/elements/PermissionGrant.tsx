import { Badge } from "../../Badge.js";
import { Button } from "../../Button.js";
import type { JSX } from "react";
type PermissionGrantProps = Omit<
  ComponentProps<"div">,
  "children" | "capability" | "requester" | "reach" | "scope" | "onGrant"
> & {
  capability: string;
  requester: string;
  reach: readonly string[];
  scope: GrantScope | "pending";
  onGrant?: (scope: GrantScope) => void;
};
import type { ComponentProps } from "react";
import { CheckIcon, KeyRoundIcon, XIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
import { IconSlot } from "../../IconSlot.js";
import { useReceiptFocus } from "../hooks/useReceiptFocus.js";
export type GrantScope = "session" | "always" | "denied";
export function PermissionGrant({
  capability,
  requester,
  reach,
  scope,
  onGrant,
  className,
  ...props
}: PermissionGrantProps): JSX.Element {
  const { receiptRef, focusHandlers } = useReceiptFocus(props);
  return (
    <div
      data-testid="PermissionGrant"
      data-slot="permission-grant"
      className={cn(card, "max-w-sm gap-3", className)}
      {...props}
      {...focusHandlers}
    >
      <div className="flex items-start gap-2">
        <IconSlot text="base">
          <KeyRoundIcon aria-hidden="true" className="size-4" />
        </IconSlot>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-base font-medium">{capability}</span>
          <span className="text-muted-foreground truncate text-sm">requested by {requester}</span>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-sm text-muted-foreground">this grants</span>
        {reach.map((item) => (
          <span key={item} className="text-muted-foreground flex items-start gap-2 text-sm">
            <IconSlot aria-hidden>
              <span className="size-1 rounded-full bg-muted-foreground" />
            </IconSlot>
            <span className="min-w-0 wrap-anywhere">{item}</span>
          </span>
        ))}
      </div>

      <div className="flex min-h-control flex-wrap items-center justify-end gap-2">
        {scope === "pending" && onGrant ? (
          <>
            <Button type="button" onClick={() => onGrant("denied")} variant="outline">
              <XIcon aria-hidden="true" data-icon="inline-start" />
              Deny
            </Button>
            <Button type="button" onClick={() => onGrant("session")} variant="outline">
              <CheckIcon aria-hidden="true" data-icon="inline-start" />
              This session
            </Button>
            <Button type="button" onClick={() => onGrant("always")} variant="default">
              <CheckIcon aria-hidden="true" data-icon="inline-start" />
              Always
            </Button>
          </>
        ) : (
          <Badge
            key={scope}
            variant="secondary"
            ref={scope === "pending" ? undefined : receiptRef}
            tabIndex={scope === "pending" ? undefined : -1}
            className="fade-in animate-in duration-300 outline-none"
          >
            {scope === "pending" || scope === "denied" ? scope : `granted · ${scope}`}
          </Badge>
        )}
      </div>
    </div>
  );
}
