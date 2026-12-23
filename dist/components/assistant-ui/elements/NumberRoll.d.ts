import { type ComponentProps, type ReactElement } from "react";
type NumberRollProps = Omit<ComponentProps<"span">, "children" | "prefix" | "className" | "style"> & {
    value: number;
    format?: Intl.NumberFormatOptions;
    locales?: Intl.LocalesArgument;
    prefix?: string;
    suffix?: string;
    trend?: "auto" | "up" | "down";
    duration?: number;
};
/** Locale-aware odometer. Native Web Animations remain scoped to these elements in every ShadowRoot. */
export declare function NumberRoll({ value, format, locales, prefix, suffix, trend, duration, ...props }: NumberRollProps): ReactElement;
export {};
