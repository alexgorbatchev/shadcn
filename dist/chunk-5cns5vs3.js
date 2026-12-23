import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  ConversationMap2
} from "./chunk-q5eg9925.js";
import {
  usePrefersReducedMotion
} from "./chunk-jy57625a.js";

// src/components/assistant-ui/native/ConversationMapAui.tsx
import { useAuiState } from "@assistant-ui/react";

// src/components/assistant-ui/hooks/useConversationProjection.ts
import { useEffect, useRef } from "react";

// src/components/assistant-ui/utils/projectConversation.ts
var TITLE_LENGTH = 72;
var PREVIEW_LENGTH = 240;
var cutAtWord = (text, limit) => {
  if (text.length <= limit)
    return text;
  const head = text.slice(0, limit);
  const boundary = head.lastIndexOf(" ");
  return boundary > limit / 2 ? head.slice(0, boundary) : head;
};
var summarizeMessage = (message) => {
  const content = message.content;
  const textParts = [];
  const tools = [];
  let hasReasoning = false;
  let hasImage = false;
  let hasFile = false;
  for (const part of content) {
    switch (part.type) {
      case "text":
        textParts.push(part.text);
        break;
      case "tool-call":
        tools.push(part.toolName);
        break;
      case "reasoning":
        hasReasoning = true;
        break;
      case "image":
        hasImage = true;
        break;
      case "file":
        hasFile = true;
        break;
    }
  }
  const attachments = message.attachments ?? [];
  for (const attachment of attachments) {
    if (attachment.type === "image")
      hasImage = true;
    if (attachment.type === "file")
      hasFile = true;
  }
  const text = textParts.join(`
`).trim();
  const lines = text.split(`
`).map((line) => line.replace(/^[\s#>*`-]+/, "").trim()).filter(Boolean);
  let label;
  const onlyTool = tools[0];
  if (tools.length === 1 && onlyTool !== undefined)
    label = onlyTool;
  else if (tools.length > 1)
    label = `${tools.length} tool calls`;
  else if (hasReasoning)
    label = "Reasoning";
  else if (hasImage)
    label = "Image";
  else if (hasFile)
    label = "File";
  else if (content.length + attachments.length > 0)
    label = "Attachment";
  else
    label = message.role === "user" ? "Message" : "Response";
  const first = lines[0] ?? "";
  const title = cutAtWord(first, TITLE_LENGTH);
  return {
    hasText: text.length > 0,
    title: title || label,
    answerPreview: lines.join(" ").trim().slice(0, PREVIEW_LENGTH),
    questionPreview: [first.slice(title.length), ...lines.slice(1)].join(" ").trim().slice(0, PREVIEW_LENGTH)
  };
};
var hasSameStructure = (previous, turns, reusableTurns) => {
  if (previous.turns.length !== turns.length)
    return false;
  for (let index = reusableTurns;index < turns.length; index++) {
    const before = previous.turns[index];
    const after = turns[index];
    if (!before || !after)
      return false;
    if (before.head.id !== after.head.id)
      return false;
    if (before.members.length !== after.members.length)
      return false;
    for (let memberIndex = 0;memberIndex < after.members.length; memberIndex++) {
      if (before.members[memberIndex]?.id !== after.members[memberIndex]?.id) {
        return false;
      }
    }
  }
  return true;
};
var projectConversation = (messages, previous) => {
  let firstChanged = 0;
  if (previous) {
    const sharedLength = Math.min(previous.messages.length, messages.length);
    while (firstChanged < sharedLength && previous.messages[firstChanged] === messages[firstChanged]) {
      firstChanged++;
    }
    if (firstChanged === messages.length && messages.length === previous.messages.length) {
      return { ...previous, messages };
    }
  }
  let reusableTurns = 0;
  if (previous) {
    while (reusableTurns < previous.turns.length) {
      const turn = previous.turns[reusableTurns];
      if (!turn || turn.endIndex >= firstChanged)
        break;
      reusableTurns++;
    }
    const boundary = (previous.turns[reusableTurns - 1]?.endIndex ?? -1) + 1;
    for (let index = boundary;index < messages.length; index++) {
      const role = messages[index]?.role;
      if (role !== "user" && role !== "assistant")
        continue;
      if (role === "assistant" && reusableTurns > 0)
        reusableTurns--;
      break;
    }
  }
  const startIndex = (previous?.turns[reusableTurns - 1]?.endIndex ?? -1) + 1;
  const turns = previous ? previous.turns.slice(0, reusableTurns) : [];
  for (let index = startIndex;index < messages.length; index++) {
    const message = messages[index];
    if (!message || message.role !== "user" && message.role !== "assistant")
      continue;
    const current = turns.at(-1);
    if (message.role === "user" || !current) {
      turns.push({ head: message, members: [message], endIndex: index });
    } else {
      current.members.push(message);
      current.endIndex = index;
    }
  }
  const entries = previous ? previous.entries.slice(0, reusableTurns) : [];
  for (let index = reusableTurns;index < turns.length; index++) {
    const turn = turns[index];
    if (turn)
      entries.push(describe(turn));
  }
  if (previous && hasSameStructure(previous, turns, reusableTurns)) {
    return {
      messages,
      turns,
      entries,
      turnOf: previous.turnOf,
      turnKey: previous.turnKey
    };
  }
  const turnOf = new Map;
  for (const turn of turns) {
    for (const member of turn.members)
      turnOf.set(member.id, turn.head.id);
  }
  return {
    messages,
    turns,
    entries,
    turnOf,
    turnKey: turns.map((turn) => turn.head.id).join(" ")
  };
};
var describe = ({ head, members }) => {
  const headSummary = summarizeMessage(head);
  const answer = members.find((member) => member !== head && summarizeMessage(member).hasText);
  const preview = answer ? summarizeMessage(answer).answerPreview : headSummary.questionPreview;
  return {
    id: head.id,
    title: headSummary.title,
    ...preview ? { preview } : {}
  };
};

// src/components/assistant-ui/hooks/useConversationProjection.ts
function useConversationProjection(messages) {
  const cacheRef = useRef(undefined);
  const cached = cacheRef.current;
  const projection = cached?.messages === messages ? cached : projectConversation(messages, cached);
  useEffect(() => {
    cacheRef.current = projection;
  }, [projection]);
  return projection;
}

// src/components/assistant-ui/hooks/useConversationMapViewport.ts
import { useCallback, useEffect as useEffect2, useRef as useRef2, useState } from "react";
import { useThreadViewport } from "@assistant-ui/react";
var TOP_TOLERANCE = 1;
var sameIds = (a, b) => {
  if (a.length !== b.length)
    return false;
  for (let i = 0;i < a.length; i++) {
    if (a[i] !== b[i])
      return false;
  }
  return true;
};
var readingLine = (viewport) => {
  const rect = viewport.getBoundingClientRect();
  const height = viewport.clientHeight;
  if (height <= 0)
    return rect.top + TOP_TOLERANCE;
  const remaining = viewport.scrollHeight - height - viewport.scrollTop;
  const descent = Math.min(1, Math.max(0, (height - remaining) / height));
  return rect.top + rect.height * descent + TOP_TOLERANCE;
};
function useConversationMapViewport({ turnOf, turnKey }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const viewport = useThreadViewport((s) => s.element.viewport);
  const viewportHeight = useThreadViewport((s) => s.height.viewport);
  const [activeId, setActiveId] = useState(undefined);
  const [visibleIds, setVisibleIds] = useState([]);
  const scheduleRef = useRef2(undefined);
  const turnOfRef = useRef2(turnOf);
  useEffect2(() => {
    turnOfRef.current = turnOf;
  });
  useEffect2(() => {
    if (!viewport)
      return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const owners = turnOfRef.current;
      const view = viewport.getBoundingClientRect();
      const line = readingLine(viewport);
      let current;
      const onScreen = [];
      for (const element of viewport.querySelectorAll("[data-message-id]")) {
        const box = element.getBoundingClientRect();
        if (box.top >= view.bottom)
          break;
        const id = element.dataset["messageId"];
        const head = id === undefined ? undefined : owners.get(id);
        if (head === undefined)
          continue;
        if (box.top <= line)
          current = head;
        if (box.bottom > view.top && !onScreen.includes(head)) {
          onScreen.push(head);
        }
      }
      setActiveId(current ?? owners.values().next().value);
      setVisibleIds((previous) => sameIds(previous, onScreen) ? previous : onScreen);
    };
    const schedule = () => {
      if (frame)
        return;
      frame = requestAnimationFrame(measure);
    };
    scheduleRef.current = schedule;
    schedule();
    viewport.addEventListener("scroll", schedule, { passive: true });
    const observer = new ResizeObserver(schedule);
    observer.observe(viewport);
    return () => {
      scheduleRef.current = undefined;
      if (frame)
        cancelAnimationFrame(frame);
      viewport.removeEventListener("scroll", schedule);
      observer.disconnect();
    };
  }, [viewport]);
  useEffect2(() => {
    scheduleRef.current?.();
  }, [turnKey]);
  const select = useCallback((id) => {
    if (!viewport)
      return;
    for (const element of viewport.querySelectorAll("[data-message-id]")) {
      if (element.dataset["messageId"] !== id)
        continue;
      const top = element.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop;
      viewport.scrollTo({ top, behavior: prefersReducedMotion ? "instant" : "smooth" });
      return;
    }
  }, [viewport, prefersReducedMotion]);
  return { viewportHeight, activeId, visibleIds, select };
}

// src/components/assistant-ui/native/ConversationMapAui.tsx
import { jsx } from "react/jsx-runtime";
function ConversationMapAui2({ side = "left", className }) {
  const messages = useAuiState((state) => state.thread.messages);
  const projection = useConversationProjection(messages);
  const { entries } = projection;
  const { activeId, visibleIds, viewportHeight, select } = useConversationMapViewport(projection);
  return /* @__PURE__ */ jsx("div", {
    "data-slot": "conversation-map-rail",
    className: cn2("pointer-events-none sticky top-0 z-10 h-0 w-full", className),
    children: /* @__PURE__ */ jsx("div", {
      className: cn2("pointer-events-auto absolute top-0 px-3 py-10", side === "right" ? "right-0" : "left-0"),
      style: { height: viewportHeight },
      children: /* @__PURE__ */ jsx(ConversationMap2, {
        entries,
        activeId,
        visibleIds,
        onSelect: select,
        side: side === "right" ? "left" : "right"
      })
    })
  });
}

export { ConversationMapAui2 };
