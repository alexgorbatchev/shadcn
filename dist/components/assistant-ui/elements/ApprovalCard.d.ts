import { type ComponentProps, type JSX, type ReactNode } from "react";
import type { ILabelValue } from "../../../options/types.js";
export type ApprovalState = "request" | "running" | "done" | "denied";
export interface IApprovalCardProps extends Omit<ComponentProps<"div">, "children" | "title" | "className" | "style"> {
    state: ApprovalState;
    title: string;
    /** Context for an active permission request. After a decision, the receipt describes the outcome. */
    subtitle: string;
    command?: string;
    description?: string;
    details?: readonly ILabelValue[];
    variant?: "default" | "destructive";
    icon?: ReactNode;
    onAllowOnce?: () => void;
    onAllowForSession?: () => void;
    onAlwaysAllow?: () => void;
    onDeny?: () => void;
    allowOnceLabel?: string;
    allowForSessionLabel?: string;
    alwaysAllowLabel?: string;
    denyLabel?: string;
    statusLabel?: string;
}
export declare function ApprovalCard({ state, title, subtitle, command, description, details, variant, icon, onAllowOnce, onAllowForSession, onAlwaysAllow, onDeny, allowOnceLabel, allowForSessionLabel, alwaysAllowLabel, denyLabel, statusLabel, ...props }: IApprovalCardProps): JSX.Element;
