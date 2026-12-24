import {
  ToolFallbackResult2,
  ToolFallbackApproval2
} from "./chunk-mdc73ddz.js";

// src/components/assistant-ui/utils/askQuestion.ts
var readOutcome = (result, isError) => {
  if (result === undefined)
    return;
  if (!isError && typeof result === "object" && result !== null) {
    if ("interrupted" in result && result.interrupted === true)
      return { note: "Skipped" };
    if ("status" in result && result.status === "unavailable")
      return { note: "Unavailable in this session" };
    if ("status" in result && result.status === "answered" && "answer" in result && typeof result.answer === "string")
      return { answer: result.answer };
  }
  if (isError && typeof result === "object" && result !== null && "error" in result && typeof result.error === "string")
    return { note: `Error: ${result.error}` };
  return { raw: result };
};

// src/components/assistant-ui/elements/EveAskQuestion.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function EveAskQuestion2({
  args,
  approval,
  result,
  isError,
  status,
  respondToApproval
}) {
  const outcome = readOutcome(result, isError);
  const settled = approval !== undefined && (approval.approved !== undefined || approval.resolution !== undefined);
  if (approval !== undefined && (outcome === undefined || settled && (("answer" in outcome) || isError && approval.approved === false))) {
    return /* @__PURE__ */ jsx(ToolFallbackApproval2, {
      "data-testid": "EveAskQuestion",
      approval: outcome && "answer" in outcome && approval.text === undefined ? { ...approval, text: outcome.answer } : approval,
      respondToApproval,
      status
    });
  }
  if (outcome === undefined)
    return null;
  const prompt = approval?.prompt ?? args.question;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "EveAskQuestion",
    className: "my-2 flex flex-col gap-1.5",
    children: [
      prompt && /* @__PURE__ */ jsx("p", {
        className: "text-muted-foreground whitespace-pre-line",
        children: prompt
      }),
      "raw" in outcome ? /* @__PURE__ */ jsx(ToolFallbackResult2, {
        result: outcome.raw
      }) : /* @__PURE__ */ jsx("p", {
        className: "whitespace-pre-line",
        children: "answer" in outcome ? outcome.answer : outcome.note
      })
    ]
  });
}

export { EveAskQuestion2 };
