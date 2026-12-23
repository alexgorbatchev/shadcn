import { type BaseComponentProps } from "@json-render/react";
import { type JsonProps } from "./catalog.js";
/**
 * A grid of at most `columns` equal columns, each at least `minColumnWidth` wide (240 px by default): the grid shows
 * min(columns, floor(width / minColumnWidth)) columns of its own width, never fewer than one, so it stacks in a narrow
 * container (a phone, or a page column beside an open panel) instead of squeezing its cells.
 */
export declare const JsonGrid: ({ props, children }: BaseComponentProps<JsonProps<"Grid">>) => import("react").JSX.Element;
