import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Collapsible2,
  CollapsibleContent2
} from "./chunk-1fssn8bp.js";

// src/components/assistant-ui/native/ToolDisclosure.tsx
import { useScrollLock } from "@assistant-ui/react";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { useRef, useState } from "react";
import { jsx } from "react/jsx-runtime";
function ToolDisclosureRoot({
  frameClassName,
  open,
  defaultOpen = false,
  onOpenChange,
  ref,
  ...props
}) {
  const root = useRef(null);
  const mergedRef = useMergedRefs(root, ref);
  const lockScroll = useScrollLock(root, 200);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  return /* @__PURE__ */ jsx(Collapsible2, {
    ...props,
    ref: mergedRef,
    open: open ?? uncontrolledOpen,
    onOpenChange: (next) => {
      lockScroll();
      if (open === undefined)
        setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    render: /* @__PURE__ */ jsx("div", {
      className: cn2(frameClassName, "[--animation-duration:200ms]")
    })
  });
}
function ToolDisclosureContent({ frameClassName, ...props }) {
  return /* @__PURE__ */ jsx(CollapsibleContent2, {
    ...props,
    render: /* @__PURE__ */ jsx("div", {
      className: cn2(frameClassName, "group/collapsible-content relative overflow-hidden text-sm outline-none ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:animate-none", "data-closed:animate-collapsible-up data-open:animate-collapsible-down data-closed:fill-mode-forwards data-closed:pointer-events-none", "[--tw-duration:var(--animation-duration)]")
    })
  });
}

export { ToolDisclosureRoot, ToolDisclosureContent };
