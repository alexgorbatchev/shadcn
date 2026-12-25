import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn.js";
import type { JSX } from "react";
import { CollapsibleContent } from "../../Collapsible.js";
import { collapsePanel } from "./constants.js";
export function ReasoningContent({
  children,
  className,
  ...props
}: ComponentProps<typeof CollapsibleContent>): JSX.Element {
  return (
    <CollapsibleContent
      data-testid="ReasoningContent"
      data-slot="reasoning-content"
      {...props}
      className={(state) =>
        cn(
          collapsePanel,
          "aui-reasoning-content text-muted-foreground text-sm outline-none before:block before:mt-1 before:border-t before:border-border data-closed:pointer-events-none",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      {children}
    </CollapsibleContent>
  );
}
