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
  primary: "bg-track-primary",
  success: "bg-track-success",
  warning: "bg-track-warning",
  destructive: "bg-track-destructive",
  muted: "bg-track-muted",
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
      <MeterTrack>
        <MeterIndicator className={TONE_CLASSES[tone]} />
      </MeterTrack>
    </Meter>
  );
}
