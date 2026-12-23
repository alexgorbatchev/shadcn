import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Button2
} from "./chunk-3bh94gze.js";
import {
  Badge2
} from "./chunk-20a3wkm0.js";
import {
  floating,
  field
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/LauncherBubble.tsx
import { useId } from "react";
import { MessageCircleIcon, XIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function LauncherBubble2({
  open,
  unread,
  greeting,
  prompts,
  replyExpectation,
  onToggle,
  onPick,
  onStart,
  ...props
}) {
  const panelId = useId();
  const unreadId = useId();
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "LauncherBubble",
    "data-slot": "launcher-bubble",
    className: "flex w-full max-w-xs flex-col items-end gap-2",
    ...props,
    children: [
      open ? /* @__PURE__ */ jsxs("section", {
        id: panelId,
        "aria-label": "Assistant welcome",
        className: cn2(floating, "flex w-full flex-col gap-2 rounded-md p-2"),
        children: [
          /* @__PURE__ */ jsx("h2", {
            className: "text-base font-medium",
            children: greeting
          }),
          replyExpectation ? /* @__PURE__ */ jsx("p", {
            className: "text-sm text-muted-foreground",
            children: replyExpectation
          }) : null,
          /* @__PURE__ */ jsx("div", {
            className: "flex flex-col gap-1",
            children: prompts.map((prompt) => onPick ? /* @__PURE__ */ jsx(Button2, {
              variant: "ghost",
              align: "start",
              onClick: () => onPick(prompt),
              children: prompt
            }, prompt) : /* @__PURE__ */ jsx("span", {
              className: cn2(field, "rounded-sm p-1.5 text-sm"),
              children: prompt
            }, prompt))
          }),
          onStart ? /* @__PURE__ */ jsx(Button2, {
            variant: "default",
            onClick: onStart,
            children: "Start a conversation"
          }) : null
        ]
      }) : null,
      onToggle || !open ? /* @__PURE__ */ jsxs(Button2, {
        variant: "default",
        "aria-expanded": open,
        "aria-controls": open ? panelId : undefined,
        "aria-describedby": unread > 0 && !open ? unreadId : undefined,
        "aria-label": open ? "Close the assistant" : "Open the assistant",
        onClick: onToggle,
        disabled: !onToggle,
        children: [
          open ? /* @__PURE__ */ jsx(XIcon, {
            "aria-hidden": "true",
            "data-icon": "inline-start"
          }) : /* @__PURE__ */ jsx(MessageCircleIcon, {
            "aria-hidden": "true",
            "data-icon": "inline-start"
          }),
          unread > 0 && !open ? /* @__PURE__ */ jsxs(Badge2, {
            id: unreadId,
            children: [
              unread,
              " unread"
            ]
          }) : null
        ]
      }) : null
    ]
  });
}

export { LauncherBubble2 };
