import type { JSX } from "react";
interface IShareMeterProps {
    label: string;
    percentage: number;
    valueText?: string;
    tone?: keyof typeof TONE_CLASSES;
    size?: "default" | "compact";
}
declare const TONE_CLASSES: {
    readonly primary: "bg-primary";
    readonly success: "bg-success";
    readonly warning: "bg-warning";
    readonly destructive: "bg-destructive";
    readonly muted: "bg-muted-foreground";
};
export declare function ShareMeter({ label, percentage, valueText, tone, size, }: IShareMeterProps): JSX.Element;
export {};
