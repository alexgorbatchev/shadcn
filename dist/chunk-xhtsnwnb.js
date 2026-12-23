// src/components/assistant-ui/utils/href.ts
var RELATIVE = /^(?:[/?#]|\.{1,2}\/)/;
var ALLOWED_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);
var parse = (url) => {
  try {
    return new URL(url);
  } catch {
    return;
  }
};
function safeHref(url) {
  if (typeof url !== "string")
    return;
  const trimmed = url.trim();
  if (trimmed === "")
    return;
  const parsed = parse(trimmed);
  if (parsed) {
    return ALLOWED_PROTOCOLS.has(parsed.protocol) ? trimmed : undefined;
  }
  return RELATIVE.test(trimmed) ? trimmed : undefined;
}
function hostOf(url) {
  const href = safeHref(url);
  const hostname = href === undefined ? "" : parse(href)?.hostname ?? "";
  return hostname.replace(/^www\./, "") || undefined;
}

export { safeHref, hostOf };
