import type { JSX } from "react";
interface IShareMeterProps {
    label: string;
    percentage: number;
    valueText?: string;
    tone?: keyof typeof TONE_CLASSES;
    size?: "default" | "compact";
}
declare const TONE_CLASSES: {
    readonly primary: "bg-track-primary";
    readonly success: "bg-track-success";
    readonly warning: "bg-track-warning";
    readonly destructive: "bg-track-destructive";
    readonly muted: "bg-track-muted";
};
export declare function ShareMeter({ label, percentage, valueText, tone, size, }: IShareMeterProps): JSX.Element;
export {};
