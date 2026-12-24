import { Button } from "../../Button.js";
import type { JSX } from "react";
import type { ComponentProps } from "react";
import { Maximize2Icon, MinusIcon, PlusIcon, RotateCcwIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { mono } from "./constants.js";
import { paper } from "./constants.js";
export function Diagram({
  title,
  zoom,
  children,
  onZoomIn,
  onZoomOut,
  onReset,
  onExpand,
  ...props
}: IDiagramProps): JSX.Element {
  return (
    <div
      data-testid="Diagram"
      data-slot="diagram"
      className={cn(paper, "flex w-full max-w-md flex-col overflow-hidden rounded-md")}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-panel-sm py-control-y">
        {/* The title takes all spare room of a shared line; when both do not fit, the controls take the next line whole. */}
        <span className="min-w-0 grow-[999] truncate text-base font-medium">{title}</span>
        <div className="flex grow items-center gap-control-gap">
          <span className={cn(mono, "me-auto shrink-0 text-muted-foreground tabular-nums")}>
            {Math.round(zoom * 100)}%
          </span>
          <Button
            type="button"
            aria-label="Zoom out"
            onClick={onZoomOut}
            disabled={!onZoomOut}
            variant="ghost"
            size="icon"
          >
            <MinusIcon aria-hidden="true" />
          </Button>
          <Button
            type="button"
            aria-label="Zoom in"
            onClick={onZoomIn}
            disabled={!onZoomIn}
            variant="ghost"
            size="icon"
          >
            <PlusIcon aria-hidden="true" />
          </Button>
          <Button
            type="button"
            aria-label="Reset the view"
            onClick={onReset}
            disabled={!onReset}
            variant="ghost"
            size="icon"
          >
            <RotateCcwIcon aria-hidden="true" />
          </Button>
          <Button
            type="button"
            aria-label="Open full screen"
            onClick={onExpand}
            disabled={!onExpand}
            variant="ghost"
            size="icon"
          >
            <Maximize2Icon aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div className="border-border flex min-h-[160px] items-center justify-center overflow-hidden border-t p-panel">
        <div
          className="origin-center transition-transform duration-200 ease-out motion-reduce:transition-none"
          style={{ transform: `scale(${zoom})` }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
interface IDiagramProps extends Omit<
  Omit<ComponentProps<"div">, "title" | "zoom" | "children" | "onZoomIn" | "onZoomOut" | "onReset" | "onExpand">,
  "className" | "style"
> {
  title: string;
  zoom: number;
  children: React.ReactNode;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onReset?: () => void;
  onExpand?: () => void;
}
