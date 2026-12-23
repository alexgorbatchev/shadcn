import type { JSX } from "react";
type OnboardingProps = Omit<ComponentProps<"div">, "children" | "steps" | "index" | "onNext" | "onSkip"> & {
    steps: readonly IOnboardingStep[];
    index: number;
    onNext?: () => void;
    onSkip?: () => void;
};
import type { ComponentProps } from "react";
export interface IOnboardingStep {
    title: string;
    body: string;
    example: string;
}
export declare function Onboarding({ steps, index, onNext, onSkip, className, ...props }: OnboardingProps): JSX.Element | null;
export {};
