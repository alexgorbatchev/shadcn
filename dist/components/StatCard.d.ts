import type { ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
type StatCardProps = IDensityProps & {
    label: string;
    value: ReactNode;
    change?: string;
    changeIntent?: "positive" | "negative" | "neutral";
    description?: ReactNode;
    children?: ReactNode;
    loading?: boolean;
};
declare function StatCard({ label, value, change, changeIntent, description, children, loading, density, }: StatCardProps): ReactElement;
export { StatCard };
export type { StatCardProps };
