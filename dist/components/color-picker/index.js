import {
  useAnalytics2
} from "../../chunk-r4m2rwnx.js";
import {
  useAnalyticsEnabled
} from "../../chunk-sngtcwn2.js";
import {
  cn2
} from "../../chunk-0crpymmr.js";
import"../../chunk-gthhk560.js";
import {
  inputClasses
} from "../../chunk-psyx0tcy.js";

// src/components/color-picker/ColorPicker.tsx
import { useLayoutEffect, useRef, useState } from "react";
import { HexAlphaColorPicker, HexColorInput, HexColorPicker } from "react-colorful";
import { jsx, jsxs } from "react/jsx-runtime";
var pickerClasses = cn2("!h-48 !w-full gap-1 [&>*]:!rounded-sm [&>*]:outline [&>*]:outline-input", "[&_[class*=interactive]]:!inset-x-2.5 [&>:first-child>[class*=interactive]]:!top-2.5 [&_[class*=interactive]]:before:absolute [&_[class*=interactive]]:before:-inset-x-2.5 [&_[class*=interactive]]:before:inset-y-0 [&>:first-child>[class*=interactive]]:before:-top-2.5", "[&_[class*=interactive]>*]:!size-5 [&_[class*=interactive]>*]:!transform-[translate(-50%,-50%)] [&_[class*=interactive]>*]:!border-black [&_[class*=interactive]>*]:!shadow-none [&_[class*=interactive]>*>*]:inset-ring-2 [&_[class*=interactive]>*>*]:inset-ring-white [&_[class*=interactive]:focus-visible>*]:outline-(length:--focus-line) [&_[class*=interactive]:focus-visible>*]:outline-focus [&_[class*=interactive]:focus-visible>*]:outline-offset-2 [&_[class*=interactive]:focus-visible>*]:!shadow-[0_0_0_2px_var(--background)]", "[&>:nth-child(2)]:!bg-[red] [&>:nth-child(2)]:!bg-[linear-gradient(90deg,red,#ff0_17%,#0f0_33%,#0ff_50%,#00f_67%,#f0f_83%,red)] [&>:nth-child(2)]:!bg-no-repeat [&>:nth-child(2)]:!bg-origin-content [&>:nth-child(2)]:!px-2.5");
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
    className: cn2("grid w-56 gap-3", disabled && "pointer-events-none text-muted-foreground"),
    children: [
      /* @__PURE__ */ jsx("legend", {
        className: "mb-2 text-sm font-medium",
        children: label
      }),
      /* @__PURE__ */ jsx("div", {
        inert: disabled,
        className: cn2(disabled && "opacity-50"),
        children: /* @__PURE__ */ jsx(Picker, {
          color,
          onChange: change,
          "aria-label": label,
          className: pickerClasses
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
        className: inputClasses
      })
    ]
  });
}
export {
  ColorPicker
};
