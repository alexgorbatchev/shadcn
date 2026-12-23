import { useRender } from "@base-ui/react/use-render";
import type { ReactElement } from "react";
import type { IDragSourceOptions } from "../drag-drop/types.js";
type DragSourceState = {
    slot: "drag-source";
    dragging: boolean;
};
type DragSourceProps = Omit<useRender.ComponentProps<"div", DragSourceState>, "onDragStart" | "onDragEnd"> & IDragSourceOptions;
export declare function DragSource({ type, data, labels, effectAllowed, disabled, render, ...props }: DragSourceProps): ReactElement;
export {};
