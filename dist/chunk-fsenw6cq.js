import {
  Badge2
} from "./chunk-20a3wkm0.js";
import {
  Button2
} from "./chunk-x6tgqrw6.js";
import {
  Card2,
  CardHeader2,
  CardTitle2,
  CardDescription2,
  CardContent2
} from "./chunk-veybysb9.js";
import {
  Collapsible2,
  CollapsibleTrigger2,
  CollapsibleContent2
} from "./chunk-fw86vanx.js";

// src/components/assistant-ui/elements/McpServerPanel.tsx
import { ChevronRightIcon, PlugIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var LABEL = {
  connected: "connected",
  connecting: "connecting",
  "needs-auth": "needs auth",
  failed: "failed"
};
function McpServerPanel2({
  servers,
  expandedId,
  onToggle,
  onAuthorize,
  ...props
}) {
  const connected = servers.filter((server) => server.status === "connected").length;
  return /* @__PURE__ */ jsxs(Card2, {
    "data-testid": "McpServerPanel",
    className: "w-full max-w-sm",
    ...props,
    children: [
      /* @__PURE__ */ jsxs(CardHeader2, {
        children: [
          /* @__PURE__ */ jsx(CardTitle2, {
            children: "Servers"
          }),
          /* @__PURE__ */ jsxs(CardDescription2, {
            children: [
              connected,
              " of ",
              servers.length,
              " connected"
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx(CardContent2, {
        children: servers.map((server) => /* @__PURE__ */ jsxs(Collapsible2, {
          open: expandedId === server.id,
          onOpenChange: () => onToggle?.(server.id),
          children: [
            onToggle ? /* @__PURE__ */ jsxs(CollapsibleTrigger2, {
              render: /* @__PURE__ */ jsx(Button2, {
                variant: "ghost",
                fullWidth: true,
                align: "start",
                size: "content"
              }),
              children: [
                /* @__PURE__ */ jsx(ChevronRightIcon, {
                  "aria-hidden": "true",
                  className: expandedId === server.id ? "rotate-90" : undefined
                }),
                /* @__PURE__ */ jsx(PlugIcon, {
                  "aria-hidden": "true"
                }),
                /* @__PURE__ */ jsx("span", {
                  className: "flex-1 truncate",
                  children: server.name
                }),
                /* @__PURE__ */ jsxs("span", {
                  children: [
                    server.tools.length,
                    " tools"
                  ]
                }),
                /* @__PURE__ */ jsx("span", {
                  className: "sr-only",
                  children: LABEL[server.status]
                })
              ]
            }) : /* @__PURE__ */ jsxs("div", {
              className: "flex items-center gap-control-gap py-control-y",
              children: [
                /* @__PURE__ */ jsx(PlugIcon, {
                  "aria-hidden": "true",
                  className: "size-4"
                }),
                server.name,
                /* @__PURE__ */ jsxs("span", {
                  children: [
                    server.tools.length,
                    " tools · ",
                    LABEL[server.status]
                  ]
                })
              ]
            }),
            /* @__PURE__ */ jsx(CollapsibleContent2, {
              children: /* @__PURE__ */ jsxs("div", {
                className: "flex flex-col gap-control-gap py-control-y",
                children: [
                  /* @__PURE__ */ jsxs("div", {
                    className: "flex items-center gap-control-gap text-sm text-muted-foreground",
                    children: [
                      /* @__PURE__ */ jsxs("span", {
                        children: [
                          server.transport,
                          " · ",
                          LABEL[server.status]
                        ]
                      }),
                      server.status === "needs-auth" && onAuthorize && /* @__PURE__ */ jsx(Button2, {
                        variant: "warning",
                        size: "sm",
                        onClick: () => onAuthorize(server.id),
                        children: "Authorize"
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx("div", {
                    className: "flex flex-wrap gap-control-gap",
                    children: server.tools.map((tool) => /* @__PURE__ */ jsx(Badge2, {
                      variant: "secondary",
                      children: tool
                    }, tool))
                  })
                ]
              })
            })
          ]
        }, server.id))
      })
    ]
  });
}

export { McpServerPanel2 };
