import {
  InputGroup2,
  InputGroupAddon2,
  InputGroupButton2,
  InputGroupInput2
} from "./chunk-4n6s24ar.js";

// src/components/SearchField.tsx
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { SearchIcon, XIcon } from "lucide-react";
import { useRef } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
function SearchField2({
  label,
  value,
  onValueChange,
  clearLabel = "Clear search",
  className,
  density,
  disabled,
  readOnly,
  ref,
  ...props
}) {
  const input = useRef(null);
  const mergedRef = useMergedRefs(input, ref);
  return /* @__PURE__ */ jsxs(InputGroup2, {
    density,
    "data-slot": "search-field",
    className,
    children: [
      /* @__PURE__ */ jsx(InputGroupAddon2, {
        children: /* @__PURE__ */ jsx(SearchIcon, {
          "aria-hidden": "true"
        })
      }),
      /* @__PURE__ */ jsx(InputGroupInput2, {
        ...props,
        ref: mergedRef,
        type: "search",
        "aria-label": label,
        value,
        disabled,
        readOnly,
        className: "[&::-webkit-search-cancel-button]:hidden",
        onChange: (event) => onValueChange(event.target.value)
      }),
      value !== "" && !disabled && !readOnly && /* @__PURE__ */ jsx(InputGroupAddon2, {
        align: "inline-end",
        children: /* @__PURE__ */ jsx(InputGroupButton2, {
          size: "icon-xs",
          "aria-label": clearLabel,
          onClick: () => {
            onValueChange("");
            input.current?.focus();
          },
          children: /* @__PURE__ */ jsx(XIcon, {
            "aria-hidden": "true"
          })
        })
      })
    ]
  });
}

export { SearchField2 };
