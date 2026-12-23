// src/utils/wrapControlText.tsx
import { Fragment, isValidElement } from "react";
import { jsx } from "react/jsx-runtime";
function isTextFragment(child) {
  return isValidElement(child) && child.type === Fragment && (typeof child.props.children === "string" || typeof child.props.children === "number");
}
function unwrapTextFragments(content) {
  if (!Array.isArray(content)) {
    return isTextFragment(content) ? content.props.children : content;
  }
  return content.some(isTextFragment) ? content.map((child) => isTextFragment(child) ? child.props.children : child) : content;
}
function wrapControlText(content, options) {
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
        return /* @__PURE__ */ jsx("span", {
          "data-slot": "control-label",
          className: labelClassName,
          children: trimmed
        });
      }
      return children;
    }
    return truncate ? /* @__PURE__ */ jsx("span", {
      className: "min-w-0 truncate",
      children
    }) : children;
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
    return truncate ? /* @__PURE__ */ jsx("span", {
      className: "min-w-0 truncate",
      children
    }) : children;
  }
  if (onlyWithSiblingElement && !hasElement && !truncate) {
    return children;
  }
  const result = [];
  let textRun = [];
  const flush = () => {
    if (textRun.length === 0) {
      return;
    }
    const trimmed = textRun.join("").trim();
    textRun = [];
    if (trimmed === "") {
      return;
    }
    result.push(/* @__PURE__ */ jsx("span", {
      "data-slot": "control-label",
      className: labelClassName,
      children: trimmed
    }, `control-label-${result.length}`));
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

export { wrapControlText };
