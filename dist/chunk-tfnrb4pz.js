import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Card2,
  CardHeader2,
  CardTitle2,
  CardDescription2,
  CardContent2
} from "./chunk-7r7g1s26.js";
import {
  codeScroll,
  codeSurface
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/CodeDiff.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var GUTTER = {
  context: "",
  added: "+",
  removed: "−"
};
function CodeDiff2({ filename, additions, deletions, lines, cycle, ...props }) {
  return /* @__PURE__ */ jsxs(Card2, {
    "data-testid": "CodeDiff",
    className: "w-full max-w-md",
    ...props,
    children: [
      /* @__PURE__ */ jsxs(CardHeader2, {
        children: [
          /* @__PURE__ */ jsx(CardTitle2, {
            children: filename
          }),
          /* @__PURE__ */ jsxs(CardDescription2, {
            children: [
              /* @__PURE__ */ jsxs("span", {
                className: "text-success",
                children: [
                  "+",
                  additions
                ]
              }),
              " ",
              /* @__PURE__ */ jsxs("span", {
                className: "text-destructive",
                children: [
                  "−",
                  deletions
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx(CardContent2, {
        children: /* @__PURE__ */ jsx("div", {
          className: codeScroll,
          children: /* @__PURE__ */ jsx("pre", {
            className: codeSurface,
            children: /* @__PURE__ */ jsx("code", {
              children: lines.map((line, i) => /* @__PURE__ */ jsxs("span", {
                className: cn2("fade-in animate-in fill-mode-both flex px-4 py-0.5 leading-relaxed whitespace-pre duration-300", line.kind === "context" && "text-muted-foreground", line.kind === "added" && "bg-success/5 text-success", line.kind === "removed" && "bg-destructive/10 text-destructive"),
                children: [
                  /* @__PURE__ */ jsx("span", {
                    className: "w-4 shrink-0 select-none",
                    children: GUTTER[line.kind]
                  }),
                  line.kind === "added" ? /* @__PURE__ */ jsx("ins", {
                    className: "no-underline",
                    children: line.text
                  }) : line.kind === "removed" ? /* @__PURE__ */ jsx("del", {
                    className: "no-underline",
                    children: line.text
                  }) : /* @__PURE__ */ jsx("span", {
                    children: line.text
                  })
                ]
              }, `${cycle}-${i}-${line.text}`))
            })
          })
        })
      })
    ]
  });
}

export { CodeDiff2 };
