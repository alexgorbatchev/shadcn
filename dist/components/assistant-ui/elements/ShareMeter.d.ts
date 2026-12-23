import type { JSX } from "react";
interface IShareMeterProps {
    label: string;
    percentage: number;
    valueText?: string;
    tone?: "primary" | "success" | "warning" | "destructive" | "muted";
    size?: "default" | "compact";
}
export declare function ShareMeter({ label, percentage, valueText, tone, size, }: IShareMeterProps): JSX.Element;
export {};
