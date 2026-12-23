import type { ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import { type StatCardProps } from "./StatCard.js";
type DashboardStat = Omit<StatCardProps, "density"> & {
    id: string;
};
type DashboardLayoutProps = IDensityProps & {
    title: string;
    description?: ReactNode;
    actions?: ReactNode;
    filters?: ReactNode;
    stats: readonly DashboardStat[];
    children: ReactNode;
    footer?: ReactNode;
};
declare function DashboardLayout({ title, description, actions, filters, stats, children, footer, density, }: DashboardLayoutProps): ReactElement;
export { DashboardLayout };
export type { DashboardLayoutProps, DashboardStat };
