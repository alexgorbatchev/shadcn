import {
  Popover2
} from "./chunk-h9p7zgmt.js";
import {
  contextDisplayContext,
  getUsagePercent
} from "./chunk-y3dwyf5q.js";

// src/components/assistant-ui/elements/ContextDisplayRoot.tsx
import { useMemo, useState } from "react";
import { jsx } from "react/jsx-runtime";
function ContextDisplayRoot3({
  modelContextWindow,
  children,
  usage,
  resetKey
}) {
  const rawTokens = usage?.totalTokens ?? 0;
  const [tokenState, setTokenState] = useState({
    resetKey,
    totalTokens: rawTokens > 0 ? rawTokens : 0,
    usage
  });
  if (tokenState.resetKey !== resetKey || rawTokens > 0 && rawTokens !== tokenState.totalTokens || usage !== tokenState.usage) {
    setTokenState({
      resetKey,
      totalTokens: tokenState.resetKey !== resetKey ? Math.max(0, rawTokens) : rawTokens > 0 ? rawTokens : tokenState.totalTokens,
      usage
    });
  }
  const totalTokens = tokenState.totalTokens;
  const percent = getUsagePercent(totalTokens, modelContextWindow);
  const value = useMemo(() => ({ usage: tokenState.usage, totalTokens, percent, modelContextWindow }), [tokenState.usage, totalTokens, percent, modelContextWindow]);
  if (tokenState.usage === undefined && totalTokens === 0)
    return null;
  return /* @__PURE__ */ jsx(contextDisplayContext.Provider, {
    value,
    children: /* @__PURE__ */ jsx(Popover2, {
      children
    })
  });
}

export { ContextDisplayRoot3 };
