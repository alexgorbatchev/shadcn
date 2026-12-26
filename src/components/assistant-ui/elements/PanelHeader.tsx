import type { JSX, ReactNode } from "react";
import { AnalyticsButton } from "../../analytics/AnalyticsButton.js";
import { cn } from "../../../utils/cn.js";

interface IPanelHeaderProps {
  /** Component name reported with the header's activation event. */
  component: string;
  isOpen: boolean;
  /** Omit when there is nothing to open: the header is then plain text. */
  onToggle?: (() => void) | undefined;
  children: ReactNode;
}

const layout = "flex w-full min-w-0 items-center gap-2.5 px-panel-sm py-control-y text-start text-base";

/** The first row of a framed panel. It fills the frame's width, so the frame supplies the only border. */
export function PanelHeader({ component, isOpen, onToggle, children }: IPanelHeaderProps): JSX.Element {
  if (!onToggle)
    return (
      <div data-testid="PanelHeader" data-slot="panel-header" className={layout}>
        {children}
      </div>
    );
  return (
    <AnalyticsButton
      component={component}
      type="button"
      data-testid="PanelHeader"
      data-slot="panel-header"
      aria-expanded={isOpen}
      onClick={onToggle}
      className={cn(
        layout,
        "group/trigger min-h-[max(var(--ag-control-h),var(--ag-target-min))] cursor-pointer transition-colors outline-none hover:bg-foreground/[0.03] focus-visible:ring-(length:--focus-line) focus-visible:ring-focus focus-visible:ring-inset motion-reduce:transition-none",
        "rounded-t-[max(0px,calc(var(--radius-md)-1px))] last:rounded-b-[max(0px,calc(var(--radius-md)-1px))]",
      )}
    >
      {children}
    </AnalyticsButton>
  );
}
