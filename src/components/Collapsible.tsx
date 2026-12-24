import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import type { ReactElement } from "react";

import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";
import { DisclosureChevron, disclosureContentClassName, disclosureHeaderClassName } from "./DisclosureHeader.js";

function Collapsible({ analytics, ...props }: CollapsiblePrimitive.Root.Props & IAnalyticsProps): ReactElement {
  const trackedOnOpenChange = useAnalyticsCallback(
    "Collapsible",
    analytics,
    (open, _details) => ({ name: "ui.open-request", open }),
    props.onOpenChange,
  );

  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} onOpenChange={trackedOnOpenChange} />;
}

type CollapsibleLook = "plain" | "section";

type CollapsibleTriggerProps = CollapsiblePrimitive.Trigger.Props & {
  /**
   * `plain` (the default) adds no look, for a trigger with its own, such as a `Button`. `section` draws the full-width
   * header bar of an `Accordion`, with its chevron at the trailing edge.
   */
  variant?: CollapsibleLook;
};

function CollapsibleTrigger({
  variant = "plain",
  className,
  children,
  ...props
}: CollapsibleTriggerProps): ReactElement {
  if (variant === "plain") {
    return (
      <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" className={className} {...props}>
        {children}
      </CollapsiblePrimitive.Trigger>
    );
  }
  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      className={(state) =>
        cn(disclosureHeaderClassName, "rounded-sm", typeof className === "function" ? className(state) : className)
      }
      {...props}
    >
      {wrapControlText(children)}
      <DisclosureChevron placement="end" />
    </CollapsiblePrimitive.Trigger>
  );
}

type CollapsibleContentProps = CollapsiblePrimitive.Panel.Props & {
  /** `section` starts the content at the label of a `section` trigger. `plain` (the default) adds no space. */
  variant?: CollapsibleLook;
};

function CollapsibleContent({ variant = "plain", className, ...props }: CollapsibleContentProps): ReactElement {
  return (
    <CollapsiblePrimitive.Panel
      data-slot="collapsible-content"
      className={(state) =>
        cn(
          variant === "section" && cn(disclosureContentClassName, "text-sm"),
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
