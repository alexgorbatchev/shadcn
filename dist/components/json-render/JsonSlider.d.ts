import { type BaseComponentProps } from "@json-render/react";
import { type JsonProps } from "./catalog.js";
/**
 * A range slider. Bound to a value the author left `null`, it reads "Not set" instead of its minimum until the person
 * moves it, so it never shows a value it would not send.
 */
export declare const JsonSlider: ({ props, bindings, emit }: BaseComponentProps<JsonProps<"Slider">>) => import("react").JSX.Element;
