import type { IDiffLine } from "../../elements/CodeDiff.js";
import type { IParsedDiffLine } from "./types.js";

const TYPES = { context: "normal", added: "add", removed: "del" } as const;

export function toParsedDiffLines(lines: readonly IDiffLine[]): IParsedDiffLine[] {
  return lines.map((line) => ({ type: TYPES[line.kind], content: line.text }));
}
