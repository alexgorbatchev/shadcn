import { useLinkAnalyticsCallback } from "../hooks/useLinkAnalyticsCallback.js";
import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { ChevronRightIcon, MoreHorizontalIcon } from "lucide-react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "../utils/cn.js";
import type { HeadingSize } from "./Heading.js";

type BreadcrumbProps = ComponentProps<"nav"> & IDensityProps;

function Breadcrumb({ density, className, ...props }: BreadcrumbProps): ReactElement {
  return (
    <nav aria-label="breadcrumb" data-density={density} data-slot="breadcrumb" className={cn(className)} {...props} />
  );
}

const LIST_SIZE_CLASSES: Record<HeadingSize, string> = {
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
    size?: HeadingSize;
    /**
     * `wrap` (the default) lets a long path break onto more lines. `truncate` keeps the path on one line: every item
     * shrinks and ends in an ellipsis, longer items giving up more width, while separators keep their size. Give each
     * truncated item its full text as a tooltip or accessible name.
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
    <ol
      data-density={density}
      data-slot="breadcrumb-list"
      data-overflow={overflow}
      className={cn(
        "flex items-center gap-control-gap text-muted-foreground",
        LIST_SIZE_CLASSES[size],
        overflow === "wrap"
          ? "flex-wrap wrap-break-word"
          : "min-w-0 flex-nowrap overflow-hidden whitespace-nowrap [&>li]:min-w-0 [&>li>*]:min-w-0 [&>li>*]:truncate [&>li[data-slot=breadcrumb-separator]]:shrink-0",
        className,
      )}
      {...props}
    />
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

type BreadcrumbLinkProps = IAnalyticsProps & useRender.ComponentProps<"a"> & IDensityProps;

function BreadcrumbLink({ analytics, density, className, render, ...props }: BreadcrumbLinkProps): ReactElement {
  const onClick = useLinkAnalyticsCallback("BreadcrumbLink", analytics, props.onClick, render !== undefined);
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "inline-block cursor-pointer rounded-xs px-0.5 -mx-0.5 text-muted-foreground no-underline visited:text-muted-foreground active:text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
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
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        ...(isCustomRender ? {} : { role: "link", "aria-disabled": "true" }),
        "aria-current": "page",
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
      className={cn("flex size-5 items-center justify-center [&>svg]:size-4", className)}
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
