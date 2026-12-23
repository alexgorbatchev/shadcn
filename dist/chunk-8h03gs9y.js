import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  AnalyticsLink
} from "./chunk-fx9a02f4.js";
import {
  SourceGlyph2
} from "./chunk-cxd8fcvz.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  TriggerChevron
} from "./chunk-nb59bv2y.js";
import {
  Collapsible2,
  CollapsibleTrigger2,
  CollapsibleContent2
} from "./chunk-wqn3yppj.js";
import {
  safeHref,
  hostOf
} from "./chunk-xhtsnwnb.js";
import {
  paper,
  fieldInteractive,
  collapsePanel,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/Sources.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var displayDomain = (source) => source.domain || hostOf(source.url);
var formatPublishedAt = (publishedAt, locale) => {
  if (!publishedAt)
    return;
  const date = new Date(publishedAt);
  if (Number.isNaN(date.valueOf()))
    return;
  const options = {
    month: "short",
    year: "numeric"
  };
  try {
    return new Intl.DateTimeFormat(locale, options).format(date);
  } catch {
    return new Intl.DateTimeFormat("en-US", options).format(date);
  }
};
function Sources2({
  sources,
  open,
  onOpenChange,
  layout = "grid",
  hideTrigger = false,
  locale = "en-US"
}) {
  const badgeDomains = sources.map(displayDomain).filter((domain) => domain !== undefined).slice(0, 3);
  return /* @__PURE__ */ jsxs(Collapsible2, {
    "data-testid": "Sources",
    "data-slot": "sources",
    "data-layout": layout,
    open,
    onOpenChange: (next) => onOpenChange(next),
    render: /* @__PURE__ */ jsx("div", {
      className: cn2("w-full max-w-sm")
    }),
    children: [
      hideTrigger ? null : /* @__PURE__ */ jsxs(CollapsibleTrigger2, {
        render: /* @__PURE__ */ jsx(AnalyticsButton, {
          component: "Sources",
          type: "button",
          className: cn2(fieldInteractive, "group/trigger text-muted-foreground hover:text-foreground inline-flex w-fit items-center gap-1.5 rounded-sm px-3 py-1.5 text-sm outline-none focus-visible:ring-1 focus-visible:ring-ring")
        }),
        children: [
          badgeDomains.length > 0 ? /* @__PURE__ */ jsx("span", {
            "aria-hidden": true,
            className: "flex -space-x-1",
            children: badgeDomains.map((domain, index) => /* @__PURE__ */ jsx("span", {
              "data-slot": "sources-badge",
              className: "bg-foreground/[0.08] text-muted-foreground ring-background dark:ring-popover flex size-4 items-center justify-center rounded-full text-[8px] font-medium ring-1",
              children: domain.charAt(0).toUpperCase()
            }, `${domain}-${index}`))
          }) : null,
          /* @__PURE__ */ jsx("span", {
            children: "Sources"
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground tabular-nums"),
            children: sources.length
          }),
          /* @__PURE__ */ jsx(TriggerChevron, {
            closed: "down"
          })
        ]
      }),
      /* @__PURE__ */ jsx(CollapsibleContent2, {
        render: /* @__PURE__ */ jsx("div", {
          className: cn2(collapsePanel, "outline-none")
        }),
        children: /* @__PURE__ */ jsx("div", {
          className: layout === "list" ? "flex flex-col pt-2.5" : "grid grid-cols-2 gap-2 pt-2.5",
          children: sources.map((source, index) => {
            const domain = displayDomain(source);
            const href = safeHref(source.url);
            const meta = [source.author, formatPublishedAt(source.publishedAt, locale)].filter((value) => Boolean(value)).join(" · ");
            const cardClassName = layout === "list" ? "focus-visible:ring-foreground/20 hover:bg-foreground/[0.03] flex flex-col gap-1 rounded-md px-2.5 py-1.5 transition-colors duration-300 outline-none focus-visible:ring-1 focus-visible:ring-inset motion-reduce:transition-none" : cn2(paper, "focus-visible:ring-foreground/20 flex flex-col gap-1.5 rounded-md p-3 transition-transform duration-150 outline-none hover:-translate-y-px focus-visible:ring-1 focus-visible:ring-inset motion-reduce:transition-none");
            const glyph = domain ? /* @__PURE__ */ jsx(SourceGlyph2, {
              domain
            }) : null;
            const details = /* @__PURE__ */ jsxs(Fragment, {
              children: [
                source.snippet ? /* @__PURE__ */ jsx("span", {
                  className: "text-muted-foreground line-clamp-2 text-sm leading-relaxed",
                  children: source.snippet
                }) : null,
                meta ? /* @__PURE__ */ jsx("span", {
                  className: "text-muted-foreground truncate text-sm",
                  children: meta
                }) : null
              ]
            });
            const content = layout === "list" ? /* @__PURE__ */ jsxs(Fragment, {
              children: [
                /* @__PURE__ */ jsxs("div", {
                  className: "flex min-w-0 items-center gap-2.5",
                  children: [
                    glyph,
                    /* @__PURE__ */ jsx("span", {
                      className: "text-foreground min-w-0 flex-1 truncate text-base",
                      children: source.title
                    }),
                    domain ? /* @__PURE__ */ jsx("span", {
                      className: cn2(mono, "text-muted-foreground max-w-[40%] min-w-0 truncate"),
                      children: domain
                    }) : null
                  ]
                }),
                source.snippet || meta ? /* @__PURE__ */ jsx("div", {
                  className: cn2("flex min-w-0 flex-col gap-1", domain && "ps-6.5"),
                  children: details
                }) : null
              ]
            }) : /* @__PURE__ */ jsxs(Fragment, {
              children: [
                domain ? /* @__PURE__ */ jsxs("div", {
                  className: "flex items-center gap-1.5",
                  children: [
                    glyph,
                    /* @__PURE__ */ jsx("span", {
                      className: cn2(mono, "text-muted-foreground truncate"),
                      children: domain
                    })
                  ]
                }) : null,
                /* @__PURE__ */ jsxs("div", {
                  className: "flex min-w-0 flex-col gap-1",
                  children: [
                    /* @__PURE__ */ jsx("span", {
                      className: "text-foreground line-clamp-2 text-base leading-snug font-medium",
                      children: source.title
                    }),
                    details
                  ]
                })
              ]
            });
            if (href) {
              return /* @__PURE__ */ jsxs(AnalyticsLink, {
                component: "Sources",
                "data-slot": "source-card",
                href,
                target: "_blank",
                rel: "noopener noreferrer",
                className: cardClassName,
                children: [
                  content,
                  /* @__PURE__ */ jsx("span", {
                    className: "sr-only",
                    children: "(opens in a new tab)"
                  })
                ]
              }, `${source.url ?? source.domain ?? source.title}-${index}`);
            }
            return /* @__PURE__ */ jsx("div", {
              "data-slot": "source-card",
              className: cardClassName,
              children: content
            }, `${source.url ?? source.domain ?? source.title}-${index}`);
          })
        })
      })
    ]
  });
}

export { Sources2 };
