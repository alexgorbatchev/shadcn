import type { ToolCallMessagePartProps } from "@assistant-ui/react";
import type { JSX } from "react";
import { type IAskQuestionArgs } from "../utils/askQuestion.js";
export declare function EveAskQuestion({ args, approval, result, isError, status, respondToApproval, }: ToolCallMessagePartProps<IAskQuestionArgs>): JSX.Element | null;
