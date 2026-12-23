// src/components/assistant-ui/utils/range.ts
function clamp(value, min, max) {
  if (Number.isNaN(value))
    return min;
  return Math.min(max, Math.max(min, value));
}
function take(items, count) {
  return items.slice(0, Math.floor(clamp(count, 0, items.length)));
}
function indexIn(items, index) {
  return Math.floor(clamp(index, 0, Math.max(0, items.length - 1)));
}
function at(items, index) {
  if (items.length === 0)
    return;
  return items[indexIn(items, index)];
}
function pct(value, total) {
  if (!(total > 0))
    return 0;
  return clamp(value / total * 100, 0, 100);
}
function announced(share) {
  return Math.round(share * 10) / 10;
}
function progressOf(index, total) {
  if (!(total > 0))
    return 0;
  return Math.floor(clamp(index, 0, total));
}

export { clamp, take, indexIn, at, pct, announced, progressOf };
