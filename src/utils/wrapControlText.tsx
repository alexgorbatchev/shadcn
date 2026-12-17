import type { ReactNode } from "react";

// Flex containers cannot apply `text-box-trim` to anonymous text nodes. When a control mixes elements (such as a
// leading or trailing icon) with bare string/number children, wrap each contiguous text run in a span so
// `control-text-trim` optically centers the label alongside the icon without altering text-only controls.
export function wrapControlText(children: ReactNode): ReactNode {
  if (!Array.isArray(children)) {
    return children;
  }

  let hasText = false;
  let hasElement = false;
  for (const child of children) {
    if (typeof child === "string" || typeof child === "number") {
      if (String(child).trim() !== "") {
        hasText = true;
      }
    } else if (child !== null && child !== undefined && typeof child !== "boolean") {
      hasElement = true;
    }
  }
  if (!hasText || !hasElement) {
    return children;
  }

  const result: ReactNode[] = [];
  let textRun: Array<string | number> = [];
  const flush = (): void => {
    if (textRun.length === 0) {
      return;
    }
    const trimmed = textRun.join("").trim();
    textRun = [];
    if (trimmed === "") {
      return;
    }
    result.push(
      <span key={`control-label-${result.length}`} data-slot="control-label">
        {trimmed}
      </span>,
    );
  };

  for (const child of children) {
    if (typeof child === "string" || typeof child === "number") {
      textRun.push(child);
    } else {
      flush();
      result.push(child);
    }
  }
  flush();

  return result;
}
