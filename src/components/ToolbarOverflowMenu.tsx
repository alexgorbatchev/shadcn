import { Children, Fragment, useRef, useSyncExternalStore, type ReactElement, type RefObject } from "react";
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar";
import { EllipsisIcon } from "lucide-react";
import type { IDensityProps } from "../density/types.js";
import type { MenuPopupProps } from "../menu/types.js";
import { getToolbarPart } from "../toolbar/getToolbarPart.js";
import type { IToolbarMovedItem, IToolbarMovedItemStore, IToolbarOverflow } from "../toolbar/types.js";
import { cn } from "../utils/cn.js";
import { buttonVariants } from "./Button.js";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./DropdownMenu.js";
import { MenuLinkItem } from "./MenuParts.js";

interface IToolbarOverflowItemProps {
  item: IToolbarMovedItem;
  /** Runs the control's own action. */
  onChoose: () => void;
}

// The moved control reports its own activation, so its menu item stays silent.
function ToolbarOverflowItem({ item, onChoose }: IToolbarOverflowItemProps): ReactElement {
  const content = Children.toArray([item.children, item.label]);
  if (item.link) {
    const { render, ...link } = item.link;
    return (
      <MenuLinkItem
        closeOnClick
        {...link}
        render={typeof render === "function" ? (props) => render(props, { orientation: "horizontal" }) : render}
        analytics={false}
      >
        {content}
      </MenuLinkItem>
    );
  }
  if (item.isPressed === undefined) {
    return (
      <DropdownMenuItem analytics={false} disabled={item.isDisabled} onClick={onChoose}>
        {content}
      </DropdownMenuItem>
    );
  }
  return (
    <DropdownMenuCheckboxItem
      analytics={false}
      closeOnClick
      checked={item.isPressed}
      disabled={item.isDisabled}
      onCheckedChange={onChoose}
    >
      {content}
    </DropdownMenuCheckboxItem>
  );
}

interface IToolbarOverflowMenuProps extends IDensityProps {
  label: string;
  sideOffset?: MenuPopupProps["sideOffset"];
  overflow: IToolbarOverflow;
  store: IToolbarMovedItemStore;
  menuSlotRef: RefObject<HTMLSpanElement | null>;
  finalFocus?: () => HTMLElement | null;
}

/** The button at a toolbar's end and the menu with the controls that do not fit. */
export function ToolbarOverflowMenu({
  density,
  label,
  sideOffset,
  overflow,
  store,
  menuSlotRef,
  finalFocus,
}: IToolbarOverflowMenuProps): ReactElement {
  const items = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  const isItemChosenRef = useRef(false);
  const choose = (id: string): void => {
    isItemChosenRef.current = true;
    getToolbarPart(menuSlotRef.current?.parentElement, id)?.click();
  };
  return (
    <DropdownMenu
      onOpenChange={(open) => {
        if (open) isItemChosenRef.current = false;
      }}
    >
      <DropdownMenuTrigger
        render={
          <ToolbarPrimitive.Button
            data-slot="toolbar-overflow-trigger"
            className={cn(buttonVariants({ variant: overflow.variant, size: "icon" }))}
            aria-label={label}
          />
        }
      >
        <EllipsisIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        density={density}
        align="end"
        sideOffset={sideOffset}
        // A control may keep its name for screen readers only, beside its icon; in the menu the name is what it shows.
        className="[&_.sr-only]:not-sr-only"
        finalFocus={() => (isItemChosenRef.current ? (finalFocus?.() ?? true) : true)}
      >
        {overflow.moved.map(({ id, section }, index) => {
          const item = items.get(id);
          return (
            <Fragment key={id}>
              {index > 0 && overflow.moved[index - 1]?.section !== section && <DropdownMenuSeparator />}
              {item && <ToolbarOverflowItem item={item} onChoose={() => choose(id)} />}
            </Fragment>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
