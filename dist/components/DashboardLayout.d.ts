import type { ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import { type StatCardProps } from "./StatCard.js";
type DashboardStat = Omit<StatCardProps, "density"> & {
    id: string;
};
type DashboardLayoutProps = IDensityProps & {
    filters?: ReactNode;
    stats?: readonly DashboardStat[];
    children: ReactNode;
    footer?: ReactNode;
} & ({
    title: string;
    description?: ReactNode;
    actions?: ReactNode;
    header?: never;
} | {
    header: ReactNode;
    title?: never;
    description?: never;
    actions?: never;
}) & ({
    variant?: "default";
    sidebar?: never;
} | {
    variant: "split";
    sidebar: ReactNode;
});
declare function DashboardLayout({ title, description, actions, header, filters, stats, children, footer, density, variant, sidebar, }: DashboardLayoutProps): ReactElement;
export { DashboardLayout };
export type { DashboardLayoutProps, DashboardStat };
