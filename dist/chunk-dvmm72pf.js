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
  IconSlot2
} from "./chunk-fsemjvmp.js";
import {
  IconText2
} from "./chunk-823emc7r.js";
import {
  SourceGlyph2
} from "./chunk-cxd8fcvz.js";
import {
  TriggerChevron
} from "./chunk-n46fkh03.js";
import {
  Collapsible2,
  CollapsibleTrigger2,
  CollapsibleContent2
} from "./chunk-1fssn8bp.js";
import {
  formatPublishedAt
} from "./chunk-p0r9dkgt.js";
import {
  safeHref,
  hostOf
} from "./chunk-xhtsnwnb.js";
import {
  fieldInteractive,
  collapsePanel,
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/Sources.tsx
import { ExternalLinkIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var displayDomain = (source) => source.domain || hostOf(source.url);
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
          className: cn2(fieldInteractive, "group/trigger text-muted-foreground hover:text-foreground inline-flex w-fit items-center gap-1.5 rounded-sm px-3 py-1.5 text-sm outline-none focus-visible:ring-(length:--focus-line) focus-visible:ring-focus")
        }),
        children: [
          badgeDomains.length > 0 ? /* @__PURE__ */ jsx("span", {
            "aria-hidden": true,
            className: "flex -space-x-1",
            children: badgeDomains.map((domain, index) => /* @__PURE__ */ jsx("span", {
              "data-slot": "sources-badge",
              className: "rounded-sm bg-secondary ring-1 ring-secondary",
              children: /* @__PURE__ */ jsx(SourceGlyph2, {
                domain
              })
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
          className: cn2(collapsePanel, "@container outline-none")
        }),
        children: /* @__PURE__ */ jsx("div", {
          className: layout === "list" ? "flex flex-col pt-2.5" : "grid grid-cols-1 gap-2 pt-2.5 @sm:grid-cols-2",
          children: sources.map((source, index) => {
            const domain = displayDomain(source);
            const href = safeHref(source.url);
            const publishedAt = formatPublishedAt(source.publishedAt, locale);
            const hasMeta = Boolean(source.author) || publishedAt !== undefined;
            const cardClassName = cn2("flex flex-col rounded-md", layout === "list" ? "gap-1 px-2.5 py-1.5" : "gap-1.5 border border-frame-edge bg-card p-3 text-card-foreground");
            const glyph = /* @__PURE__ */ jsx(SourceGlyph2, {
              domain: domain ?? source.title
            });
            const linkMark = href ? /* @__PURE__ */ jsx(IconSlot2, {
              text: "base",
              className: cn2(layout !== "list" && "leading-snug"),
              children: /* @__PURE__ */ jsx(ExternalLinkIcon, {
                "aria-hidden": "true",
                className: "size-3.5 text-muted-foreground"
              })
            }) : null;
            const details = /* @__PURE__ */ jsxs(Fragment, {
              children: [
                source.snippet ? /* @__PURE__ */ jsx("span", {
                  className: "text-muted-foreground line-clamp-2 text-sm leading-relaxed",
                  children: source.snippet
                }) : null,
                hasMeta ? /* @__PURE__ */ jsxs("span", {
                  className: "text-muted-foreground text-sm wrap-anywhere",
                  children: [
                    source.author,
                    source.author && publishedAt ? " · " : null,
                    publishedAt ? /* @__PURE__ */ jsx("span", {
                      className: "whitespace-nowrap",
                      children: publishedAt
                    }) : null
                  ]
                }) : null
              ]
            });
            const content = layout === "list" ? /* @__PURE__ */ jsxs(Fragment, {
              children: [
                /* @__PURE__ */ jsxs("div", {
                  className: "flex min-w-0 items-start gap-2.5",
                  children: [
                    /* @__PURE__ */ jsx(IconSlot2, {
                      text: "base",
                      children: glyph
                    }),
                    /* @__PURE__ */ jsxs("span", {
                      className: "flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2.5",
                      children: [
                        /* @__PURE__ */ jsx("span", {
                          className: cn2("text-foreground min-w-0 grow truncate text-base", href && "underline underline-offset-2"),
                          children: source.title
                        }),
                        domain ? /* @__PURE__ */ jsx("span", {
                          className: cn2(mono, "text-muted-foreground min-w-0 truncate"),
                          children: domain
                        }) : null
                      ]
                    }),
                    linkMark
                  ]
                }),
                source.snippet || hasMeta ? /* @__PURE__ */ jsx("div", {
                  className: "flex min-w-0 flex-col gap-1 ps-6.5",
                  children: details
                }) : null
              ]
            }) : /* @__PURE__ */ jsxs(Fragment, {
              children: [
                domain ? /* @__PURE__ */ jsx(IconText2, {
                  inline: false,
                  line: "text",
                  gap: "sm",
                  truncate: true,
                  startEnhancer: glyph,
                  className: cn2(mono, "text-muted-foreground"),
                  children: domain
                }) : null,
                /* @__PURE__ */ jsxs("div", {
                  className: "flex min-w-0 flex-col gap-1",
                  children: [
                    /* @__PURE__ */ jsxs("div", {
                      className: "flex justify-between gap-2",
                      children: [
                        /* @__PURE__ */ jsx("span", {
                          className: cn2("text-foreground line-clamp-2 text-base leading-snug font-medium", href && "underline underline-offset-2"),
                          children: source.title
                        }),
                        linkMark
                      ]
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
                className: cn2(cardClassName, "outline-none transition-colors hover:bg-foreground/[0.03] focus-visible:ring-(length:--focus-line) focus-visible:ring-focus focus-visible:ring-inset motion-reduce:transition-none"),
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
