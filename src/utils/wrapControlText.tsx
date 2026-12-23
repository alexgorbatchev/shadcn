import { Fragment, isValidElement, type ReactElement, type ReactNode } from "react";

interface IWrapControlTextOptions {
  /**
   * Only wrap bare text runs when mixed with a sibling element (such as an icon). Use for unframed flow labels
   * (`Label`, `FieldTitle`, `ItemTitle`) whose standalone line-height should not collapse when no icon is present.
   */
  onlyWithSiblingElement?: boolean;
  /** Keep wrapped text runs on one line with an ellipsis without collapsing sibling icons into a block span. */
  truncate?: boolean;
}

function isTextFragment(child: ReactNode): child is ReactElement<{ children: string | number }> {
  return (
    isValidElement<{ children?: ReactNode }>(child) &&
    child.type === Fragment &&
    (typeof child.props.children === "string" || typeof child.props.children === "number")
  );
}

// Base UI returns each label of a multiple selection as a keyed fragment around its text.
function unwrapTextFragments(content: ReactNode): ReactNode {
  if (!Array.isArray(content)) {
    return isTextFragment(content) ? content.props.children : content;
  }
  return content.some(isTextFragment)
    ? content.map((child: ReactNode) => (isTextFragment(child) ? child.props.children : child))
    : content;
}

// Flex containers cannot apply `text-box-trim` to anonymous text nodes. Wrap every contiguous non-whitespace
// string/number run in a span so `control-text-trim` optically centers both icon+label and plain-text controls.
export function wrapControlText(content: ReactNode, options?: IWrapControlTextOptions): ReactNode {
  const children = unwrapTextFragments(content);
  const onlyWithSiblingElement = options?.onlyWithSiblingElement ?? false;
  const truncate = options?.truncate ?? false;
  const labelClassName = truncate ? "min-w-0 truncate" : undefined;

  if (!Array.isArray(children)) {
    if (typeof children === "string" || typeof children === "number") {
      if (onlyWithSiblingElement && !truncate) {
        return children;
      }
      const trimmed = String(children).trim();
      if (trimmed !== "") {
        return (
          <span data-slot="control-label" className={labelClassName}>
            {trimmed}
          </span>
        );
      }
      return children;
    }
    return truncate ? <span className="min-w-0 truncate">{children}</span> : children;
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
  if (!hasText) {
    return truncate ? <span className="min-w-0 truncate">{children}</span> : children;
  }
  if (onlyWithSiblingElement && !hasElement && !truncate) {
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
