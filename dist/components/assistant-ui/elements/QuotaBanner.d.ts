import type { JSX } from "react";
type QuotaBannerProps = Omit<ComponentProps<"div">, "children" | "used" | "limit" | "unit" | "resetsIn" | "upgradeLabel" | "onUpgrade"> & {
    used: number;
    limit: number;
    unit: string;
    resetsIn: string;
    upgradeLabel: string;
    onUpgrade?: () => void;
};
import type { ComponentProps } from "react";
export declare function QuotaBanner({ used, limit, unit, resetsIn, upgradeLabel, onUpgrade, className, ...props }: QuotaBannerProps): JSX.Element;
export {};
