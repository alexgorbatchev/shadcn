import { useRender } from "@base-ui/react/use-render";
import type { ReactElement } from "react";
import type { IDropTargetOptions } from "../drag-drop/types.js";
type DropTargetState = {
    slot: "drop-target";
    over: boolean;
    effect: DataTransfer["dropEffect"];
};
type DropTargetProps = Omit<useRender.ComponentProps<"div", DropTargetState>, "onDrop"> & IDropTargetOptions;
export declare function DropTarget({ analytics, accept, canDrop, getDropEffect, getAnnouncement, onDrop, render, ...props }: DropTargetProps): ReactElement;
export {};
