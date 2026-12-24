import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  AnalyticsLink
} from "./chunk-fx9a02f4.js";
import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  HoverCard2,
  HoverCardTrigger2,
  HoverCardContent2
} from "./chunk-0ct60pgf.js";
import {
  safeHref,
  hostOf
} from "./chunk-xhtsnwnb.js";
import {
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/Citation.tsx
import { ExternalLinkIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var dateFormatter = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" });
function formatPublishedAt(publishedAt) {
  if (publishedAt === undefined)
    return;
  const date = new Date(publishedAt);
  return Number.isNaN(date.getTime()) ? undefined : dateFormatter.format(date);
}
function Citation2({ index, source, open, onOpenChange, className, ...props }) {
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
        render: /* @__PURE__ */ jsx(AnalyticsButton, {
          component: "Citation",
          ...props,
          "data-testid": "Citation",
          type: "button",
          "aria-label": `Source ${index + 1}: ${source.title}`,
          className: cn2("relative touch-target inline-flex h-tag min-w-(--ag-tag-h) cursor-pointer items-center justify-center rounded-sm border border-input bg-secondary px-tag-x align-middle text-xs font-medium text-secondary-foreground tabular-nums transition-colors hover:bg-accent hover:text-accent-foreground motion-reduce:transition-none", className)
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
                className: "ms-auto text-sm text-muted-foreground",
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
            className: "relative touch-target mt-2 inline-flex items-center gap-1 rounded-xs text-sm text-primary underline underline-offset-4",
            children: [
              /* @__PURE__ */ jsx(ExternalLinkIcon, {
                "aria-hidden": "true",
                className: "size-4 shrink-0"
              }),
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
