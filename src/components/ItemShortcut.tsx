import type { ComponentProps, ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import { cn } from "../utils/cn.js";

type ItemShortcutProps = ComponentProps<"span"> & IDensityProps;

/** The keys at the end of a menu or command row. Every menu and `Command` draw their shortcuts with it. */
export function ItemShortcut({ density, className, children, ...props }: ItemShortcutProps): ReactElement {
  return (
    <span
      data-density={density}
      className={cn(
        // The padding keeps the longest label clear of its shortcut. The box has the label's font and is trimmed to its
        // capitals, as the label is, so centring both in the row puts the smaller keys on the label's baseline.
        "ms-auto shrink-0 ps-4 whitespace-nowrap text-muted-foreground [text-box:trim-both_cap_alphabetic]",
        // Keycaps have the fill of the highlighted row, so there they take the popup's.
        "group-focus/menu-item:[&_[data-slot=kbd]]:border-input group-focus/menu-item:[&_[data-slot=kbd]]:bg-popover",
        "group-focus/menu-item:text-accent-foreground group-data-[selected=true]/command-item:text-foreground",
        className,
      )}
      {...props}
    >
      <span className="text-xs">{children}</span>
    </span>
  );
}
