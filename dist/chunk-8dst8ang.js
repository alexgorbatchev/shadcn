// src/components/assistant-ui/utils/diffViewer/computeDiff.ts
import { createTwoFilesPatch } from "diff";

// src/components/assistant-ui/utils/diffViewer/parsePatch.ts
import parseDiff from "parse-diff";
function parsePatch2(patch) {
  const files = parseDiff(patch);
  return files.map((file) => {
    const hunks = file.chunks.map((chunk) => {
      const lines = [];
      for (const change of chunk.changes) {
        if (change.content.startsWith("\\")) {
          lines.push({ type: "marker", content: change.content });
        } else if (change.type === "add") {
          lines.push({
            type: "add",
            content: change.content.slice(1),
            newLineNumber: change.ln
          });
        } else if (change.type === "del") {
          lines.push({
            type: "del",
            content: change.content.slice(1),
            oldLineNumber: change.ln
          });
        } else {
          lines.push({
            type: "normal",
            content: change.content.slice(1),
            oldLineNumber: change.ln1,
            newLineNumber: change.ln2
          });
        }
      }
      return { header: chunk.content, lines };
    });
    const lines = hunks.flatMap((hunk) => hunk.lines);
    let additions = 0;
    let deletions = 0;
    for (const line of lines) {
      if (line.type === "add")
        additions++;
      if (line.type === "del")
        deletions++;
    }
    return {
      oldName: file.from,
      newName: file.to,
      lines,
      hunks,
      additions,
      deletions
    };
  });
}

// src/components/assistant-ui/utils/diffViewer/computeDiff.ts
function computeDiff2(oldContent, newContent) {
  if (oldContent !== newContent) {
    const file = parsePatch2(createTwoFilesPatch("file", "file", oldContent, newContent, undefined, undefined, { context: Infinity }))[0];
    if (!file)
      throw new Error("The native diff generator did not produce a parseable unified patch");
    return { lines: file.lines, hunks: file.hunks, additions: file.additions, deletions: file.deletions };
  }
  const lines = oldContent.length === 0 ? [] : oldContent.replace(/\n$/u, "").split(`
`).map((content, index) => ({ type: "normal", content, oldLineNumber: index + 1, newLineNumber: index + 1 }));
  const start = lines.length === 0 ? 0 : 1;
  return {
    lines,
    hunks: [{ header: "@@ -" + start + "," + lines.length + " +" + start + "," + lines.length + " @@", lines }],
    additions: 0,
    deletions: 0
  };
}

// src/components/assistant-ui/utils/diffViewer/pairLinesForSplit.ts
function pairLinesForSplit(lines) {
  const pairs = [];
  let index = 0;
  const takeBlock = (kind) => {
    const block = [];
    while (index < lines.length) {
      const next = lines[index];
      if (!next || next.type !== kind && next.type !== "marker")
        break;
      block.push(next);
      index += 1;
    }
    return block;
  };
  while (index < lines.length) {
    const line = lines[index];
    if (!line)
      break;
    if (line.type === "normal" || line.type === "marker") {
      pairs.push({ left: line, right: line });
      index += 1;
      continue;
    }
    const deletions = takeBlock("del");
    const additions = takeBlock("add");
    for (let pairIndex = 0;pairIndex < Math.max(deletions.length, additions.length); pairIndex += 1)
      pairs.push({ left: deletions[pairIndex] ?? null, right: additions[pairIndex] ?? null });
  }
  return pairs;
}

export { parsePatch2, computeDiff2, pairLinesForSplit };
