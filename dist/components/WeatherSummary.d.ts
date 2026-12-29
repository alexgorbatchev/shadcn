import type { ReactElement, ReactNode } from "react";
import { useRender } from "@base-ui/react/use-render";
import type { Density, IDensityProps } from "../density/types.js";
type WeatherCondition = "clear" | "partly-cloudy" | "cloudy" | "fog" | "drizzle" | "rain" | "snow" | "thunderstorm";
type TemperatureUnit = "celsius" | "fahrenheit";
interface IWeatherDay {
    /** Day or period name, such as a formatted date. */
    label: ReactNode;
    condition: WeatherCondition;
    /** Localized condition text; defaults to an English name for `condition`. */
    conditionLabel?: string;
    high: number;
    /** Leave out for a single moment, such as one hour, so `high` reads as the temperature then. */
    low?: number;
    /** Chance of precipitation from 0 to 100. */
    precipitationProbability?: number;
}
type WeatherSummaryState = {
    slot: "weather-summary";
    condition: WeatherCondition;
    density?: Density;
};
type WeatherSummaryProps = Omit<useRender.ComponentProps<"div", WeatherSummaryState>, "children"> & IDensityProps & IWeatherDay & {
    unit?: TemperatureUnit;
    /** BCP 47 locale for temperatures and percentages; defaults to the runtime locale. */
    locale?: string;
    /** `compact` keeps the condition name for assistive technology only. */
    variant?: "default" | "compact";
};
/** One day's or hour's forecast: label, condition icon and name, temperatures, and precipitation chance. */
declare function WeatherSummary({ label, condition, conditionLabel, high, low, precipitationProbability, unit, locale, variant, density, className, render, ...props }: WeatherSummaryProps): ReactElement;
export { WeatherSummary };
export type { IWeatherDay, TemperatureUnit, WeatherCondition, WeatherSummaryProps };
