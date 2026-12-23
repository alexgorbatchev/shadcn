import {
  AnalyticsLink
} from "./chunk-m4geb1s5.js";
import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Badge2
} from "./chunk-20a3wkm0.js";
import {
  safeHref,
  hostOf
} from "./chunk-xhtsnwnb.js";

// src/components/assistant-ui/native/Sources.tsx
import { forwardRef, memo, useCallback, useState } from "react";
import { FileTextIcon } from "lucide-react";
import { cva } from "class-variance-authority";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var sourceVariants2 = cva("inline-flex items-center justify-center gap-1 rounded-md text-sm font-medium transition-colors motion-reduce:transition-none [&_svg]:size-3 [&_svg]:shrink-0", {
  variants: {
    variant: {
      outline: "border-input text-muted-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground border bg-transparent",
      secondary: "bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/80",
      muted: "bg-muted text-muted-foreground [a&]:hover:bg-muted/80 [a&]:hover:text-foreground",
      ghost: "text-muted-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground bg-transparent",
      info: "bg-primary text-primary-foreground [a&]:hover:bg-primary/80",
      warning: "bg-warning text-warning-foreground [a&]:hover:bg-warning/80",
      success: "bg-success text-success-foreground [a&]:hover:bg-success/80",
      destructive: "bg-destructive text-destructive-foreground [a&]:hover:bg-destructive/80"
    },
    size: {
      sm: "px-1.5 py-0.5",
      default: "px-2 py-1",
      lg: "px-2.5 py-1.5 text-sm"
    }
  },
  defaultVariants: {
    variant: "secondary",
    size: "default"
  }
});
var defaultFaviconUrl = (domain) => `https://icons.duckduckgo.com/ip3/${domain}.ico`;
var SourceIcon2 = forwardRef(function SourceIcon({ url, className, faviconUrl = defaultFaviconUrl, ...props }, ref) {
  const domain = hostOf(url);
  const src = domain === undefined ? undefined : faviconUrl(domain);
  const [errorSrc, setErrorSrc] = useState(undefined);
  const hasError = src === undefined || errorSrc === src;
  const imageRef = useCallback((element) => {
    if (element?.complete && element.naturalWidth === 0)
      setErrorSrc(src);
  }, [src]);
  return /* @__PURE__ */ jsx("span", {
    ref,
    "data-slot": hasError ? "source-icon-fallback" : "source-icon",
    className: cn2("inline-flex size-3 shrink-0 items-center justify-center rounded-sm bg-muted text-xs", className),
    ...props,
    children: hasError ? domain?.charAt(0).toUpperCase() || "?" : /* @__PURE__ */ jsx("img", {
      src,
      alt: "",
      className: "size-full rounded-sm",
      onError: () => setErrorSrc(src),
      ref: imageRef
    })
  });
});
function SourceTitle2({ className, ...props }) {
  return /* @__PURE__ */ jsx("span", {
    "data-slot": "source-title",
    className: cn2("max-w-37.5 truncate", className),
    ...props
  });
}
function DocumentSourceIcon({ className, ...props }) {
  return /* @__PURE__ */ jsx("span", {
    "data-slot": "source-document-icon",
    className: cn2("text-muted-foreground flex size-3 shrink-0 items-center justify-center", className),
    ...props,
    children: /* @__PURE__ */ jsx(FileTextIcon, {
      "aria-hidden": "true",
      className: "size-3.5 shrink-0"
    })
  });
}
function Source2({
  className,
  variant,
  size,
  target = "_blank",
  rel = "noopener noreferrer",
  ...props
}) {
  return /* @__PURE__ */ jsx(AnalyticsLink, {
    component: "Source",
    "data-slot": "source",
    className: cn2(sourceVariants2({ variant, size }), "focus-visible:border-ring focus-visible:ring-ring/50 cursor-pointer outline-none focus-visible:ring-1", className),
    target,
    rel,
    ...props
  });
}
var Sources3 = Object.assign(memo(function Sources(part) {
  if (part.sourceType === "url" && part.url) {
    const href = safeHref(part.url);
    const domain = hostOf(part.url);
    const displayTitle = part.title || domain || part.url;
    const content = /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsx(SourceIcon2, {
          url: part.url
        }),
        /* @__PURE__ */ jsx(SourceTitle2, {
          children: displayTitle
        })
      ]
    });
    return href ? /* @__PURE__ */ jsx(Source2, {
      href,
      children: content
    }) : /* @__PURE__ */ jsx("span", {
      "data-slot": "source",
      className: cn2(sourceVariants2(), "cursor-default"),
      children: content
    });
  }
  if (part.sourceType === "document") {
    return /* @__PURE__ */ jsx(Badge2, {
      variant: "default",
      className: "focus-visible:border-ring focus-visible:ring-ring/50 outline-none focus-visible:ring-1",
      children: /* @__PURE__ */ jsxs("span", {
        "data-slot": "source",
        className: "inline-flex items-center gap-1.5",
        children: [
          /* @__PURE__ */ jsx(DocumentSourceIcon, {}),
          /* @__PURE__ */ jsx(SourceTitle2, {
            children: part.title
          })
        ]
      })
    });
  }
  return null;
}), { Root: Source2, Icon: SourceIcon2, Title: SourceTitle2 });

export { sourceVariants2, SourceIcon2, SourceTitle2, Source2, Sources3 };
