import type { ComponentProps, ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import { type IWeatherDay, type TemperatureUnit } from "./WeatherSummary.js";
type WeatherForecastDay = IWeatherDay & {
    id: string;
};
type WeatherForecastProps = Omit<ComponentProps<"ul">, "children"> & IDensityProps & {
    days: readonly WeatherForecastDay[];
    /** Accessible name of the forecast list. */
    label: string;
    unit?: TemperatureUnit;
    locale?: string;
    /** `strip` shows compact days side by side and wraps them; `list` shows one detailed day per row. */
    variant?: "strip" | "list";
};
/** Several days of weather as a labelled list. */
declare function WeatherForecast({ days, label, unit, locale, variant, density, className, ...props }: WeatherForecastProps): ReactElement;
export { WeatherForecast };
export type { WeatherForecastDay, WeatherForecastProps };
