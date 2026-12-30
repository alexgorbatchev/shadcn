import type { IAnalyticsProps } from "../../analytics/types.js";
import { useAnalyticsCallback } from "../../hooks/useAnalyticsCallback.js";
import type { ComponentProps, ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
import { MessageScroller as MessageScrollerPrimitive } from "@shadcn/react/message-scroller";
import { ArrowDownIcon } from "lucide-react";
import { useMediaQuery } from "usehooks-ts";
import { cn } from "../../utils/cn.js";
import { Button } from "../Button.js";

function MessageScrollerProvider(props: ComponentProps<typeof MessageScrollerPrimitive.Provider>): ReactElement {
  return <MessageScrollerPrimitive.Provider {...props} />;
}
type MessageScrollerProps = ComponentProps<typeof MessageScrollerPrimitive.Root> & IDensityProps;
function MessageScroller({ density, className, ...props }: MessageScrollerProps): ReactElement {
  return (
    <MessageScrollerPrimitive.Root
      data-slot="message-scroller"
      data-density={density}
      className={cn(
        "group/message-scroller relative grid size-full min-h-0 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-hidden has-[>[data-slot=message-scroller-button]]:grid-cols-[minmax(0,1fr)_minmax(3.5rem,max-content)]",
        // Messages paint over an edge of the viewport itself, so a layer above them draws it.
        "after:pointer-events-none after:z-1 after:col-start-1 after:row-start-1 has-[>[data-slot=message-scroller-viewport]:focus-visible]:after:content-[''] has-[>[data-slot=message-scroller-viewport]:focus-visible]:after:outline-1 has-[>[data-slot=message-scroller-viewport]:focus-visible]:after:-outline-offset-1 has-[>[data-slot=message-scroller-viewport]:focus-visible]:after:outline-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
type MessageScrollerViewportProps = ComponentProps<typeof MessageScrollerPrimitive.Viewport> & IDensityProps;
function MessageScrollerViewport({ density, className, ...props }: MessageScrollerViewportProps): ReactElement {
  return (
    <MessageScrollerPrimitive.Viewport
      data-slot="message-scroller-viewport"
      data-density={density}
      className={cn(
        "col-start-1 row-start-1 size-full min-h-0 min-w-0 scroll-fade-y [--scroll-fade-size:2px] [--scroll-fade-reveal:1rem] [scrollbar-width:thin] [scrollbar-gutter:stable] overflow-y-auto overscroll-contain contain-content outline-none data-autoscrolling:[scrollbar-color:transparent_transparent] data-pending-scroll:invisible",
        className,
      )}
      {...props}
    />
  );
}
type MessageScrollerContentProps = ComponentProps<typeof MessageScrollerPrimitive.Content> & IDensityProps;
function MessageScrollerContent({ density, className, ...props }: MessageScrollerContentProps): ReactElement {
  return (
    <MessageScrollerPrimitive.Content
      data-slot="message-scroller-content"
      data-density={density}
      className={cn("flex h-max min-h-full flex-col gap-turn", className)}
      {...props}
    />
  );
}
type MessageScrollerItemProps = ComponentProps<typeof MessageScrollerPrimitive.Item> & IDensityProps;
function MessageScrollerItem({
  density,
  className,
  scrollAnchor = false,
  ...props
}: MessageScrollerItemProps): ReactElement {
  return (
    <MessageScrollerPrimitive.Item
      data-slot="message-scroller-item"
      data-density={density}
      scrollAnchor={scrollAnchor}
      className={cn("min-w-0 shrink-0", className)}
      {...props}
    />
  );
}
type MessageScrollerButtonProps = IAnalyticsProps &
  ComponentProps<typeof MessageScrollerPrimitive.Button> &
  Pick<ComponentProps<typeof Button>, "variant" | "size"> &
  IDensityProps;
function MessageScrollerButton({
  analytics,
  density,
  direction = "end",
  behavior,
  className,
  children,
  render,
  variant = "secondary",
  size = "icon-sm",
  ...props
}: MessageScrollerButtonProps): ReactElement {
  const trackedOnClick = useAnalyticsCallback(
    "MessageScrollerButton",
    analytics,
    { name: "ui.activate" },
    props.onClick,
  );

  const isReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  return (
    <MessageScrollerPrimitive.Button
      data-slot="message-scroller-button"
      data-density={density}
      data-variant={variant}
      data-size={size}
      direction={direction}
      behavior={isReducedMotion ? "instant" : behavior}
      className={cn(
        "col-start-2 row-start-1 m-3 justify-self-center border-input bg-background text-foreground transition-opacity duration-120 motion-reduce:transition-none hover:bg-muted hover:text-foreground data-[active=false]:pointer-events-none data-[active=false]:opacity-0 data-[active=true]:opacity-100 data-[direction=end]:self-end data-[direction=start]:self-start",
        className,
      )}
      render={render ?? <Button density={density} variant={variant} size={size} hitArea="large" />}
      {...props}
      onClick={trackedOnClick}
    >
      {children ?? (
        <>
          <ArrowDownIcon aria-hidden="true" className={direction === "start" ? "rotate-180" : undefined} />
          <span className="sr-only">{direction === "end" ? "Scroll to end" : "Scroll to start"}</span>
        </>
      )}
    </MessageScrollerPrimitive.Button>
  );
}
export {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
};
