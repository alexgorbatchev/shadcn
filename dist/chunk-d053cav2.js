// src/components/assistant-ui/utils/contextDisplayContext.ts
import { createContext } from "react";
var contextDisplayContext = createContext(null);

// src/components/assistant-ui/utils/contextUsage.ts
var getUsagePercent = (totalTokens, modelContextWindow) => {
  if (!totalTokens || !Number.isFinite(totalTokens) || totalTokens < 0 || !Number.isFinite(modelContextWindow) || modelContextWindow <= 0)
    return 0;
  return Math.min(totalTokens / modelContextWindow * 100, 100);
};
var getUsageSeverity = (percent) => {
  if (percent > 85)
    return "critical";
  if (percent >= 65)
    return "warning";
  return "normal";
};
var getStrokeColor = (percent) => {
  const severity = getUsageSeverity(percent);
  if (severity === "critical")
    return "stroke-track-destructive";
  if (severity === "warning")
    return "stroke-track-warning";
  return "stroke-track-primary";
};
var getPercentColor = (percent) => {
  const severity = getUsageSeverity(percent);
  if (severity === "critical")
    return "text-destructive";
  if (severity === "warning")
    return "text-warning";
  return "text-muted-foreground";
};
var getMeterTone = (percent) => {
  const severity = getUsageSeverity(percent);
  if (severity === "critical")
    return "destructive";
  if (severity === "warning")
    return "warning";
  return "primary";
};
var getContextSegments = (usage) => {
  if (!usage)
    return [];
  return [
    { label: "Input", tokens: usage.inputTokens ?? 0 },
    { label: "Cached input", tokens: usage.cachedInputTokens ?? 0 },
    { label: "Output", tokens: usage.outputTokens ?? 0 },
    { label: "Reasoning", tokens: usage.reasoningTokens ?? 0 }
  ].filter((segment) => segment.tokens > 0);
};

export { contextDisplayContext, getUsagePercent, getStrokeColor, getPercentColor, getMeterTone, getContextSegments };
