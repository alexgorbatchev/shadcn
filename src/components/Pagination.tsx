import { AnalyticsLink } from "./analytics/AnalyticsLink.js";
import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "lucide-react";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";

import { buttonVariants } from "./Button.js";
import type { VariantProps } from "class-variance-authority";

type PaginationProps = ComponentProps<"nav"> & IDensityProps;

function Pagination({ density, className, ...props }: PaginationProps): ReactElement {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-density={density}
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  );
}

type PaginationContentProps = ComponentProps<"ul"> & IDensityProps;

function PaginationContent({ density, className, ...props }: PaginationContentProps): ReactElement {
  return (
    <ul
      data-density={density}
      data-slot="pagination-content"
      className={cn("flex items-center gap-1", className)}
      {...props}
    />
  );
}

function PaginationItem({ className, ...props }: ComponentProps<"li">): ReactElement {
  return <li data-slot="pagination-item" className={cn("flex", className)} {...props} />;
}

type PaginationLinkProps = {
  isActive?: boolean;
} & Pick<VariantProps<typeof buttonVariants>, "size"> &
  ComponentProps<"a">;

function PaginationLink({
  analytics,
  density,
  className,
  isActive,
  size = "icon",
  children,
  ...props
}: PaginationLinkProps & IDensityProps & IAnalyticsProps): ReactElement {
  return (
    <AnalyticsLink
      component="PaginationLink"
      analytics={analytics}
      data-density={density}
      className={cn(
        buttonVariants({ variant: "outline", size }),
        "control-text-trim data-disabled:focus-visible:ring-(length:--focus-line)",
        className,
      )}
      aria-current={isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={isActive}
      {...props}
    >
      {wrapControlText(children)}
    </AnalyticsLink>
  );
}

type PaginationDirectionProps = ComponentProps<typeof PaginationLink> & { text?: string };

function PaginationPrevious({
  density,
  className,
  text = "Previous",
  ...props
}: PaginationDirectionProps): ReactElement {
  return (
    <PaginationLink
      density={density}
      aria-label="Go to previous page"
      size="default"
      className={cn("max-sm:w-control max-sm:px-0! sm:ps-1.5!", className)}
      {...props}
    >
      <ChevronLeftIcon data-icon="inline-start" className="rtl:rotate-180" />
      <span className="hidden sm:block">{text}</span>
    </PaginationLink>
  );
}

function PaginationNext({ density, className, text = "Next", ...props }: PaginationDirectionProps): ReactElement {
  return (
    <PaginationLink
      density={density}
      aria-label="Go to next page"
      size="default"
      className={cn("max-sm:w-control max-sm:px-0! sm:pe-1.5!", className)}
      {...props}
    >
      <span className="hidden sm:block">{text}</span>
      <ChevronRightIcon data-icon="inline-end" className="rtl:rotate-180" />
    </PaginationLink>
  );
}

type PaginationEllipsisProps = ComponentProps<"span"> & IDensityProps;

function PaginationEllipsis({ density, className, ...props }: PaginationEllipsisProps): ReactElement {
  return (
    <span
      aria-hidden
      data-density={density}
      data-slot="pagination-ellipsis"
      className={cn("flex size-control items-center justify-center [&_svg:not([class*='size-'])]:size-4", className)}
      {...props}
    >
      <MoreHorizontalIcon />
      <span className="sr-only">More pages</span>
    </span>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
};
