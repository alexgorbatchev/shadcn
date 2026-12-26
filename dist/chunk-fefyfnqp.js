import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/ScrollArea.tsx
import { useState } from "react";
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";

// src/scroll-area/ScrollViewportContext.ts
import { createContext } from "react";
var ScrollViewportContext = createContext(null);

// src/components/ScrollArea.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ScrollArea2({
  density,
  className,
  children,
  scrollbars = /* @__PURE__ */ jsx(ScrollBar2, {}),
  grow = false,
  ...props
}) {
  const [viewport, setViewport] = useState(null);
  return /* @__PURE__ */ jsxs(ScrollAreaPrimitive.Root, {
    "data-density": density,
    "data-slot": "scroll-area",
    className: (state) => cn2("group/scroll-area relative flex min-h-0 flex-col", grow && "min-w-0 flex-1", typeof className === "function" ? className(state) : className),
    ...props,
    children: [
      /* @__PURE__ */ jsx(ScrollAreaPrimitive.Viewport, {
        ref: setViewport,
        "data-slot": "scroll-area-viewport",
        className: "relative size-full min-h-0 flex-1 rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-2 focus-visible:ring-ring group-data-has-overflow-x/scroll-area:group-has-[>[data-slot=scroll-area-scrollbar][data-orientation=horizontal]]/scroll-area:pb-2.5",
        children: /* @__PURE__ */ jsx(ScrollViewportContext, {
          value: viewport,
          children
        })
      }),
      scrollbars,
      /* @__PURE__ */ jsx(ScrollAreaPrimitive.Corner, {})
    ]
  });
}
function ScrollAreaContent2(props) {
  return /* @__PURE__ */ jsx(ScrollAreaPrimitive.Content, {
    "data-slot": "scroll-area-content",
    ...props
  });
}
function ScrollBar2({ density, className, orientation = "vertical", ...props }) {
  return /* @__PURE__ */ jsx(ScrollAreaPrimitive.Scrollbar, {
    "data-density": density,
    "data-slot": "scroll-area-scrollbar",
    "data-orientation": orientation,
    orientation,
    className: (state) => cn2("flex touch-none overflow-clip p-px transition-colors select-none data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:border-t data-[orientation=horizontal]:border-t-transparent data-[orientation=vertical]:w-2.5 data-[orientation=vertical]:border-s data-[orientation=vertical]:border-s-transparent", typeof className === "function" ? className(state) : className),
    ...props,
    children: /* @__PURE__ */ jsx(ScrollAreaPrimitive.Thumb, {
      "data-slot": "scroll-area-thumb",
      className: "relative flex-1 rounded-full bg-input"
    })
  });
}

export { ScrollViewportContext, ScrollArea2, ScrollAreaContent2, ScrollBar2 };
