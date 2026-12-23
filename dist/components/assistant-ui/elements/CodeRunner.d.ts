import type { JSX } from "react";
import type { ComponentProps } from "react";
export type RunState = "idle" | "running" | "ok" | "error";
export declare function CodeRunner({ language, code, state, output, durationMs, onRun, ...props }: ICodeRunnerProps): JSX.Element;
interface ICodeRunnerProps extends Omit<Omit<ComponentProps<"div">, "children" | "language" | "code" | "state" | "output" | "durationMs" | "onRun">, "className" | "style"> {
    language: string;
    code: string;
    state: RunState;
    output: readonly string[];
    durationMs?: number;
    onRun?: () => void;
}
export {};
