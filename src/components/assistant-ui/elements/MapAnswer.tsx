import { AnalyticsButton } from "../../analytics/AnalyticsButton.js";
import type { JSX } from "react";
import { Button } from "../../Button.js";
import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn.js";
import { field } from "./constants.js";
import { mono } from "./constants.js";
import { paper } from "./constants.js";
export interface IMapPin {
  id: string;
  label: string;
  detail: string;
  x: number;
  y: number;
}
export function MapAnswer({ pins, activeId, route, onSelect, ...props }: IMapAnswerProps): JSX.Element {
  const path = pins.map((pin) => `${pin.x},${pin.y}`).join(" ");
  return (
    <div
      data-testid="MapAnswer"
      data-slot="map-answer"
      className={cn(paper, "flex w-full max-w-sm flex-col overflow-hidden rounded-md")}
      {...props}
    >
      <div className={cn(field, "relative h-40")}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full">
          {[18, 42, 66, 88].map((y) => (
            <line key={`h${y}`} x1="0" x2="100" y1={y} y2={y} className="stroke-foreground/[0.06]" strokeWidth="0.6" />
          ))}
          {[22, 50, 74].map((x) => (
            <line key={`v${x}`} x1={x} x2={x} y1="0" y2="100" className="stroke-foreground/[0.06]" strokeWidth="0.6" />
          ))}
          {route && pins.length > 1 && (
            <polyline
              points={path}
              fill="none"
              strokeWidth="1.2"
              strokeDasharray="3 2"
              strokeLinecap="round"
              className="stroke-primary/60"
            />
          )}
        </svg>

        {pins.map((pin) => {
          const className =
            "focus-visible:ring-foreground/30 absolute flex size-6 touch-target -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full outline-none focus-visible:ring-1";
          const content = (
            <span
              className={cn(
                "block rounded-full border-2 transition-all duration-200 motion-reduce:transition-none",
                pin.id === activeId
                  ? "border-background size-3.5 bg-primary"
                  : "border-background size-2.5 bg-muted-foreground",
              )}
            />
          );
          return onSelect ? (
            <AnalyticsButton
              component="MapAnswer"
              key={pin.id}
              type="button"
              aria-label={pin.label}
              aria-current={pin.id === activeId || undefined}
              onClick={() => onSelect(pin.id)}
              className={className}
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
            >
              {content}
            </AnalyticsButton>
          ) : (
            <span
              key={pin.id}
              role="img"
              aria-label={pin.label}
              aria-current={pin.id === activeId || undefined}
              className={className}
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
            >
              {content}
            </span>
          );
        })}
      </div>

      <div className="flex flex-col gap-1 p-2">
        {pins.map((pin) => {
          const active = pin.id === activeId;
          const content = (
            <span className="flex w-full min-w-0 items-baseline gap-2">
              <span className="min-w-0 flex-1 truncate text-base text-foreground">{pin.label}</span>
              <span className={cn(mono, "shrink-0 font-normal text-muted-foreground")}>{pin.detail}</span>
            </span>
          );
          return onSelect ? (
            <Button
              key={pin.id}
              type="button"
              variant="ghost"
              align="start"
              size="content"
              fullWidth
              className={active ? "bg-secondary" : undefined}
              aria-current={active || undefined}
              onClick={() => onSelect(pin.id)}
            >
              {content}
            </Button>
          ) : (
            <div
              key={pin.id}
              aria-current={active || undefined}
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
interface IMapAnswerProps extends Omit<
  ComponentProps<"div">,
  "children" | "pins" | "activeId" | "route" | "onSelect" | "className" | "style"
> {
  pins: readonly IMapPin[];
  activeId: string;
  route?: boolean;
  onSelect?: (id: string) => void;
}
