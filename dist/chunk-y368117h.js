import {
  AnalyticsLink
} from "./chunk-fx9a02f4.js";
import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  TooltipIconButton2
} from "./chunk-7w4dpva4.js";
import {
  useCopyToClipboard
} from "./chunk-z2k223mk.js";

// src/components/assistant-ui/elements/MarkdownText.tsx
import {
  MarkdownTextPrimitive,
  memoizeMarkdownComponents,
  useIsMarkdownCodeBlock
} from "@assistant-ui/react-markdown";
import remarkGfm from "remark-gfm";
import { useMemo } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function MarkdownText2({ components, componentsByLanguage }) {
  const markdownComponents = useMemo(() => {
    if (!components)
      return defaultComponents;
    return {
      ...defaultComponents,
      ...memoizeMarkdownComponents(components)
    };
  }, [components]);
  return /* @__PURE__ */ jsx(MarkdownTextPrimitive, {
    remarkPlugins: [remarkGfm],
    containerComponent: MarkdownTextContainer2,
    components: markdownComponents,
    componentsByLanguage,
    defer: true
  });
}
function MarkdownTextContainer2(props) {
  return /* @__PURE__ */ jsx("div", {
    ...props,
    "data-testid": "MarkdownTextContainer",
    className: "aui-md text-sm"
  });
}
function MarkdownTextCodeHeader2({ language, code }) {
  const { isCopied, copyToClipboard } = useCopyToClipboard();
  const onCopy = () => {
    if (!code || isCopied)
      return;
    copyToClipboard(code);
  };
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "MarkdownTextCodeHeader",
    className: "aui-code-header-root border-border/50 bg-muted/50 mt-3 flex items-center justify-between rounded-t-md border border-b-0 px-2 py-1.5 text-sm",
    children: [
      /* @__PURE__ */ jsx("span", {
        className: "aui-code-header-language text-muted-foreground font-medium lowercase",
        children: language
      }),
      /* @__PURE__ */ jsxs(TooltipIconButton2, {
        tooltip: isCopied ? "Copied" : "Copy",
        onClick: onCopy,
        children: [
          !isCopied && /* @__PURE__ */ jsx(CopyIcon, {
            "aria-hidden": "true",
            className: cn2("size-4")
          }),
          isCopied && /* @__PURE__ */ jsx(CheckIcon, {
            "aria-hidden": "true",
            className: cn2("size-4")
          })
        ]
      })
    ]
  });
}
var defaultComponents = memoizeMarkdownComponents({
  h1: ({ className, ...props }) => /* @__PURE__ */ jsx("h1", {
    className: cn2("aui-md-h1 mt-5 mb-2 scroll-m-20 text-base font-semibold first:mt-0 last:mb-0", className),
    ...props
  }),
  h2: ({ className, ...props }) => /* @__PURE__ */ jsx("h2", {
    className: cn2("aui-md-h2 mt-5 mb-2 scroll-m-20 text-base font-semibold first:mt-0 last:mb-0", className),
    ...props
  }),
  h3: ({ className, ...props }) => /* @__PURE__ */ jsx("h3", {
    className: cn2("aui-md-h3 mt-4 mb-1.5 scroll-m-20 text-base font-semibold first:mt-0 last:mb-0", className),
    ...props
  }),
  h4: ({ className, ...props }) => /* @__PURE__ */ jsx("h4", {
    className: cn2("aui-md-h4 mt-3.5 mb-1 scroll-m-20 text-base font-medium first:mt-0 last:mb-0", className),
    ...props
  }),
  h5: ({ className, ...props }) => /* @__PURE__ */ jsx("h5", {
    className: cn2("aui-md-h5 mt-3 mb-1 text-sm font-semibold first:mt-0 last:mb-0", className),
    ...props
  }),
  h6: ({ className, ...props }) => /* @__PURE__ */ jsx("h6", {
    className: cn2("aui-md-h6 mt-3 mb-1 text-sm font-medium first:mt-0 last:mb-0", className),
    ...props
  }),
  p: ({ className, ...props }) => /* @__PURE__ */ jsx("p", {
    className: cn2("aui-md-p my-3 leading-relaxed first:mt-0 last:mb-0", className),
    ...props
  }),
  a: ({ className, ...props }) => /* @__PURE__ */ jsx(AnalyticsLink, {
    component: "MarkdownTextLink",
    className: cn2("aui-md-a text-primary hover:text-primary/80 underline underline-offset-2", className),
    ...props
  }),
  blockquote: ({ className, ...props }) => /* @__PURE__ */ jsx("blockquote", {
    className: cn2("aui-md-blockquote border-muted-foreground/30 text-muted-foreground my-3 border-s-2 ps-4", className),
    ...props
  }),
  ul: ({ className, ...props }) => /* @__PURE__ */ jsx("ul", {
    className: cn2("aui-md-ul marker:text-muted-foreground my-3 ms-5 list-disc", className),
    ...props
  }),
  ol: ({ className, ...props }) => /* @__PURE__ */ jsx("ol", {
    className: cn2("aui-md-ol marker:text-muted-foreground my-3 ms-5 list-decimal", className),
    ...props
  }),
  hr: ({ className, ...props }) => /* @__PURE__ */ jsx("hr", {
    className: cn2("aui-md-hr border-muted-foreground/20 my-3", className),
    ...props
  }),
  table: ({ className, ...props }) => /* @__PURE__ */ jsx("div", {
    className: "aui-md-table-wrapper my-3 overflow-x-auto",
    children: /* @__PURE__ */ jsx("table", {
      className: cn2("aui-md-table w-full border-separate border-spacing-0", className),
      ...props
    })
  }),
  th: ({ className, ...props }) => /* @__PURE__ */ jsx("th", {
    className: cn2("aui-md-th bg-muted px-3 py-1.5 text-start font-medium first:rounded-ss-lg last:rounded-se-lg", className),
    ...props
  }),
  td: ({ className, ...props }) => /* @__PURE__ */ jsx("td", {
    className: cn2("aui-md-td border-muted-foreground/20 border-s border-b px-3 py-1.5 text-start last:border-e", className),
    ...props
  }),
  tr: ({ className, ...props }) => /* @__PURE__ */ jsx("tr", {
    className: cn2("aui-md-tr m-0 border-b p-0 first:border-t", className),
    ...props
  }),
  li: ({ className, ...props }) => /* @__PURE__ */ jsx("li", {
    className: cn2("aui-md-li leading-relaxed", className),
    ...props
  }),
  strong: ({ className, ...props }) => /* @__PURE__ */ jsx("strong", {
    className: cn2("aui-md-strong font-semibold", className),
    ...props
  }),
  sup: ({ className, ...props }) => /* @__PURE__ */ jsx("sup", {
    className: cn2("aui-md-sup text-sm", className),
    ...props
  }),
  pre: ({ className, ...props }) => /* @__PURE__ */ jsx("pre", {
    className: cn2("aui-md-pre border-border/50 bg-muted/30 overflow-x-auto rounded-t-none rounded-b-md border border-t-0 p-2 text-base leading-relaxed", className),
    ...props
  }),
  code: function Code({ className, ...props }) {
    const isCodeBlock = useIsMarkdownCodeBlock();
    return /* @__PURE__ */ jsx("code", {
      className: cn2(!isCodeBlock && "aui-md-inline-code bg-muted rounded-md px-1.5 py-0.5 font-mono text-sm", className),
      ...props
    });
  },
  CodeHeader: MarkdownTextCodeHeader2
});

export { MarkdownText2, MarkdownTextContainer2, MarkdownTextCodeHeader2 };
