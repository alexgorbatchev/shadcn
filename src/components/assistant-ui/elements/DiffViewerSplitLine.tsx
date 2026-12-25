import { DiffViewerText } from "./DiffViewerText.js";
import type { JSX } from "react";
import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn.js";
import type { DiffTokens, ISplitDiffLinePair } from "../utils/diffViewer/types.js";
import { diffLineVariants, diffLineTextVariants } from "../utils/diffViewer/constants.js";
interface IDiffViewerSplitLineProps extends ComponentProps<"div"> {
  pair: ISplitDiffLinePair;
  showLineNumbers?: boolean | undefined;
  /** Syntax colours of the file's lines. */
  tokens?: DiffTokens | undefined;
}
export function DiffViewerSplitLine({
  pair,
  showLineNumbers = true,
  tokens,
  className,
  ...props
}: IDiffViewerSplitLineProps): JSX.Element {
  const { left, right } = pair;
  return (
    <div
      data-testid="DiffViewerSplitLine"
      data-slot="diff-viewer-split-line"
      className={cn("flex", className)}
      {...props}
    >
      <div
        data-slot="diff-viewer-split-left"
        data-type={left?.type ?? "empty"}
        className={cn(
          "flex w-1/2",
          diffLineVariants({ type: left?.type ?? "empty" }),
          // The column divider keeps its own colour; the variant colours every edge of the line.
          "border-e border-e-border",
        )}
      >
        {showLineNumbers && (
          <span
            data-slot="diff-viewer-line-number"
            className={cn(
              "w-10 shrink-0 px-2 text-end tabular-nums select-none",
              diffLineTextVariants({ type: left?.type ?? "empty" }),
            )}
          >
            {left?.oldLineNumber ?? ""}
          </span>
        )}
        <span
          className={cn("w-6 shrink-0 text-center select-none", diffLineTextVariants({ type: left?.type ?? "empty" }))}
        >
          {left ? (left.type === "del" ? "-" : left.type === "marker" ? "" : " ") : ""}
        </span>
        <DiffViewerText line={left} tokens={tokens} />
      </div>
      <div
        data-slot="diff-viewer-split-right"
        data-type={right?.type ?? "empty"}
        className={cn("flex w-1/2", diffLineVariants({ type: right?.type ?? "empty" }))}
      >
        {showLineNumbers && (
          <span
            data-slot="diff-viewer-line-number"
            className={cn(
              "w-10 shrink-0 px-2 text-end tabular-nums select-none",
              diffLineTextVariants({ type: right?.type ?? "empty" }),
            )}
          >
            {right?.newLineNumber ?? ""}
          </span>
        )}
        <span
          className={cn("w-6 shrink-0 text-center select-none", diffLineTextVariants({ type: right?.type ?? "empty" }))}
        >
          {right ? (right.type === "add" ? "+" : right.type === "marker" ? "" : " ") : ""}
        </span>
        <DiffViewerText line={right} tokens={tokens} />
      </div>
    </div>
  );
}
