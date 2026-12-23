import { type BaseComponentProps } from "@json-render/react";
import { type JsonProps } from "./catalog.js";
/**
 * A menu of actions, or with a bound value a choice: the label then names the question, the trigger shows the chosen
 * item ("Choose…" before a choice) and the open menu marks the chosen item checked.
 */
export declare const JsonDropdownMenu: ({ props, bindings, emit }: BaseComponentProps<JsonProps<"DropdownMenu">>) => import("react").JSX.Element;
