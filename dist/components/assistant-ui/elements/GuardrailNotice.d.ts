import type { JSX } from "react";
import type { ComponentProps } from "react";
export declare function GuardrailNotice({ title, explanation, policy, alternatives, onPick, ...props }: IGuardrailNoticeProps): JSX.Element;
interface IGuardrailNoticeProps extends Omit<Omit<ComponentProps<"div">, "children" | "title" | "explanation" | "policy" | "alternatives" | "onPick">, "className" | "style"> {
    title: string;
    explanation: string;
    policy: string;
    alternatives: readonly string[];
    onPick?: (alternative: string) => void;
}
export {};
