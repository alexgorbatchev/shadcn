import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/DataViewer.tsx
import { Fragment } from "react";
import { jsx, jsxs, Fragment as Fragment2 } from "react/jsx-runtime";
var ACRONYMS = new Map([
  ["api", "API"],
  ["http", "HTTP"],
  ["https", "HTTPS"],
  ["id", "ID"],
  ["ids", "IDs"],
  ["json", "JSON"],
  ["url", "URL"],
  ["urls", "URLs"],
  ["uuid", "UUID"]
]);
function formatDataLabel2(key) {
  const label = key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").split(/[\s_-]+/).filter(Boolean).map((word) => ACRONYMS.get(word.toLowerCase()) ?? word.toLowerCase()).join(" ");
  return label.charAt(0).toUpperCase() + label.slice(1);
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isNested(value) {
  return Array.isArray(value) || isRecord(value);
}
function Placeholder({ children }) {
  return /* @__PURE__ */ jsx("span", {
    className: "text-muted-foreground italic",
    children
  });
}
function DataValue({ value, formatLabel }) {
  if (Array.isArray(value)) {
    if (value.length === 0)
      return /* @__PURE__ */ jsx(Placeholder, {
        children: "None"
      });
    return value.some(isNested) ? /* @__PURE__ */ jsx("ol", {
      className: "flex list-decimal flex-col gap-2 ps-5 marker:text-muted-foreground",
      children: value.map((item, index) => /* @__PURE__ */ jsx("li", {
        className: "min-w-0",
        children: /* @__PURE__ */ jsx(DataValue, {
          value: item,
          formatLabel
        })
      }, index))
    }) : /* @__PURE__ */ jsx("ul", {
      className: "flex flex-wrap gap-x-[1ch] gap-y-1",
      children: value.map((item, index) => /* @__PURE__ */ jsxs("li", {
        className: "min-w-0 break-words",
        children: [
          /* @__PURE__ */ jsx(DataValue, {
            value: item,
            formatLabel
          }),
          index < value.length - 1 && ","
        ]
      }, index))
    });
  }
  if (isRecord(value)) {
    const entries = Object.entries(value);
    if (entries.length === 0)
      return /* @__PURE__ */ jsx(Placeholder, {
        children: "None"
      });
    return /* @__PURE__ */ jsx("dl", {
      className: "grid grid-cols-[minmax(0,max-content)_minmax(0,1fr)] gap-x-4 gap-y-1",
      children: entries.map(([key, item]) => /* @__PURE__ */ jsxs(Fragment, {
        children: [
          /* @__PURE__ */ jsx("dt", {
            className: "min-w-0 break-words text-muted-foreground",
            children: formatLabel(key)
          }),
          /* @__PURE__ */ jsx("dd", {
            className: cn2("min-w-0 break-words", isRecord(item) && Object.keys(item).length > 0 && "border-s border-border ps-3"),
            children: /* @__PURE__ */ jsx(DataValue, {
              value: item,
              formatLabel
            })
          })
        ]
      }, key))
    });
  }
  if (value === null || value === undefined)
    return /* @__PURE__ */ jsx(Placeholder, {
      children: "None"
    });
  if (typeof value === "boolean")
    return /* @__PURE__ */ jsx(Fragment2, {
      children: value ? "Yes" : "No"
    });
  if (value === "")
    return /* @__PURE__ */ jsx(Placeholder, {
      children: "Empty"
    });
  return /* @__PURE__ */ jsx(Fragment2, {
    children: String(value)
  });
}
function DataViewer2({
  value,
  label = "Data",
  formatLabel = formatDataLabel2,
  density,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx("section", {
    "aria-label": label,
    "data-density": density,
    "data-slot": "data-viewer",
    className: cn2("min-w-0 text-sm", className),
    ...props,
    children: /* @__PURE__ */ jsx(DataValue, {
      value,
      formatLabel
    })
  });
}

export { formatDataLabel2, DataViewer2 };
