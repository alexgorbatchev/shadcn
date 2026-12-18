import type { ReactNode } from "react";

interface IWrapControlTextOptions {
  /**
   * Set when the enclosing component renders its own sibling icon or indicator alongside `children`, so even a bare
   * string or number child is wrapped for `control-text-trim`.
   */
  hasSiblingElement?: boolean;
  /** Keep wrapped text runs on one line with an ellipsis without collapsing sibling icons into a block span. */
  truncate?: boolean;
}

// Flex containers cannot apply `text-box-trim` to anonymous text nodes. When a control mixes elements (such as a
// leading or trailing icon) with bare string/number children, wrap each contiguous text run in a span so
// `control-text-trim` optically centers the label alongside the icon without altering text-only controls.
export function wrapControlText(children: ReactNode, options?: IWrapControlTextOptions): ReactNode {
  const hasSiblingElement = options?.hasSiblingElement ?? false;
  const truncate = options?.truncate ?? false;
  const labelClassName = truncate ? "min-w-0 truncate" : undefined;

  if (!Array.isArray(children)) {
    if (typeof children === "string" || typeof children === "number") {
      if (hasSiblingElement || truncate) {
        const trimmed = String(children).trim();
        if (trimmed !== "") {
          return (
            <span data-slot="control-label" className={labelClassName}>
              {trimmed}
            </span>
          );
        }
      }
      return children;
    }
    return truncate ? <span className="min-w-0 truncate">{children}</span> : children;
  }

  let hasText = false;
  let hasElement = hasSiblingElement;
  for (const child of children) {
    if (typeof child === "string" || typeof child === "number") {
      if (String(child).trim() !== "") {
        hasText = true;
      }
    } else if (child !== null && child !== undefined && typeof child !== "boolean") {
      hasElement = true;
    }
  }
  if (!hasText) {
    return truncate ? <span className="min-w-0 truncate">{children}</span> : children;
  }
  if (!hasElement && !truncate) {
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
      <span key={`control-label-${result.length}`} data-slot="control-label" className={labelClassName}>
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
