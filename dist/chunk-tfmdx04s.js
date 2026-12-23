import {
  Badge2
} from "./chunk-z3sms9kn.js";
import {
  Button2
} from "./chunk-j96rq7kq.js";
import {
  Card2,
  CardHeader2,
  CardTitle2,
  CardDescription2,
  CardContent2
} from "./chunk-7r7g1s26.js";
import {
  Collapsible2,
  CollapsibleTrigger2,
  CollapsibleContent2
} from "./chunk-wqn3yppj.js";
import {
  TriggerChevron
} from "./chunk-nb59bv2y.js";

// src/components/assistant-ui/elements/McpServerPanel.tsx
import { KeyRoundIcon, Loader2Icon, PlugIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var LABEL = {
  connected: "connected",
  connecting: "connecting",
  "needs-auth": "needs auth",
  failed: "failed"
};
function ServerSummary({ server }) {
  const { status, tools } = server;
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsx(PlugIcon, {
        "aria-hidden": "true",
        className: "size-4 shrink-0"
      }),
      /* @__PURE__ */ jsx("span", {
        className: "min-w-0 flex-1 truncate",
        children: server.name
      }),
      /* @__PURE__ */ jsxs(Badge2, {
        variant: status === "failed" ? "destructive" : status === "connected" ? "success" : "outline",
        tone: status === "needs-auth" ? "warning" : "default",
        children: [
          status === "connecting" && /* @__PURE__ */ jsx(Loader2Icon, {
            "aria-hidden": "true",
            className: "animate-spin motion-reduce:animate-none"
          }),
          LABEL[status]
        ]
      }),
      /* @__PURE__ */ jsxs("span", {
        className: "min-w-[7ch] text-end font-normal text-muted-foreground tabular-nums",
        children: [
          tools.length,
          " ",
          tools.length === 1 ? "tool" : "tools"
        ]
      })
    ]
  });
}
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
        children: /* @__PURE__ */ jsx("div", {
          className: "flex flex-col gap-2",
          children: servers.map((server) => /* @__PURE__ */ jsxs(Collapsible2, {
            open: expandedId === server.id,
            onOpenChange: () => onToggle?.(server.id),
            children: [
              onToggle ? /* @__PURE__ */ jsxs(CollapsibleTrigger2, {
                render: /* @__PURE__ */ jsx(Button2, {
                  variant: "ghost",
                  fullWidth: true,
                  align: "start",
                  size: "content",
                  className: "group/trigger"
                }),
                children: [
                  /* @__PURE__ */ jsx(TriggerChevron, {}),
                  /* @__PURE__ */ jsx(ServerSummary, {
                    server
                  })
                ]
              }) : /* @__PURE__ */ jsx("div", {
                className: "flex min-h-control items-center gap-control-gap text-sm font-medium",
                children: /* @__PURE__ */ jsx(ServerSummary, {
                  server
                })
              }),
              /* @__PURE__ */ jsx(CollapsibleContent2, {
                children: /* @__PURE__ */ jsxs("div", {
                  className: "flex flex-col gap-control-gap py-control-y ps-[calc(1rem+var(--ag-control-gap))]",
                  children: [
                    /* @__PURE__ */ jsxs("div", {
                      className: "flex items-center gap-control-gap text-sm text-muted-foreground",
                      children: [
                        /* @__PURE__ */ jsx("span", {
                          className: "min-w-0 wrap-anywhere",
                          children: server.transport
                        }),
                        server.status === "needs-auth" && onAuthorize && /* @__PURE__ */ jsxs(Button2, {
                          variant: "warning",
                          size: "sm",
                          onClick: () => onAuthorize(server.id),
                          children: [
                            /* @__PURE__ */ jsx(KeyRoundIcon, {
                              "aria-hidden": "true",
                              "data-icon": "inline-start"
                            }),
                            "Authorize"
                          ]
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
      })
    ]
  });
}

export { McpServerPanel2 };
