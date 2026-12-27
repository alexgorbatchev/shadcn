import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/selectedRowClasses.ts
var selectedRowClasses = "[--row-lead:1px] rtl:[--row-lead:-1px] [&:is([aria-selected=true],[data-state=selected])]:bg-primary/10 [&:is([aria-selected=true],[data-state=selected])]:shadow-[inset_calc(3*var(--row-lead))_0_0_var(--primary)] [&:is([aria-selected=true],[data-state=selected])]:hover:bg-primary/10";

// src/components/Table.tsx
import { jsx } from "react/jsx-runtime";
function Table2({
  density,
  className,
  dir,
  layout = "auto",
  scrollContainer = "self",
  ...props
}) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "table-container",
    dir,
    className: cn2("@container/table relative min-w-0 w-full", scrollContainer === "parent" ? "overflow-visible" : layout === "fixed" ? "overflow-x-hidden" : "overflow-x-auto"),
    children: /* @__PURE__ */ jsx("table", {
      "data-slot": "table",
      dir,
      className: cn2("w-full caption-bottom text-sm", "[--table-lane:3px] has-[>*>[data-stripe-lane]]:[--table-lane:7px]", layout === "fixed" ? "table-fixed" : "[&>thead>tr>th:has(>[role=checkbox])]:w-px", className),
      ...props
    })
  });
}
function TableHeader2({ density, className, sticky = false, ...props }) {
  return /* @__PURE__ */ jsx("thead", {
    "data-density": density,
    "data-slot": "table-header",
    className: cn2("[&_tr]:border-b", sticky && "sticky top-0 z-10 bg-background shadow-[inset_0_-1px_0_var(--border)]", className),
    ...props
  });
}
function TableBody2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("tbody", {
    "data-density": density,
    "data-slot": "table-body",
    className: cn2("[&_tr:last-child]:border-0", className),
    ...props
  });
}
function TableFooter2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("tfoot", {
    "data-density": density,
    "data-slot": "table-footer",
    className: cn2("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className),
    ...props
  });
}
function TableRow2(rowProps) {
  const { density, className, stripe, style, ...props } = rowProps;
  return /* @__PURE__ */ jsx("tr", {
    "data-density": density,
    "data-slot": "table-row",
    "data-stripe": stripe ? "" : undefined,
    "data-stripe-lane": "stripe" in rowProps ? "" : undefined,
    style: stripe ? { ...style, ["--row-stripe"]: stripe } : style,
    className: cn2("border-b transition-colors outline-none hover:bg-muted/50 has-aria-expanded:bg-muted/50 focus-visible:outline-(length:--focus-line) focus-visible:-outline-offset-(--focus-line) focus-visible:outline-focus focus-visible:outline-solid", "forced-colors:focus-visible:-outline-offset-2!", "[&:focus-visible>:is(.sticky,[style*=sticky])]:after:pointer-events-none [&:focus-visible>:is(.sticky,[style*=sticky])]:after:absolute [&:focus-visible>:is(.sticky,[style*=sticky])]:after:inset-0 [&:focus-visible:not(:last-child)>:is(.sticky,[style*=sticky])]:after:-bottom-px [&:focus-visible>:is(.sticky,[style*=sticky])]:after:border-y-(length:--focus-line) [&:focus-visible>:is(.sticky,[style*=sticky])]:after:border-focus [&:focus-visible>:is(.sticky,[style*=sticky]):first-child]:after:border-s-(length:--focus-line) [&:focus-visible>:is(.sticky,[style*=sticky]):last-child]:after:border-e-(length:--focus-line) forced-colors:[&:focus-visible>:is(.sticky,[style*=sticky])]:after:border-y-2 forced-colors:[&:focus-visible>:is(.sticky,[style*=sticky])]:after:border-[Highlight]", selectedRowClasses, "*:[--row-lane:0px] [&>:first-child]:[--row-lane:calc(var(--table-lane,3px)+5px)]", "data-stripe:[&>td:first-child]:shadow-[inset_calc(4*var(--row-lead))_0_0_var(--row-stripe)] data-stripe:[&:is([aria-selected=true],[data-state=selected])>td:first-child]:shadow-[inset_calc(3*var(--row-lead))_0_0_var(--primary),inset_calc(7*var(--row-lead))_0_0_var(--row-stripe)]", className),
    ...props
  });
}
var alignmentClasses = {
  start: "text-start",
  center: "text-center",
  end: "text-end"
};
var visibilityClasses = {
  sm: "hidden sm:table-cell",
  lg: "hidden lg:table-cell",
  "container-sm": "hidden @min-[400px]/table:table-cell",
  "container-md": "hidden @min-[480px]/table:table-cell",
  "container-lg": "hidden @min-[640px]/table:table-cell"
};
var columnVisibilityClasses = {
  sm: "hidden sm:table-column",
  lg: "hidden lg:table-column",
  "container-sm": "hidden @min-[400px]/table:table-column",
  "container-md": "hidden @min-[480px]/table:table-column",
  "container-lg": "hidden @min-[640px]/table:table-column"
};
var verticalAlignmentClasses = {
  top: "align-top",
  middle: "align-middle",
  baseline: "align-baseline"
};
function TableHead2({
  density,
  className,
  truncate = false,
  wrap = false,
  textAlign = "start",
  verticalAlign = "middle",
  visibleFrom,
  ...props
}) {
  return /* @__PURE__ */ jsx("th", {
    "data-density": density,
    "data-slot": "table-head",
    className: cn2("h-control-lg ps-[max(var(--ag-cell-x),var(--row-lane,0px))] pe-(--ag-cell-x) leading-(--ag-cell-leading) font-semibold whitespace-nowrap text-foreground [&:has([role=checkbox])]:pe-0 [&_[data-slot=button]]:font-[weight:inherit]", alignmentClasses[textAlign], textAlign === "end" && "[&_[data-size=inline]>svg:last-child]:-me-1", verticalAlignmentClasses[verticalAlign], truncate && "truncate", wrap && "whitespace-normal", visibleFrom && visibilityClasses[visibleFrom], className),
    ...props
  });
}
function TableCell2({
  density,
  className,
  truncate = false,
  wrap = false,
  textAlign,
  verticalAlign = "middle",
  visibleFrom,
  ...props
}) {
  return /* @__PURE__ */ jsx("td", {
    "data-density": density,
    "data-slot": "table-cell",
    className: cn2("ps-[max(var(--ag-cell-x),var(--row-lane,0px))] pe-(--ag-cell-x) py-control-gap leading-(--ag-cell-leading) whitespace-nowrap [&:has([role=checkbox])]:pe-0", textAlign && alignmentClasses[textAlign], verticalAlignmentClasses[verticalAlign], truncate && "truncate", wrap && "whitespace-normal", visibleFrom && visibilityClasses[visibleFrom], className),
    ...props
  });
}
function TableColumnGroup2(props) {
  return /* @__PURE__ */ jsx("colgroup", {
    "data-slot": "table-column-group",
    ...props
  });
}
function TableColumn2({ className, style, visibleFrom, width, ...props }) {
  return /* @__PURE__ */ jsx("col", {
    "data-slot": "table-column",
    className: cn2(visibleFrom && columnVisibilityClasses[visibleFrom], className),
    style: width === undefined ? style : { ...style, width },
    ...props
  });
}
function TableCaption2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("caption", {
    "data-density": density,
    "data-slot": "table-caption",
    className: cn2("mt-4 text-sm text-muted-foreground", className),
    ...props
  });
}

export { selectedRowClasses, Table2, TableHeader2, TableBody2, TableFooter2, TableRow2, TableHead2, TableCell2, TableColumnGroup2, TableColumn2, TableCaption2 };
