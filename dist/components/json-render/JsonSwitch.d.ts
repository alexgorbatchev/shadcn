import { type BaseComponentProps } from "@json-render/react";
import { type JsonProps } from "./catalog.js";
/**
 * A toggle switch. Bound to a value the author left `null`, it reads "Not set" beside an off switch until the person
 * turns it on or off, so it never shows "off" as an answer it would not send.
 */
export declare const JsonSwitch: ({ props, bindings, emit }: BaseComponentProps<JsonProps<"Switch">>) => import("react").JSX.Element;
