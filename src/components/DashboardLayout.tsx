import type { ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import { cn } from "../utils/cn.js";
import { PageHeader } from "./PageHeader.js";
import { StatCard, type StatCardProps } from "./StatCard.js";
type DashboardStat = Omit<StatCardProps, "density"> & {
  id: string;
};
type DashboardLayoutProps = IDensityProps & {
  filters?: ReactNode;
  stats?: readonly DashboardStat[];
  children: ReactNode;
  footer?: ReactNode;
} & (
    | { title: string; description?: ReactNode; actions?: ReactNode; header?: never }
    | { header: ReactNode; title?: never; description?: never; actions?: never }
  ) &
  ({ variant?: "default"; sidebar?: never } | { variant: "split"; sidebar: ReactNode });
function DashboardLayout({
  title,
  description,
  actions,
  header,
  filters,
  stats = [],
  children,
  footer,
  density,
  variant = "default",
  sidebar,
}: DashboardLayoutProps): ReactElement {
  const split = variant === "split";
  return (
    <div
      data-density={density}
      data-slot="dashboard-layout"
      data-scroll="none"
      className={cn("grid min-w-0", split ? "gap-7" : "gap-6")}
    >
      {title === undefined ? header : <PageHeader title={title} description={description} actions={actions} />}
      {filters}
      {stats.length > 0 && (
        <div className="@container min-w-0">
          <div className="grid gap-4 @sm:grid-cols-2 @3xl:grid-cols-4">
            {stats.map(({ id, ...stat }) => (
              <StatCard key={id} {...stat} />
            ))}
          </div>
        </div>
      )}
      {split ? (
        <div
          data-slot="dashboard-columns"
          className="grid min-w-0 items-start lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-x-panel-sm"
        >
          <div className="min-w-0">{children}</div>
          <div
            data-slot="dashboard-sidebar"
            className="min-w-0 lg:self-stretch lg:border-s lg:border-solid lg:border-border lg:ps-panel-sm"
          >
            {sidebar}
          </div>
        </div>
      ) : (
        <div className="grid min-w-0 gap-4">{children}</div>
      )}
      {footer}
    </div>
  );
}
export { DashboardLayout };
export type { DashboardLayoutProps, DashboardStat };
