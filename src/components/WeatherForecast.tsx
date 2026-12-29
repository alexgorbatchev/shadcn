import type { ComponentProps, ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import { cn } from "../utils/cn.js";
import { ScrollArea, ScrollBar } from "./ScrollArea.js";
import { WeatherSummary, type IWeatherDay, type TemperatureUnit } from "./WeatherSummary.js";

type WeatherForecastDay = IWeatherDay & { id: string };
type WeatherForecastProps = Omit<ComponentProps<"ul">, "children"> &
  IDensityProps & {
    days: readonly WeatherForecastDay[];
    /** Accessible name of the forecast list. */
    label: string;
    unit?: TemperatureUnit;
    locale?: string;
    /**
     * `strip` shows compact days side by side and wraps them; `row` keeps them on one line that scrolls sideways, for
     * hours; `list` shows one detailed day per row.
     */
    variant?: "strip" | "row" | "list";
  };

const VARIANT_CLASSES: Record<NonNullable<WeatherForecastProps["variant"]>, string> = {
  strip: "gap-panel-sm grid-cols-[repeat(auto-fill,minmax(6rem,1fr))]",
  row: "auto-cols-[minmax(4rem,1fr)] grid-flow-col gap-1",
  list: "gap-panel-sm grid-cols-[auto_minmax(0,max-content)_minmax(0,1fr)]",
};

/** Several days or hours of weather as a labelled list. */
function WeatherForecast({
  days,
  label,
  unit,
  locale,
  variant = "strip",
  density,
  className,
  ...props
}: WeatherForecastProps): ReactElement {
  const list = (
    <ul
      aria-label={label}
      data-slot="weather-forecast"
      data-density={density}
      className={cn("grid min-w-0", VARIANT_CLASSES[variant], className)}
      {...props}
    >
      {days.map(({ id, ...day }) => (
        <WeatherSummary
          key={id}
          {...day}
          unit={unit}
          locale={locale}
          variant={variant === "list" ? "default" : "compact"}
          className={variant === "list" ? "col-span-full grid-cols-subgrid" : undefined}
          render={<li />}
        />
      ))}
    </ul>
  );
  return variant === "row" ? <ScrollArea scrollbars={<ScrollBar orientation="horizontal" />}>{list}</ScrollArea> : list;
}

export { WeatherForecast };
export type { WeatherForecastDay, WeatherForecastProps };
