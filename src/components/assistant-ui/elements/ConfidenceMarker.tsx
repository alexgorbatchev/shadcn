import { AnalyticsButton } from "../../analytics/AnalyticsButton.js";
import type { JSX } from "react";
import { Fragment, useId } from "react";
import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn.js";
import { floating } from "./constants.js";
import { IconSlot } from "../../IconSlot.js";
export type Confidence = "grounded" | "inferred" | "uncertain";
export interface IConfidenceClaim {
  id: string;
  text: string;
  confidence: Confidence;
  basis: string;
}
const UNDERLINE: Record<Confidence, string> = {
  grounded: "decoration-success",
  inferred: "decoration-warning",
  uncertain: "decoration-destructive decoration-dotted",
};
const LABEL: Record<Confidence, string> = {
  grounded: "from a source",
  inferred: "inferred",
  uncertain: "unverified",
};
export function ConfidenceMarker({ claims, hoveredId, onHover, ...props }: IConfidenceMarkerProps): JSX.Element {
  const basisId = useId();
  const hovered = claims.find((claim) => claim.id === hoveredId);
  return (
    <div
      data-testid="ConfidenceMarker"
      data-slot="confidence-marker"
      className="flex w-full max-w-sm flex-col gap-2"
      {...props}
    >
      <p className="text-base leading-relaxed">
        {claims.map((claim) => (
          <Fragment key={claim.id}>
            <AnalyticsButton
              component="ConfidenceMarker"
              type="button"
              aria-describedby={hoveredId === claim.id ? basisId : undefined}
              onMouseEnter={() => onHover?.(claim.id)}
              onMouseLeave={() => onHover?.("")}
              onFocus={() => onHover?.(claim.id)}
              onBlur={() => onHover?.("")}
              className={cn(
                "inline cursor-help rounded-xs text-start underline decoration-2 underline-offset-[3px] transition-colors",
                UNDERLINE[claim.confidence],
                hoveredId === claim.id && "bg-accent text-accent-foreground",
              )}
            >
              {claim.text}
            </AnalyticsButton>{" "}
          </Fragment>
        ))}
      </p>

      <div className="flex min-h-9 items-start">
        {hovered && (
          <span
            id={basisId}
            role="status"
            className={cn(
              floating,
              "fade-in animate-in text-muted-foreground flex min-w-0 items-start gap-1.5 rounded-sm px-2.5 py-1.5 text-sm duration-150",
            )}
          >
            <IconSlot aria-hidden className="w-2">
              <span
                className={cn(
                  "size-2 rounded-full",
                  hovered.confidence === "grounded" && "bg-success",
                  hovered.confidence === "inferred" && "bg-warning",
                  hovered.confidence === "uncertain" && "bg-destructive",
                )}
              />
            </IconSlot>
            <span className="min-w-0 wrap-anywhere">
              {LABEL[hovered.confidence]} · {hovered.basis}
            </span>
          </span>
        )}
      </div>
    </div>
  );
}
interface IConfidenceMarkerProps extends Omit<
  ComponentProps<"div">,
  "children" | "claims" | "hoveredId" | "onHover" | "className" | "style"
> {
  claims: readonly IConfidenceClaim[];
  hoveredId: string;
  onHover?: (id: string) => void;
}
