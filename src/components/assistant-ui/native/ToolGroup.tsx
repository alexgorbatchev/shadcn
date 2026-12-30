import { AnalyticsButton } from "../../analytics/AnalyticsButton.js";
import { TaskStateIcon } from "../elements/TaskStateIcon.js";
import { disclosureTrigger } from "../elements/disclosureTrigger.js";
import type { ReactElement, ReactNode } from "react";
import { toolGroupVariants } from "./constants.js";
import { type ComponentProps } from "react";
import { memo, type PropsWithChildren } from "react";
import { type VariantProps } from "class-variance-authority";
import { cn } from "../../../utils/cn.js";
import { TriggerChevron } from "../elements/TriggerChevron.js";
import { IconSlot } from "../../IconSlot.js";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../Collapsible.js";
import { ToolDisclosureContent, ToolDisclosureRoot } from "./ToolDisclosure.js";

type ToolGroupTriggerProps = ComponentProps<typeof CollapsibleTrigger> & {
  count: number;
  active?: boolean;
  /** Says what the calls did in place of how many there were. */
  label?: ReactNode;
  /** Stands before the label while the calls are not running. */
  icon?: ReactNode;
};

type ToolGroupContract = {
  startIndex: number;
  endIndex: number;
};

export type ToolGroupRootProps = Omit<ComponentProps<typeof Collapsible>, "open" | "onOpenChange"> &
  VariantProps<typeof toolGroupVariants> & {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    defaultOpen?: boolean;
  };
export function ToolGroupRoot({ variant, ...props }: ToolGroupRootProps): ReactElement {
  return (
    <ToolDisclosureRoot
      data-testid="ToolGroupRoot"
      data-slot="tool-group-root"
      data-variant={variant ?? "outline"}
      {...props}
      frameClassName={cn(toolGroupVariants({ variant }), "group/tool-group-root")}
    />
  );
}
export function ToolGroupTrigger({
  count,
  active = false,
  label = `${count} tool ${count === 1 ? "call" : "calls"}`,
  icon,
  ...props
}: ToolGroupTriggerProps): ReactElement {
  return (
    <CollapsibleTrigger
      data-testid="ToolGroupTrigger"
      data-slot="tool-group-trigger"
      {...props}
      render={
        <AnalyticsButton
          component="ToolGroupTrigger"
          className={cn(
            disclosureTrigger,
            "aui-tool-group-trigger",
            "group-data-[variant=outline]/tool-group-root:min-h-[max(40px,var(--ag-target-min))] group-data-[variant=outline]/tool-group-root:w-full group-data-[variant=outline]/tool-group-root:px-panel group-data-[variant=outline]/tool-group-root:text-foreground",
            "group-data-[variant=muted]/tool-group-root:min-h-[max(40px,var(--ag-target-min))] group-data-[variant=muted]/tool-group-root:w-full group-data-[variant=muted]/tool-group-root:px-panel group-data-[variant=muted]/tool-group-root:text-foreground",
            "group-data-[variant=line]/tool-group-root:relative group-data-[variant=line]/tool-group-root:touch-target group-data-[variant=line]/tool-group-root:-ms-1 group-data-[variant=line]/tool-group-root:min-h-0 group-data-[variant=line]/tool-group-root:max-w-full group-data-[variant=line]/tool-group-root:items-start group-data-[variant=line]/tool-group-root:py-1 group-data-[variant=line]/tool-group-root:hover:bg-transparent group-data-[variant=line]/tool-group-root:not-focus-visible:outline-transparent",
          )}
        />
      }
    >
      {active ? (
        <TaskStateIcon state="working" />
      ) : (
        icon && (
          <IconSlot aria-hidden="true" fit className="[&_svg]:size-[1em]">
            {icon}
          </IconSlot>
        )
      )}
      <span
        data-slot="tool-group-trigger-label"
        className={cn(
          "aui-tool-group-trigger-label-wrapper inline-block min-w-0 text-start text-sm leading-none font-medium",
          "group-data-[variant=ghost]/tool-group-root:font-normal",
          "group-data-[variant=line]/tool-group-root:leading-[1lh] group-data-[variant=line]/tool-group-root:font-normal",
          "group-data-[variant=outline]/tool-group-root:grow",
          "group-data-[variant=muted]/tool-group-root:grow",
          active && "shimmer motion-reduce:animate-none",
        )}
      >
        {label}
      </span>
      <IconSlot className="group-not-data-[variant=line]/tool-group-root:h-auto">
        <TriggerChevron closed="down" />
      </IconSlot>
    </CollapsibleTrigger>
  );
}
export function ToolGroupContent({ children, ...props }: ComponentProps<typeof CollapsibleContent>): ReactElement {
  return (
    <ToolDisclosureContent
      data-testid="ToolGroupContent"
      data-slot="tool-group-content"
      {...props}
      frameClassName="aui-tool-group-content"
    >
      <div
        className={cn(
          "mt-2 flex flex-col gap-2",
          "group-data-[variant=ghost]/tool-group-root:mt-1 group-data-[variant=ghost]/tool-group-root:gap-1",
          "group-data-[variant=line]/tool-group-root:mt-1",
          "group-data-[variant=outline]/tool-group-root:mt-0 group-data-[variant=outline]/tool-group-root:border-t group-data-[variant=outline]/tool-group-root:px-panel group-data-[variant=outline]/tool-group-root:py-3",
          "group-data-[variant=muted]/tool-group-root:mt-0 group-data-[variant=muted]/tool-group-root:border-t group-data-[variant=muted]/tool-group-root:px-panel group-data-[variant=muted]/tool-group-root:py-3",
          "group-data-open/collapsible-content:animate-in group-data-open/collapsible-content:fade-in-0 group-data-open/collapsible-content:slide-in-from-top-1 motion-reduce:animate-none",
        )}
      >
        {children}
      </div>
    </ToolDisclosureContent>
  );
}

/**
 * @deprecated This wrapper targets the legacy `components.ToolGroup` prop
 * on `<MessagePrimitive.Parts>`. Use `<MessagePrimitive.GroupedParts>` with
 * a `groupBy` returning `"group-tool"` and compose `ToolGroupRoot` /
 * `ToolGroupTrigger` / `ToolGroupContent` directly. See `thread.tsx`.
 */
export const ToolGroup = Object.assign(
  memo(function ToolGroup({ children, startIndex, endIndex }: PropsWithChildren<ToolGroupContract>): ReactElement {
    const toolCount = endIndex - startIndex + 1;
    return (
      <ToolGroupRoot>
        <ToolGroupTrigger count={toolCount} />
        <ToolGroupContent>{children}</ToolGroupContent>
      </ToolGroupRoot>
    );
  }),
  { Root: ToolGroupRoot, Trigger: ToolGroupTrigger, Content: ToolGroupContent },
);
