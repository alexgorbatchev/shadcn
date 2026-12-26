import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/DropdownMenu.tsx
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { jsx } from "react/jsx-runtime";
"use client";
function DropdownMenu2({
  analytics,
  ...props
}) {
  const trackedOnOpenChange = useAnalyticsCallback("DropdownMenu", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  return /* @__PURE__ */ jsx(MenuPrimitive.Root, {
    "data-slot": "dropdown-menu",
    ...props,
    onOpenChange: trackedOnOpenChange
  });
}
function DropdownMenuTrigger2({ ...props }) {
  return /* @__PURE__ */ jsx(MenuPrimitive.Trigger, {
    "data-slot": "dropdown-menu-trigger",
    ...props
  });
}

export { DropdownMenu2, DropdownMenuTrigger2 };
