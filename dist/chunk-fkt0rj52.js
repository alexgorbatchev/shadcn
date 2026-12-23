import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Button2
} from "./chunk-4je1rgy2.js";

// src/components/assistant-ui/elements/ConnectionState.tsx
import { CheckIcon, CloudOffIcon, Loader2Icon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ConnectionState2({
  phase,
  attempt,
  resumedTokens,
  onRetry,
  ...props
}) {
  if (phase === "online")
    return null;
  return /* @__PURE__ */ jsxs("div", {
    ...props,
    role: "status",
    "data-testid": "ConnectionState",
    "data-slot": "connection-state",
    className: "flex w-full max-w-sm items-center gap-2 rounded-md border border-frame-edge bg-card p-2 text-sm text-card-foreground shadow-frame",
    children: [
      phase === "dropped" ? /* @__PURE__ */ jsxs(Fragment, {
        children: [
          /* @__PURE__ */ jsx(CloudOffIcon, {
            "aria-hidden": "true",
            className: cn2("size-4")
          }),
          /* @__PURE__ */ jsx("span", {
            className: "min-w-0 flex-1",
            children: "Connection lost. The run kept going on the server."
          }),
          /* @__PURE__ */ jsx(Button2, {
            variant: "ghost",
            onClick: onRetry,
            disabled: !onRetry,
            children: "Reconnect"
          })
        ]
      }) : null,
      phase === "reconnecting" ? /* @__PURE__ */ jsxs(Fragment, {
        children: [
          /* @__PURE__ */ jsx(Loader2Icon, {
            "aria-hidden": "true",
            className: cn2("size-4", "animate-spin motion-reduce:animate-none")
          }),
          /* @__PURE__ */ jsx("span", {
            className: "min-w-0 flex-1",
            children: "Reconnecting"
          }),
          attempt !== undefined ? /* @__PURE__ */ jsxs("span", {
            className: "shrink-0 font-mono text-sm text-muted-foreground tabular-nums",
            children: [
              "attempt ",
              attempt
            ]
          }) : null
        ]
      }) : null,
      phase === "resumed" ? /* @__PURE__ */ jsxs(Fragment, {
        children: [
          /* @__PURE__ */ jsx(CheckIcon, {
            "aria-hidden": "true",
            className: cn2("size-4", "text-success")
          }),
          /* @__PURE__ */ jsx("span", {
            className: "min-w-0 flex-1",
            children: "Picked the stream back up."
          }),
          resumedTokens !== undefined ? /* @__PURE__ */ jsxs("span", {
            className: "shrink-0 font-mono text-sm text-muted-foreground tabular-nums",
            children: [
              "+",
              resumedTokens,
              " tokens"
            ]
          }) : null
        ]
      }) : null
    ]
  });
}

export { ConnectionState2 };
