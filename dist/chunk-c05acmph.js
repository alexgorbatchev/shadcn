// src/components/assistant-ui/utils/diffViewer/toParsedDiffLines.ts
var TYPES = { context: "normal", added: "add", removed: "del" };
function toParsedDiffLines(lines) {
  return lines.map((line) => ({ type: TYPES[line.kind], content: line.text }));
}

export { toParsedDiffLines };
