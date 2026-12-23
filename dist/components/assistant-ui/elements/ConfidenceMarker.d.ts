import type { JSX } from "react";
import type { ComponentProps } from "react";
export type Confidence = "grounded" | "inferred" | "uncertain";
export interface IConfidenceClaim {
    id: string;
    text: string;
    confidence: Confidence;
    basis: string;
}
export declare function ConfidenceMarker({ claims, hoveredId, onHover, ...props }: IConfidenceMarkerProps): JSX.Element;
interface IConfidenceMarkerProps extends Omit<ComponentProps<"div">, "children" | "claims" | "hoveredId" | "onHover" | "className" | "style"> {
    claims: readonly IConfidenceClaim[];
    hoveredId: string;
    onHover?: (id: string) => void;
}
export {};
