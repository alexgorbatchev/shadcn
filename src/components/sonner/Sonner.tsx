import type { IAnalyticsProps } from "../../analytics/types.js";
import { useAnalyticsCallback } from "../../hooks/useAnalyticsCallback.js";
import type { MouseEvent, ReactElement } from "react";
import type { ToasterProps } from "sonner";
import type { IDensityProps } from "../../density/types.js";
import { Toaster } from "sonner";
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, LoaderCircleIcon, XIcon } from "lucide-react";
import { useTheme } from "../../hooks/useTheme.js";
import { useDensity } from "../../hooks/useDensity.js";
import { useDirection } from "@base-ui/react/direction-provider";
import { cn } from "../../utils/cn.js";
import { buttonVariants } from "../Button.js";

interface ISonnerLiveProps {
  /**
   * Render the notifications section as a polite live region. Defaults to true. Pass false when the
   * application announces each toast through its own live region, so screen readers hear it once.
   */
  live?: boolean;
}

type SonnerProps = Omit<ToasterProps, "containerLive"> & ISonnerLiveProps & IDensityProps & IAnalyticsProps;
function Sonner({
  analytics,
  density,
  className,
  toastOptions,
  icons,
  theme,
  dir,
  expand = true,
  live = true,
  style,
  ...props
}: SonnerProps): ReactElement {
  const activate = useAnalyticsCallback<[MouseEvent<HTMLDivElement>]>(
    "Sonner",
    analytics,
    { name: "ui.activate" },
    undefined,
  );
  const { resolvedTheme } = useTheme();
  const resolvedDensity = useDensity(density);
  const inheritedDirection = useDirection();
  return (
    <div
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("button,a[href]")) activate(event);
      }}
      data-slot="sonner"
      data-density={resolvedDensity}
      className="contents"
    >
      <Toaster
        theme={theme ?? resolvedTheme}
        dir={dir ?? inheritedDirection}
        expand={expand}
        containerLive={live}
        // Sonner's own stylesheet gives the toaster a system sans font. The toaster inherits the surrounding typeface
        // instead, set inline so it applies whether or not the consumer's CSS build generated any library class.
        style={{ fontFamily: "inherit", ["--width" as string]: "var(--container-sm)", ...style }}
        className={cn(
          "[@media(max-width:600px)]:[&[data-sonner-toaster]]:w-auto!",
          "[@media(max-width:600px)]:[&[data-sonner-toaster]]:left-[var(--mobile-offset-left)]!",
          "[@media(max-width:600px)]:[&[data-sonner-toaster]]:right-[var(--mobile-offset-right)]!",
          "[@media(max-width:600px)]:[&[data-sonner-toaster]_[data-sonner-toast]]:w-full!",
          className,
        )}
        icons={{
          success: (
            <span>
              <CircleCheckIcon aria-hidden="true" />
            </span>
          ),
          info: (
            <span>
              <InfoIcon aria-hidden="true" />
            </span>
          ),
          warning: (
            <span>
              <TriangleAlertIcon aria-hidden="true" />
            </span>
          ),
          error: (
            <span>
              <OctagonXIcon aria-hidden="true" className="text-destructive" />
            </span>
          ),
          loading: <LoaderCircleIcon aria-hidden="true" className="animate-spin motion-reduce:animate-none" />,
          close: <XIcon aria-hidden="true" />,
          ...icons,
        }}
        toastOptions={{
          ...toastOptions,
          unstyled: toastOptions?.unstyled ?? true,
          closeButtonAriaLabel: toastOptions?.closeButtonAriaLabel ?? "Close toast",
          classNames: {
            ...toastOptions?.classNames,
            toast: cn(
              "flex w-full items-center gap-control-gap rounded-md border border-frame-edge bg-popover p-panel text-sm leading-normal text-popover-foreground shadow-frame outline-none focus-visible:ring-(length:--focus-line) focus-visible:ring-focus",
              "max-[360px]:has-[>[data-button]]:flex-wrap",
              "data-[expanded=false]:data-[front=false]:[&>*]:opacity-0 data-[expanded=false]:data-[front=false]:[--y:translateY(calc(var(--lift-amount)*var(--toasts-before)))]!",
              toastOptions?.classNames?.toast,
            ),
            title: cn("font-medium", toastOptions?.classNames?.title),
            description: cn("text-muted-foreground!", toastOptions?.classNames?.description),
            content: cn(
              "flex min-w-0 flex-1 flex-col gap-1",
              "max-[360px]:[[data-sonner-toast]:has(>[data-button])>&]:basis-full",
              "max-[360px]:[[data-sonner-toast]:has(>[data-button])>[data-icon]+&]:basis-[calc(100%-1rem-var(--ag-control-gap))]",
              toastOptions?.classNames?.content,
            ),
            icon: cn(
              // A close button can make a one-line notification taller than the text. Longer messages start at the top.
              "relative flex w-4 shrink-0 items-center self-stretch [container-type:size] [&_svg]:size-4",
              "[@container_(height>=2lh)]:[&>span]:mt-[calc((1lh-1rem)/2)] [@container_(height>=2lh)]:[&>span]:self-start",
              toastOptions?.classNames?.icon,
            ),
            loader: cn(
              "[&.sonner-loader[data-visible=false]]:[transform:translate(-50%,-50%)]",
              toastOptions?.classNames?.loader,
            ),
            actionButton: cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "ms-auto",
              toastOptions?.classNames?.actionButton,
            ),
            cancelButton: cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "max-[360px]:[[data-sonner-toast]:not(:has(>[data-action]))>&]:ms-auto",
              toastOptions?.classNames?.cancelButton,
            ),
            closeButton: cn(
              buttonVariants({ variant: "outline", size: "icon-sm", hitArea: "large" }),
              "relative order-last shrink-0",
              "[[data-sonner-toast]:has(>[data-button])>&]:ms-[max(0px,calc((46px-var(--ag-control-h))/2-var(--ag-control-gap)))]",
              "border-input! bg-background! text-foreground! hover:bg-muted! focus-visible:border-focus!",
              // Sonner writes data-disabled="false" on its enabled close button.
              "data-[disabled=false]:border-solid!",
              toastOptions?.classNames?.closeButton,
            ),
          },
        }}
        {...props}
      />
    </div>
  );
}

export { Sonner, Sonner as SonnerToaster, Sonner as Toaster };
export { toast } from "sonner";
