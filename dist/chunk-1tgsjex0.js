import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-j96rq7kq.js";
import {
  RowIcon
} from "./chunk-e1zc67xj.js";
import {
  paper,
  field,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/AgentCard.tsx
import { Fragment, useId } from "react";
import { BotIcon, CheckIcon, PlugIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function AgentCard2({
  name,
  description,
  provider,
  version,
  model,
  endpoint,
  skills,
  connected,
  onConnect,
  ...props
}) {
  const titleId = useId();
  const descriptionId = useId();
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "AgentCard",
    role: "group",
    "aria-labelledby": titleId,
    "aria-describedby": descriptionId,
    "data-slot": "agent-card",
    "data-scroll": "none",
    className: cn2(paper, "flex w-full max-w-sm flex-col gap-2 rounded-md p-2"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-start gap-3",
        children: [
          /* @__PURE__ */ jsx(RowIcon, {
            text: "base",
            children: /* @__PURE__ */ jsx(BotIcon, {
              "aria-hidden": "true",
              className: "size-4"
            })
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "flex min-w-0 flex-1 flex-col",
            children: [
              /* @__PURE__ */ jsxs("span", {
                className: "flex items-baseline gap-2",
                children: [
                  /* @__PURE__ */ jsx("span", {
                    id: titleId,
                    className: "truncate text-base font-medium",
                    children: name
                  }),
                  /* @__PURE__ */ jsxs("span", {
                    className: cn2(mono, "text-muted-foreground shrink-0"),
                    children: [
                      "v",
                      version
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ jsx("span", {
                className: "text-muted-foreground truncate text-sm",
                children: provider
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx("p", {
        id: descriptionId,
        className: "text-muted-foreground text-sm leading-relaxed",
        children: description
      }),
      /* @__PURE__ */ jsx("div", {
        className: "grid grid-cols-[fit-content(50%)_minmax(0,1fr)] items-baseline gap-x-2 gap-y-1.5",
        children: skills.map((skill) => /* @__PURE__ */ jsxs(Fragment, {
          children: [
            /* @__PURE__ */ jsx("span", {
              className: cn2(field, mono, "w-fit max-w-full truncate rounded-sm px-1.5 py-0.5 text-foreground"),
              children: skill.name
            }),
            /* @__PURE__ */ jsx("span", {
              className: "min-w-0 truncate text-sm text-muted-foreground",
              children: skill.description
            })
          ]
        }, skill.name))
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "border-foreground/[0.07] flex items-center gap-2 border-t pt-3",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground min-w-0 flex-1 truncate"),
            children: endpoint
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground shrink-0"),
            children: model
          })
        ]
      }),
      /* @__PURE__ */ jsxs(Button2, {
        variant: connected ? "outline" : "default",
        onClick: onConnect,
        disabled: connected || !onConnect,
        children: [
          connected ? /* @__PURE__ */ jsx(CheckIcon, {
            "aria-hidden": "true",
            "data-icon": "inline-start",
            className: cn2("text-success")
          }) : /* @__PURE__ */ jsx(PlugIcon, {
            "aria-hidden": "true",
            "data-icon": "inline-start"
          }),
          connected ? "Connected" : "Connect"
        ]
      })
    ]
  });
}

export { AgentCard2 };
