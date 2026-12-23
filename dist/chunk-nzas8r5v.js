// src/components/assistant-ui/utils/tokens.ts
var UNITS = [
  { size: 1000, suffix: "k" },
  { size: 1e6, suffix: "M" },
  { size: 1e9, suffix: "B" },
  { size: 1000000000000, suffix: "T" }
];
var tenths = (value) => Math.round(value * 10) / 10;
function formatTokenCount(tokens) {
  if (!(tokens >= 1000))
    return `${tokens}`;
  let label = "";
  for (const { size, suffix } of UNITS) {
    const value = tenths(tokens / size);
    label = `${value}${suffix}`;
    if (value < 1000)
      break;
  }
  return label;
}

export { formatTokenCount };
