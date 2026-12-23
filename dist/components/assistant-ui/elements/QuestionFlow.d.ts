import { type ComponentProps, type JSX } from "react";
import type { IQuestionFlowStep } from "./types.js";
interface IQuestionFlowProps extends Omit<ComponentProps<"div">, "children" | "defaultValue" | "onSubmit" | "className" | "style"> {
    steps: readonly IQuestionFlowStep[];
    defaultValue?: Readonly<Record<string, readonly string[]>>;
    onComplete?: (answers: Record<string, string[]>) => void | Promise<void>;
    completeLabel?: string;
    choice?: Readonly<Record<string, readonly string[]>>;
}
export declare function QuestionFlow({ steps, defaultValue, onComplete, completeLabel, choice, ref, ...props }: IQuestionFlowProps): JSX.Element;
export {};
