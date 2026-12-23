import type { ComponentProps, JSX } from "react";
export type ConnectionPhase = "online" | "dropped" | "reconnecting" | "resumed";
interface IConnectionStateProps extends Omit<ComponentProps<"div">, "children" | "className" | "style" | "role"> {
    phase: ConnectionPhase;
    attempt?: number;
    resumedTokens?: number;
    onRetry?: () => void;
}
export declare function ConnectionState({ phase, attempt, resumedTokens, onRetry, ...props }: IConnectionStateProps): JSX.Element | null;
export {};
