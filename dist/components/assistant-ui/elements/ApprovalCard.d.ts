import { type ComponentProps, type JSX, type ReactNode } from "react";
import type { ILabelValue } from "../../../options/types.js";
export type ApprovalState = "request" | "running" | "done" | "denied";
export interface IApprovalCardProps extends Omit<ComponentProps<"div">, "children" | "title" | "className" | "style"> {
    state: ApprovalState;
    title: string;
    subtitle: string;
    command?: string;
    description?: string;
    details?: readonly ILabelValue[];
    variant?: "default" | "destructive";
    icon?: ReactNode;
    onAllowOnce?: () => void;
    onAlwaysAllow?: () => void;
    onDeny?: () => void;
    allowOnceLabel?: string;
    alwaysAllowLabel?: string;
    denyLabel?: string;
    statusLabel?: string;
}
export declare function ApprovalCard({ state, title, subtitle, command, description, details, variant, icon, onAllowOnce, onAlwaysAllow, onDeny, allowOnceLabel, alwaysAllowLabel, denyLabel, statusLabel, ...props }: IApprovalCardProps): JSX.Element;
