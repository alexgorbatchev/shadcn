import type { ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
type UsageMetric = {
    id: string;
    label: string;
    used: number;
    limit: number;
    unit?: string;
};
type BillingUsageProps = IDensityProps & {
    plan: string;
    price: string;
    period: string;
    metrics: readonly UsageMetric[];
    onManage: () => void;
    pending?: boolean;
};
declare function BillingUsage({ plan, price, period, metrics, onManage, pending, density }: BillingUsageProps): ReactElement;
export { BillingUsage };
export type { BillingUsageProps, UsageMetric };
