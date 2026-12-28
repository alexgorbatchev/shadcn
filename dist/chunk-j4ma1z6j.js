import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/resizable/Resizable.tsx
import { Group, Panel, Separator } from "react-resizable-panels";
import { jsx, jsxs } from "react/jsx-runtime";
function Resizable2({ analytics, className, style, ...props }) {
  const trackedOnLayoutChanged = useAnalyticsCallback("Resizable", analytics, { name: "ui.commit" }, props.onLayoutChanged);
  return /* @__PURE__ */ jsx(Group, {
    "data-slot": "resizable-panel-group",
    resizeTargetMinimumSize: { coarse: 24, fine: 10 },
    style: { overflow: "clip", ...style },
    className: cn2("isolate size-full", className),
    ...props,
    onLayoutChanged: trackedOnLayoutChanged
  });
}
function ResizablePanel2({ style, ...props }) {
  return /* @__PURE__ */ jsx(Panel, {
    "data-slot": "resizable-panel",
    "data-scroll": "none",
    style: { overflow: "clip", ...style },
    ...props
  });
}
function ResizableHandle2({
  withHandle,
  thickness = "default",
  className,
  children,
  ...props
}) {
  const isStrong = thickness === "strong";
  return /* @__PURE__ */ jsxs(Separator, {
    "data-slot": "resizable-handle",
    "data-thickness": thickness,
    className: cn2("group/handle relative z-10 flex items-center justify-center bg-transparent outline-none", "w-6 [clip-path:inset(0_8px)] aria-[orientation=horizontal]:h-6 aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:[clip-path:inset(8px_0)]", isStrong ? "-mx-[11px] aria-[orientation=horizontal]:mx-0 aria-[orientation=horizontal]:-my-[11px]" : "-mx-[11.5px] aria-[orientation=horizontal]:mx-0 aria-[orientation=horizontal]:-my-[11.5px]", "before:pointer-events-none before:absolute before:bg-border before:content-[''] data-[separator=hover]:before:bg-muted-foreground data-[separator=active]:before:bg-primary forced-colors:before:bg-[ButtonText]", isStrong ? "before:inset-y-0 before:left-1/2 before:w-0.5 before:-translate-x-1/2 aria-[orientation=horizontal]:before:inset-x-0 aria-[orientation=horizontal]:before:inset-y-auto aria-[orientation=horizontal]:before:top-1/2 aria-[orientation=horizontal]:before:left-0 aria-[orientation=horizontal]:before:h-0.5 aria-[orientation=horizontal]:before:w-full aria-[orientation=horizontal]:before:translate-x-0 aria-[orientation=horizontal]:before:-translate-y-1/2" : "before:inset-y-0 before:left-1/2 before:w-px before:-translate-x-1/2 aria-[orientation=horizontal]:before:inset-x-0 aria-[orientation=horizontal]:before:inset-y-auto aria-[orientation=horizontal]:before:top-1/2 aria-[orientation=horizontal]:before:left-0 aria-[orientation=horizontal]:before:h-px aria-[orientation=horizontal]:before:w-full aria-[orientation=horizontal]:before:translate-x-0 aria-[orientation=horizontal]:before:-translate-y-1/2", "focus-visible:before:bg-focus aria-[orientation=vertical]:focus-visible:before:w-1 aria-[orientation=horizontal]:focus-visible:before:h-1 forced-colors:focus-visible:before:bg-[Highlight]", "[&[aria-orientation=horizontal]>div]:rotate-90", className),
    ...props,
    children: [
      withHandle && /* @__PURE__ */ jsx("div", {
        "aria-hidden": "true",
        "data-slot": "resizable-handle-grip",
        className: "relative z-10 h-8 w-1.5 shrink-0 rounded-full border border-border bg-background transition-colors group-data-[separator=hover]/handle:border-muted-foreground group-data-[separator=hover]/handle:bg-[color-mix(in_oklab,var(--muted-foreground)_15%,var(--background))] group-data-[separator=active]/handle:border-primary group-data-[separator=active]/handle:bg-[color-mix(in_oklab,var(--primary)_20%,var(--background))] group-focus-visible/handle:border-background group-focus-visible/handle:bg-focus group-focus-visible/handle:ring-1 group-focus-visible/handle:ring-foreground forced-colors:group-focus-visible/handle:border-[Highlight] forced-colors:group-focus-visible/handle:bg-[Highlight]"
      }),
      children
    ]
  });
}

export { Resizable2, ResizablePanel2, ResizableHandle2 };
