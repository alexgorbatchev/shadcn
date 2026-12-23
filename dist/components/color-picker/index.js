import {
  useAnalytics2
} from "../../chunk-7ny0vyek.js";
import {
  useAnalyticsEnabled
} from "../../chunk-8ssktt4b.js";
import {
  cn2
} from "../../chunk-en44w1pn.js";

// src/components/color-picker/ColorPicker.tsx
import { useLayoutEffect, useRef, useState } from "react";
import { HexAlphaColorPicker, HexColorInput, HexColorPicker } from "react-colorful";
import { jsx, jsxs } from "react/jsx-runtime";
function ColorPicker(props) {
  const track = useAnalytics2("ColorPicker", props.analytics);
  const dirty = useRef(false);
  const enabled = useAnalyticsEnabled(props.analytics);
  useLayoutEffect(() => {
    dirty.current = false;
  }, [enabled]);
  const commit = () => {
    if (dirty.current) {
      dirty.current = false;
      track({ name: "ui.commit" });
    }
  };
  const { label, defaultValue = "#000000", onValueChange, alpha = false, disabled, name, density } = props;
  const [local, setLocal] = useState(defaultValue);
  const color = props.value ?? local;
  const change = (next) => {
    if (!Object.hasOwn(props, "value"))
      setLocal(next);
    onValueChange?.(next);
    dirty.current = enabled;
  };
  const Picker = alpha ? HexAlphaColorPicker : HexColorPicker;
  return /* @__PURE__ */ jsxs("fieldset", {
    onPointerUp: commit,
    onKeyUp: commit,
    onBlur: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget))
        commit();
    },
    "data-density": density,
    disabled,
    className: cn2("grid w-56 gap-3", disabled && "pointer-events-none opacity-50"),
    children: [
      /* @__PURE__ */ jsx("legend", {
        className: "mb-2 text-sm font-medium",
        children: label
      }),
      /* @__PURE__ */ jsx("div", {
        inert: disabled,
        children: /* @__PURE__ */ jsx(Picker, {
          color,
          onChange: change,
          "aria-label": label,
          className: "!h-48 !w-full [&_.react-colorful__saturation]:!rounded-t-sm [&_.react-colorful__last-control]:!rounded-b-sm"
        })
      }),
      /* @__PURE__ */ jsx(HexColorInput, {
        color,
        onChange: change,
        alpha,
        prefixed: true,
        "aria-label": `${label} hex`,
        name,
        disabled,
        className: "h-control w-full rounded-sm border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
      })
    ]
  });
}
export {
  ColorPicker
};
