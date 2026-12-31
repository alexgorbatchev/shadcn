import { DensityContext } from "../density/DensityContext.js";
import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import type { IDensityProps } from "../density/types.js";
import { useDensity } from "../hooks/useDensity.js";
import { useHighlightSource } from "../hooks/useHighlightSource.js";
import { usePortalContainer } from "../hooks/usePortalContainer.js";
import { usePortalNode } from "../hooks/usePortalNode.js";
import { PortalProvider } from "./PortalProvider.js";
import { createContext, use, useRef, useState, type ReactElement } from "react";

import { useDirection } from "@base-ui/react/direction-provider";
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import { cn } from "../utils/cn.js";

/** The element a keyboard-raised menu belongs to, or null after a pointer opened it. */
interface IKeyboardTarget {
  target: Element | null;
  setTarget: (target: Element | null) => void;
}

const KeyboardTargetContext = createContext<IKeyboardTarget | null>(null);

function ContextMenu({ analytics, ...props }: ContextMenuPrimitive.Root.Props & IAnalyticsProps): ReactElement {
  const trackedOnOpenChange = useAnalyticsCallback(
    "ContextMenu",
    analytics,
    (open, _details) => ({ name: "ui.open-request", open }),
    props.onOpenChange,
  );

  const [target, setTarget] = useState<Element | null>(null);

  return (
    <KeyboardTargetContext value={{ target, setTarget }}>
      <ContextMenuPrimitive.Root data-slot="context-menu" {...props} onOpenChange={trackedOnOpenChange} />
    </KeyboardTargetContext>
  );
}

function ContextMenuPortal({ container, ref, children, ...props }: ContextMenuPrimitive.Portal.Props): ReactElement {
  const resolvedContainer = usePortalContainer(container);
  const portal = usePortalNode(ref);
  return (
    <ContextMenuPrimitive.Portal
      data-slot="context-menu-portal"
      container={resolvedContainer}
      ref={portal.ref}
      {...props}
    >
      <PortalProvider container={portal.node}>{children}</PortalProvider>
    </ContextMenuPrimitive.Portal>
  );
}

type ContextMenuTriggerProps = ContextMenuPrimitive.Trigger.Props & IDensityProps;

function ContextMenuTrigger({
  density,
  className,
  onContextMenu,
  onTouchStart,
  ...props
}: ContextMenuTriggerProps): ReactElement {
  const keyboard = use(KeyboardTargetContext);
  return (
    <ContextMenuPrimitive.Trigger
      data-density={density}
      data-slot="context-menu-trigger"
      className={(state) => cn("select-none", typeof className === "function" ? className(state) : className)}
      {...props}
      onContextMenu={(event) => {
        // Shift+F10 and the Menu key raise `contextmenu` at the middle of the focused element, where the menu
        // would cover what it acts on. Chrome sends its own as a mouse event with no button; a script-raised
        // one has no pointer type. A touch long press also has no button.
        const { button, pointerType } = event.nativeEvent as PointerEvent;
        const isFromKeyboard = pointerType ? pointerType === "mouse" && button === -1 : button !== 2;
        keyboard?.setTarget(isFromKeyboard && event.target instanceof Element ? event.target : null);
        onContextMenu?.(event);
      }}
      onTouchStart={(event) => {
        keyboard?.setTarget(null);
        onTouchStart?.(event);
      }}
    />
  );
}

type ContextMenuContentProps = ContextMenuPrimitive.Popup.Props &
  Pick<ContextMenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> &
  IDensityProps;

function ContextMenuContent({
  density,
  className,
  align = "start",
  alignOffset,
  side,
  sideOffset,
  ...props
}: ContextMenuContentProps): ReactElement {
  const target = use(KeyboardTargetContext)?.target;
  const positioner = useRef<HTMLDivElement>(null);
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const highlightSource = useHighlightSource();
  return (
    <DensityContext.Provider value={resolvedDensity}>
      <ContextMenuPortal>
        <ContextMenuPrimitive.Positioner
          dir={direction}
          className="isolate  outline-none"
          ref={positioner}
          {...(target && { anchor: target })}
          align={align}
          alignOffset={alignOffset ?? (target ? 0 : 4)}
          side={side ?? (target ? "bottom" : "right")}
          sideOffset={sideOffset ?? (target ? 4 : 0)}
        >
          <ContextMenuPrimitive.Popup
            dir={direction}
            data-density={resolvedDensity}
            data-slot="context-menu-content"
            {...highlightSource}
            // Menus never scroll: the development ScrollGuard reports one whose content outgrows the viewport.
            data-scroll="none"
            className={(state) =>
              cn(
                "   max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md bg-popover p-1 text-popover-foreground  border border-frame-edge shadow-frame duration-100 outline-none       data-open:animate-in data-open:fade-in-0  data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none ",
                typeof className === "function" ? className(state) : className,
              )
            }
            // A keyboard open highlights the first item, as a menu button does.
            {...(target && {
              initialFocus: () => positioner.current?.querySelector<HTMLElement>('[role^="menuitem"]') ?? true,
            })}
            {...props}
          />
        </ContextMenuPrimitive.Positioner>
      </ContextMenuPortal>
    </DensityContext.Provider>
  );
}

export {
  MenuGroup as ContextMenuGroup,
  MenuLabel as ContextMenuLabel,
  MenuItem as ContextMenuItem,
  MenuCheckboxItem as ContextMenuCheckboxItem,
  MenuRadioGroup as ContextMenuRadioGroup,
  MenuRadioItem as ContextMenuRadioItem,
  MenuSeparator as ContextMenuSeparator,
  MenuShortcut as ContextMenuShortcut,
  MenuSub as ContextMenuSub,
  MenuSubTrigger as ContextMenuSubTrigger,
  MenuSubContent as ContextMenuSubContent,
} from "./MenuParts.js";

export { ContextMenu, ContextMenuPortal, ContextMenuTrigger, ContextMenuContent };
