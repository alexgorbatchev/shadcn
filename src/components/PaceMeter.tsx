import { RotateCwIcon } from "lucide-react";
import type { ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "./Meter.js";
import { Stack } from "./Stack.js";
import { Text } from "./Text.js";

interface PaceMeterProps extends IDensityProps {
  label: string;
  /** Percent used and the percent even consumption would have reached, both from 0 to 100. */
  value: number;
  target: number;
  valueLabel: string;
  paceLabel: string;
  refill?: { label: string; value: string };
}

/** Shows consumption against a pace target and, when available, the expected refill. */
function PaceMeter({ label, value, target, valueLabel, paceLabel, refill, density }: PaceMeterProps): ReactElement {
  return (
    <Stack gap="control" density={density}>
      <Meter value={value} getAriaValueText={() => `${valueLabel}, ${paceLabel}`}>
        <MeterLabel>{label}</MeterLabel>
        <MeterValue>{() => valueLabel}</MeterValue>
        <div className="relative w-full">
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
          <span
            aria-hidden="true"
            data-slot="pace-marker"
            className="absolute -inset-y-1 w-0.5 -translate-x-1/2 bg-foreground ring-2 ring-card"
            style={{ left: `${target}%` }}
          />
        </div>
      </Meter>
      <Stack direction="horizontal" align="baseline" justify={refill ? "between" : "end"} gap="control" wrap>
        {refill && (
          <Text
            size="sm"
            tone="muted"
            iconLine="text"
            startEnhancer={<RotateCwIcon role="img" aria-label={refill.label} />}
          >
            {refill.value}
          </Text>
        )}
        <Text size="sm" tone="muted">
          {paceLabel}
        </Text>
      </Stack>
    </Stack>
  );
}

export { PaceMeter };
export type { PaceMeterProps };
