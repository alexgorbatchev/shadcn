import type { ComponentProps, JSX, ReactNode } from "react";
type RecommendationCardProps = Omit<ComponentProps<"div">, "children"> & {
    state: RecommendationState;
    question: string;
    children: ReactNode;
    /** Confidence text beside the indicator; omit it to hide the indicator. */
    confidenceLabel?: string;
    acceptedLabel: string;
    /** Receipt shown in the `rejected` state. */
    rejectedLabel?: string;
    /** Each action renders only when its handler is supplied. */
    onAccept?: () => void;
    onAlternatives?: () => void;
    onReject?: () => void;
    acceptLabel?: string;
    alternativesLabel?: string;
    rejectLabel?: string;
    /** Span the container's width instead of the compact card width. */
    fullWidth?: boolean;
};
export type RecommendationState = "idle" | "accepted" | "rejected";
export declare function RecommendationCard({ state, question, children, confidenceLabel, acceptedLabel, rejectedLabel, onAccept, onAlternatives, onReject, acceptLabel, alternativesLabel, rejectLabel, fullWidth, className, ...props }: RecommendationCardProps): JSX.Element;
export {};
