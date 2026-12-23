import {
  AnalyticsLink
} from "./chunk-m4geb1s5.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  HoverCard2,
  HoverCardTrigger2,
  HoverCardContent2
} from "./chunk-w7ay801d.js";
import {
  Button2
} from "./chunk-9dt4nref.js";
import {
  safeHref,
  hostOf
} from "./chunk-xhtsnwnb.js";
import {
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/Citation.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var dateFormatter = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" });
function formatPublishedAt(publishedAt) {
  if (publishedAt === undefined)
    return;
  const date = new Date(publishedAt);
  return Number.isNaN(date.getTime()) ? undefined : dateFormatter.format(date);
}
function Citation2({ index, source, open, onOpenChange, ...props }) {
  const domain = source.domain ?? hostOf(source.url);
  const href = safeHref(source.url);
  const publishedAt = formatPublishedAt(source.publishedAt);
  const hasMetadata = domain !== undefined || publishedAt !== undefined;
  return /* @__PURE__ */ jsxs(HoverCard2, {
    open,
    onOpenChange,
    children: [
      /* @__PURE__ */ jsx(HoverCardTrigger2, {
        delay: 0,
        render: /* @__PURE__ */ jsx(Button2, {
          ...props,
          "data-testid": "Citation",
          type: "button",
          variant: "secondary",
          size: "inline",
          "aria-label": `Source ${index + 1}: ${source.title}`
        }),
        children: index + 1
      }),
      /* @__PURE__ */ jsxs(HoverCardContent2, {
        side: "top",
        sideOffset: 8,
        "data-testid": "Citation--preview",
        children: [
          hasMetadata ? /* @__PURE__ */ jsxs("div", {
            className: "flex items-center gap-1.5",
            children: [
              domain ? /* @__PURE__ */ jsxs(Fragment, {
                children: [
                  /* @__PURE__ */ jsx("span", {
                    "aria-hidden": true,
                    className: "bg-secondary text-muted-foreground flex size-4 items-center justify-center rounded-sm text-xs font-medium",
                    children: domain[0]?.toUpperCase()
                  }),
                  /* @__PURE__ */ jsx("span", {
                    className: cn2(mono, "text-muted-foreground"),
                    children: domain
                  })
                ]
              }) : null,
              publishedAt ? /* @__PURE__ */ jsx("span", {
                className: cn2(mono, "text-muted-foreground"),
                children: publishedAt
              }) : null
            ]
          }) : null,
          /* @__PURE__ */ jsx("p", {
            className: cn2("text-sm leading-snug font-medium", hasMetadata && "mt-2"),
            children: source.title
          }),
          /* @__PURE__ */ jsx("p", {
            className: "text-muted-foreground mt-1 text-sm leading-relaxed",
            children: source.snippet
          }),
          href ? /* @__PURE__ */ jsxs(AnalyticsLink, {
            component: "Citation",
            href,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "text-muted-foreground hover:text-foreground mt-2 inline-flex text-sm underline-offset-2 transition-colors hover:underline motion-reduce:transition-none",
            children: [
              "Open source ",
              /* @__PURE__ */ jsx("span", {
                className: "sr-only",
                children: "(opens in a new tab)"
              })
            ]
          }) : null
        ]
      })
    ]
  });
}

export { Citation2 };
