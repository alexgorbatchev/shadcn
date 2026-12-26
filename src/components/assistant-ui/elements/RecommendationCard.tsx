import { Button } from "../../Button.js";
import type { ComponentProps, JSX, ReactNode } from "react";
import { CheckIcon, ListIcon, XIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
import { IconSlot } from "../../IconSlot.js";
import { useReceiptFocus } from "../hooks/useReceiptFocus.js";
type RecommendationCardProps = Omit<ComponentProps<"div">, "children"> & {
  state: RecommendationState;
  question: string;
  children: ReactNode;
  /** Confidence text beside the indicator; omit it to hide the indicator. */
  confidenceLabel?: string;
  acceptedLabel: string;
  /** Receipt shown in the `rejected` state. */
  rejectedLabel?: string;
  /** Each action renders only when its handler is supplied. */
  onAccept?: () => void;
  onAlternatives?: () => void;
  onReject?: () => void;
  acceptLabel?: string;
  alternativesLabel?: string;
  rejectLabel?: string;
  /** Span the container's width instead of the compact card width. */
  fullWidth?: boolean;
};
export type RecommendationState = "idle" | "accepted" | "rejected";
const CONFIDENCE_BARS = [0, 1, 2];
export function RecommendationCard({
  state,
  question,
  children,
  confidenceLabel,
  acceptedLabel,
  rejectedLabel = "Dismissed",
  onAccept,
  onAlternatives,
  onReject,
  acceptLabel = "Accept",
  alternativesLabel = "Alternatives",
  rejectLabel = "Not this",
  fullWidth = false,
  className,
  ...props
}: RecommendationCardProps): JSX.Element {
  const { receiptRef, focusHandlers } = useReceiptFocus<HTMLDivElement>(props);
  return (
    <div
      data-testid="RecommendationCard"
      data-slot="recommendation-card"
      data-scroll="none"
      className={cn(card, "gap-3", !fullWidth && "max-w-sm", className)}
      {...props}
      {...focusHandlers}
    >
      <p className="text-base font-medium">{question}</p>
      <div className="text-sm leading-relaxed text-muted-foreground">{children}</div>

      <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
        {state === "idle" ? (
          <>
            {confidenceLabel !== undefined && (
              <div className="flex items-center gap-2">
                <span className="flex items-end gap-0.5" aria-hidden>
                  {CONFIDENCE_BARS.map((bar) => (
                    <span key={bar} className="w-1 rounded-mark bg-success" style={{ height: 6 + bar * 3 }} />
                  ))}
                </span>
                <span className={"text-sm text-muted-foreground"}>{confidenceLabel}</span>
              </div>
            )}
            <div className="ms-auto flex flex-wrap items-center justify-end gap-control-gap">
              {onReject && (
                <Button type="button" onClick={onReject} variant="ghost">
                  <XIcon aria-hidden="true" data-icon="inline-start" />
                  {rejectLabel}
                </Button>
              )}
              {onAlternatives && (
                <Button type="button" onClick={onAlternatives} variant="ghost">
                  <ListIcon aria-hidden="true" data-icon="inline-start" />
                  {alternativesLabel}
                </Button>
              )}
              {onAccept && (
                <Button type="button" onClick={onAccept} variant="default">
                  <CheckIcon aria-hidden="true" data-icon="inline-start" />
                  {acceptLabel}
                </Button>
              )}
            </div>
          </>
        ) : (
          <div
            key={state}
            ref={receiptRef}
            tabIndex={-1}
            className="fade-in animate-in text-muted-foreground flex items-start gap-2 text-sm duration-300"
          >
            <IconSlot>
              {state === "accepted" ? (
                <CheckIcon aria-hidden="true" className="size-4 text-success" />
              ) : (
                <XIcon aria-hidden="true" className="size-4" />
              )}
            </IconSlot>
            <span className="min-w-0 wrap-anywhere">{state === "accepted" ? acceptedLabel : rejectedLabel}</span>
          </div>
        )}
      </div>
    </div>
  );
}
