import { useLinkAnalyticsCallback } from "../hooks/useLinkAnalyticsCallback.js";
import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import { use, type ComponentProps, type ReactElement, type ReactNode } from "react";
import { ChevronRightIcon, MoreHorizontalIcon } from "lucide-react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { BreadcrumbTruncateContext } from "../breadcrumb/BreadcrumbTruncateContext.js";
import { cn } from "../utils/cn.js";
import type { HeadingSize } from "./Heading.js";

type BreadcrumbProps = ComponentProps<"nav"> & IDensityProps;

function Breadcrumb({ density, className, ...props }: BreadcrumbProps): ReactElement {
  return (
    <nav aria-label="breadcrumb" data-density={density} data-slot="breadcrumb" className={cn(className)} {...props} />
  );
}

/** A trail has no landing page title to match. */
type BreadcrumbListSize = Exclude<HeadingSize, "display">;

const LIST_SIZE_CLASSES: Record<BreadcrumbListSize, string> = {
  sm: "text-sm leading-6",
  base: "text-base leading-6",
  lg: "text-lg leading-7",
  xl: "text-xl leading-7",
  "2xl": "text-2xl leading-8 tracking-tight",
  "3xl": "text-3xl leading-9 tracking-tight",
};

type BreadcrumbListProps = ComponentProps<"ol"> &
  IDensityProps & {
    /** Text size of the trail. Defaults to `sm`; set to match `Heading` when the final step is an inline page title. */
    size?: BreadcrumbListSize;
    /**
     * `wrap` (the default) lets a long path break onto more lines. `truncate` keeps the path on one line: the longest
     * steps give up width first and end in an ellipsis, and the last step, the current page, is cut only when nothing else
     * can give way. A step whose content is plain text shows it in full as its `title`; give any other step its own.
     */
    overflow?: "wrap" | "truncate";
  };

function BreadcrumbList({
  density,
  size = "sm",
  overflow = "wrap",
  className,
  ...props
}: BreadcrumbListProps): ReactElement {
  return (
    <BreadcrumbTruncateContext value={overflow === "truncate"}>
      <ol
        data-density={density}
        data-slot="breadcrumb-list"
        data-overflow={overflow}
        className={cn(
          "flex items-center gap-control-gap text-muted-foreground",
          LIST_SIZE_CLASSES[size],
          overflow === "wrap"
            ? "flex-wrap wrap-break-word"
            : cn(
                // The padding is room for a focused link's ring inside the clipped list.
                "-m-1 min-w-0 flex-nowrap overflow-hidden p-1 whitespace-nowrap [&>li>*]:min-w-0 [&>li>*]:truncate",
                // Steps before the page start at a few characters and share the remaining width equally, each up to its
                // own length, so short ones reach their full text before long ones do.
                "[&>li]:max-w-max [&>li]:min-w-[4ch] [&>li]:flex-[1_1_0]",
                "[&>li:last-child]:max-w-none [&>li:last-child]:flex-initial",
                "[&>li[data-slot=breadcrumb-separator]]:min-w-0 [&>li[data-slot=breadcrumb-separator]]:flex-none",
              ),
          className,
        )}
        {...props}
      />
    </BreadcrumbTruncateContext>
  );
}

type BreadcrumbItemProps = ComponentProps<"li"> & IDensityProps;

function BreadcrumbItem({ density, className, ...props }: BreadcrumbItemProps): ReactElement {
  return (
    <li
      data-density={density}
      data-slot="breadcrumb-item"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}

/** The full text of a step that its list may cut, when that text is known. */
function useStepTitle(children: ReactNode): string | undefined {
  return use(BreadcrumbTruncateContext) && typeof children === "string" ? children : undefined;
}

type BreadcrumbLinkProps = IAnalyticsProps & useRender.ComponentProps<"a"> & IDensityProps;

function BreadcrumbLink({ analytics, density, className, render, ...props }: BreadcrumbLinkProps): ReactElement {
  const title = useStepTitle(props.children);
  const onClick = useLinkAnalyticsCallback("BreadcrumbLink", analytics, props.onClick, render !== undefined);
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        title,
        className: cn(
          "inline-block cursor-pointer rounded-xs px-0.5 -mx-0.5 text-muted-foreground no-underline visited:text-muted-foreground active:text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-(length:--focus-line) focus-visible:ring-focus",
          className,
        ),
      },
      { ...props, onClick },
    ),
    render,
    state: {
      density,
      slot: "breadcrumb-link",
    },
  });
}

type BreadcrumbPageProps = useRender.ComponentProps<"span"> & IDensityProps;

function BreadcrumbPage({ density, className, render, ...props }: BreadcrumbPageProps): ReactElement {
  const isCustomRender = render !== undefined;
  const title = useStepTitle(props.children);
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        ...(isCustomRender ? {} : { role: "link", "aria-disabled": "true" }),
        "aria-current": "page",
        title,
        className: cn(isCustomRender ? "inline-block" : "inline-block font-normal text-foreground", className),
      },
      props,
    ),
    render,
    state: {
      density,
      slot: "breadcrumb-page",
    },
  });
}

type BreadcrumbSeparatorProps = ComponentProps<"li"> & IDensityProps;

function BreadcrumbSeparator({ density, children, className, ...props }: BreadcrumbSeparatorProps): ReactElement {
  return (
    <li
      data-density={density}
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("[&>svg]:size-[0.95em]", className)}
      {...props}
    >
      {children ?? <ChevronRightIcon className="rtl:rotate-180" />}
    </li>
  );
}

type BreadcrumbEllipsisProps = ComponentProps<"span"> & IDensityProps;

function BreadcrumbEllipsis({ density, className, ...props }: BreadcrumbEllipsisProps): ReactElement {
  return (
    <span
      data-density={density}
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn("flex size-5 max-h-full max-w-full items-center justify-center [&>svg]:size-4", className)}
      {...props}
    >
      <MoreHorizontalIcon />
      <span className="sr-only">More</span>
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
};
