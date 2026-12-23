import { type BaseComponentProps } from "@json-render/react";
import { type JsonProps } from "./catalog.js";
/**
 * A group of toggle buttons. Bound to an answer it is a question: its label sits above the options and names the group,
 * pressed options show a check, and its checks validate it. Unbound it switches a view and keeps working in every mode.
 */
export declare const JsonToggleGroup: ({ props, bindings, emit }: BaseComponentProps<JsonProps<"ToggleGroup">>) => import("react").JSX.Element;
