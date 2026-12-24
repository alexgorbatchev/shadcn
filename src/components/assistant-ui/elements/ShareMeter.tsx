import type { JSX } from "react";
import { Meter, MeterIndicator, MeterTrack } from "../../Meter.js";
import { announced, clamp } from "../utils/range.js";
interface IShareMeterProps {
  label: string;
  percentage: number;
  valueText?: string;
  tone?: keyof typeof TONE_CLASSES;
  size?: "default" | "compact";
}
const TONE_CLASSES = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
  // The track is a grey of its own, so the neutral fill is the text colour.
  muted: "bg-foreground",
} as const;
export function ShareMeter({
  label,
  percentage,
  valueText,
  tone = "primary",
  size = "default",
}: IShareMeterProps): JSX.Element {
  return (
    <Meter
      data-testid="ShareMeter"
      data-slot="assistant-share-meter"
      data-size={size}
      aria-label={label}
      aria-valuetext={valueText}
      value={announced(clamp(percentage, 0, 100))}
      className={size === "compact" ? "inline-flex w-16 shrink-0 align-middle" : "w-full"}
    >
      {/* The compact meter sits in a trigger whose hover and open fill is the ordinary track colour. */}
      <MeterTrack className={size === "compact" ? "bg-input" : undefined}>
        <MeterIndicator className={TONE_CLASSES[tone]} />
      </MeterTrack>
    </Meter>
  );
}
