import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-9dt4nref.js";
import {
  Badge2
} from "./chunk-z3sms9kn.js";
import {
  floating,
  field
} from "./chunk-4yssm9ne.js";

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
  const showsUnread = unread > 0 && !open;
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
              size: "content",
              align: "start",
              fullWidth: true,
              onClick: () => onPick(prompt),
              children: prompt
            }, prompt) : /* @__PURE__ */ jsx("span", {
              className: cn2(field, "rounded-sm p-1.5 text-sm"),
              children: prompt
            }, prompt))
          }),
          onStart ? /* @__PURE__ */ jsxs(Button2, {
            variant: "default",
            onClick: onStart,
            children: [
              /* @__PURE__ */ jsx(MessageCircleIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }),
              "Start a conversation"
            ]
          }) : null
        ]
      }) : null,
      onToggle || !open ? /* @__PURE__ */ jsxs(Button2, {
        variant: "default",
        size: showsUnread ? "default" : "icon",
        hitArea: "large",
        "aria-expanded": open,
        "aria-controls": open ? panelId : undefined,
        "aria-describedby": showsUnread ? unreadId : undefined,
        "aria-label": open ? "Close the assistant" : "Open the assistant",
        onClick: onToggle,
        disabled: !onToggle,
        children: [
          open ? /* @__PURE__ */ jsx(XIcon, {
            "aria-hidden": "true"
          }) : /* @__PURE__ */ jsx(MessageCircleIcon, {
            "aria-hidden": "true",
            "data-icon": showsUnread ? "inline-start" : undefined
          }),
          showsUnread ? /* @__PURE__ */ jsxs(Badge2, {
            id: unreadId,
            variant: "secondary",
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
