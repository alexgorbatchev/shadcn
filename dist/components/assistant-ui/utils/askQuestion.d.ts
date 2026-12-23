import type { ToolApprovalQuestionOption } from "@assistant-ui/react";
export interface IAskQuestionArgs {
    question?: string;
    options?: readonly Pick<ToolApprovalQuestionOption, "label" | "description">[];
}
type AskQuestionOutcome = {
    answer: string;
} | {
    note: string;
} | {
    raw: unknown;
};
export declare const readOutcome: (result: unknown, isError: boolean | undefined) => AskQuestionOutcome | undefined;
export {};
