import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import { cn } from "../utils/cn.js";
import { HEADING_SIZE_CLASSES, Heading } from "./Heading.js";
import type { HeadingSize } from "./Heading.js";
type PageHeaderBaseProps = IDensityProps & {
  /** Context above the page title without introducing another heading. */
  eyebrow?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
};

type PageHeaderProps = PageHeaderBaseProps &
  (
    | {
        title: string;
        /** The title's visual size. Defaults to `xl`; a page's own title can take a display size such as `3xl`. */
        titleSize?: HeadingSize;
        /** Props for the title's `h1`, such as a `ref` and `tabIndex={-1}` so the app can move focus to it. */
        headingProps?: Omit<ComponentProps<"h1">, "children">;
        breadcrumbs?: ReactNode;
      }
    | {
        /** Omit `title` when `breadcrumbs` carries the page's `h1` as its last step. */
        title?: undefined;
        titleSize?: never;
        headingProps?: never;
        breadcrumbs: ReactNode;
      }
  );

/**
 * Centres the title's first line on a standard control. The actions reserve a first line as tall as the larger of the two,
 * so title and actions share a centre whichever is taller, and a title that wraps keeps its first line in place.
 */
const TITLE_OFFSET_CLASS = "mt-[max(0px,calc((var(--ag-control-h)-1lh)/2))]";

function PageHeader({
  title,
  titleSize = "xl",
  headingProps,
  eyebrow,
  description,
  breadcrumbs,
  actions,
  density,
}: PageHeaderProps): ReactElement {
  const hasSeparateTitle = title !== undefined;
  const centersOnActions = Boolean(actions);
  return (
    <header
      data-density={density}
      data-slot="page-header"
      data-scroll="none"
      className="flex min-w-0 flex-col gap-field-gap"
    >
      {hasSeparateTitle && breadcrumbs}
      {/* Above the row, so the actions stay level with the title. */}
      {eyebrow != null && (
        <div className="-mb-[calc(var(--ag-field-gap)-0.5rem)] text-xs font-medium tracking-widest text-muted-foreground">
          {eyebrow}
        </div>
      )}
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-panel">
        <div className="min-w-0">
          {hasSeparateTitle ? (
            <Heading
              level={1}
              size={titleSize}
              {...headingProps}
              className={cn("outline-none", centersOnActions && TITLE_OFFSET_CLASS, headingProps?.className)}
            >
              {title}
            </Heading>
          ) : (
            <div className={cn(centersOnActions && "flex min-h-control min-w-0 flex-wrap items-center")}>
              {breadcrumbs}
            </div>
          )}
          {description && <div className="mt-1 text-sm text-muted-foreground">{description}</div>}
        </div>
        {actions && (
          <div className="flex min-w-0 max-w-full flex-wrap items-center gap-control-gap wrap-anywhere">
            {centersOnActions && (
              <span
                aria-hidden="true"
                className={cn(HEADING_SIZE_CLASSES[titleSize], "-me-control-gap h-[max(1lh,var(--ag-control-h))] w-0")}
              />
            )}
            {actions}
          </div>
        )}
      </div>
    </header>
  );
}
export { PageHeader };
export type { PageHeaderProps };
