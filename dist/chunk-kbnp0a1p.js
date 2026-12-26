import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/DescriptionList.tsx
import { createContext, useContext } from "react";
import { jsx } from "react/jsx-runtime";
var DescriptionListOrientationContext = createContext("vertical");
var LIST_LAYOUTS = {
  vertical: "flex flex-col gap-panel",
  horizontal: "flex flex-col gap-2",
  aligned: "grid grid-cols-1 gap-x-4 gap-y-2 @xs:grid-cols-[fit-content(40%)_minmax(0,1fr)]"
};
var ITEM_LAYOUTS = {
  vertical: "flex flex-col gap-1",
  horizontal: "flex flex-wrap items-center justify-between gap-x-4 gap-y-1",
  aligned: "col-span-full grid grid-cols-subgrid items-baseline gap-y-0.5"
};
function DescriptionList2({
  density,
  orientation = "vertical",
  className,
  ...props
}) {
  const list = /* @__PURE__ */ jsx("dl", {
    "data-density": density,
    "data-slot": "description-list",
    "data-orientation": orientation,
    className: cn2("w-full min-w-0 text-sm", LIST_LAYOUTS[orientation], className),
    ...props
  });
  return /* @__PURE__ */ jsx(DescriptionListOrientationContext.Provider, {
    value: orientation,
    children: orientation === "aligned" ? /* @__PURE__ */ jsx("div", {
      className: "@container w-full min-w-0",
      children: list
    }) : list
  });
}
function DescriptionListItem2({ density, className, ...props }) {
  const orientation = useContext(DescriptionListOrientationContext);
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "description-list-item",
    className: cn2("min-w-0", ITEM_LAYOUTS[orientation], className),
    ...props
  });
}
function DescriptionTerm2({ density, tone = "muted", className, ...props }) {
  return /* @__PURE__ */ jsx("dt", {
    "data-density": density,
    "data-slot": "description-term",
    className: cn2("min-w-0 font-medium break-words", tone === "muted" ? "text-muted-foreground" : "text-foreground", className),
    ...props
  });
}
function DescriptionDetails2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("dd", {
    "data-density": density,
    "data-slot": "description-details",
    className: cn2("min-w-0 break-words whitespace-pre-wrap text-foreground", className),
    ...props
  });
}

export { DescriptionList2, DescriptionListItem2, DescriptionTerm2, DescriptionDetails2 };
