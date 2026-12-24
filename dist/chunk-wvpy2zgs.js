import {
  cn2
} from "./chunk-hfz4zr92.js";

// src/components/Avatar.tsx
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { jsx } from "react/jsx-runtime";
function Avatar2({ density, className, size = "default", shape = "circle", ...props }) {
  return /* @__PURE__ */ jsx(AvatarPrimitive.Root, {
    "data-density": density,
    "data-slot": "avatar",
    "data-size": size,
    "data-shape": shape,
    className: (state) => cn2("group/avatar relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border  data-[size=lg]:size-10 data-[size=sm]:size-6 ", "data-[shape=square]:rounded-none data-[shape=square]:after:rounded-none", "data-[size=preview]:size-64", "data-[size=full]:aspect-square data-[size=full]:h-auto data-[size=full]:w-full", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function AvatarImage2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(AvatarPrimitive.Image, {
    "data-density": density,
    "data-slot": "avatar-image",
    className: (state) => cn2("aspect-square size-full rounded-full object-cover group-data-[shape=square]/avatar:rounded-none", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function AvatarFallback2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(AvatarPrimitive.Fallback, {
    "data-density": density,
    "data-slot": "avatar-fallback",
    className: (state) => cn2("flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs group-data-[shape=square]/avatar:rounded-none", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function AvatarBadge2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("span", {
    "data-density": density,
    "data-slot": "avatar-badge",
    className: cn2("absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground bg-blend-color ring-2 ring-background select-none", "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden", "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2", "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2", className),
    ...props
  });
}
function AvatarGroup2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "avatar-group",
    className: cn2("group/avatar-group isolate flex *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background", "[&>*+*]:-ms-[3px] has-data-[size=lg]:[&>*+*]:-ms-1.5 has-data-[size=sm]:[&>*+*]:-ms-0.5", "has-data-[size=sm]:*:data-[slot=avatar]:ring-1 has-data-[size=sm]:*:data-[slot=avatar-group-count]:ring-1", className),
    ...props
  });
}
function AvatarGroupCount2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "avatar-group-count",
    className: cn2("relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm text-muted-foreground ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3", className),
    ...props
  });
}

export { Avatar2, AvatarImage2, AvatarFallback2, AvatarBadge2, AvatarGroup2, AvatarGroupCount2 };
