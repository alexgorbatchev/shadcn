import type { JSX } from "react";
import type { ComponentProps } from "react";
export type GenerationLoaderVariant = "dots" | "squares" | "rounded";
export interface IGenerationLoaderProps extends Omit<ComponentProps<"div">, "children"> {
    label: string;
    tick: number;
    variant?: GenerationLoaderVariant;
}
export declare function GenerationLoader({ label, tick, variant, className, ...props }: IGenerationLoaderProps): JSX.Element;
