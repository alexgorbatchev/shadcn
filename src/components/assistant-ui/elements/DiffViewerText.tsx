import type { ComponentProps, JSX } from "react";
import type { DiffTokens, IParsedDiffLine } from "../utils/diffViewer/types.js";
import { cn } from "../../../utils/cn.js";

export interface IDiffViewerTextProps extends Omit<ComponentProps<"code">, "children"> {
  line: IParsedDiffLine | null;
  /** Syntax colours of the file's lines. */
  tokens?: DiffTokens | undefined;
}
export function DiffViewerText({ line, tokens, className, ...props }: IDiffViewerTextProps): JSX.Element {
  const lineTokens = line ? tokens?.get(line) : undefined;
  const content = lineTokens
    ? lineTokens.map((token) => (
        <span key={token.offset} style={{ color: token.color }}>
          {token.content}
        </span>
      ))
    : (line?.content ?? "");
  return (
    <code
      data-testid="DiffViewerText"
      className={cn("min-w-0 flex-1 pe-panel-sm wrap-anywhere whitespace-pre-wrap", className)}
      {...props}
    >
      {line?.type === "add" ? (
        <ins className="no-underline">{content}</ins>
      ) : line?.type === "del" ? (
        <del className="no-underline">{content}</del>
      ) : (
        content
      )}
    </code>
  );
}
