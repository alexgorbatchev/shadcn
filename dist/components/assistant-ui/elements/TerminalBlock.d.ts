import type { JSX } from "react";
type TerminalBlockProps = Omit<ComponentProps<"div">, "children" | "command" | "lines" | "visibleCount" | "done" | "variant" | "exitCode" | "stderr" | "cwd" | "durationMs" | "truncated" | "maxCollapsedLines"> & {
    command: string;
    lines: readonly string[];
    visibleCount: number;
    done: boolean;
    variant?: "paper" | "ink" | undefined;
    exitCode?: number | undefined;
    stderr?: readonly string[] | undefined;
    cwd?: string | undefined;
    durationMs?: number | undefined;
    truncated?: boolean | undefined;
    maxCollapsedLines?: number | undefined;
};
import { type ComponentProps } from "react";
export declare function TerminalBlock({ command, lines, visibleCount, done, variant, exitCode: exitCodeProp, stderr, cwd, durationMs, truncated, maxCollapsedLines, className, ...props }: TerminalBlockProps): JSX.Element;
export {};
