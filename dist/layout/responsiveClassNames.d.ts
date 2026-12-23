import type { LayoutBreakpoint, ResponsiveValue } from "./types.js";
/** Resolves a responsive value to the literal class names of each breakpoint it sets. */
export declare function responsiveClassNames<Value extends string | number>(value: ResponsiveValue<Value> | undefined, classes: Readonly<Record<LayoutBreakpoint, Readonly<Record<Value, string>>>>): string;
