/** Two letters that stand for a name: the first of its first and last words, or a single word's first two. */
export function getInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  const first = Array.from(words[0] ?? "");
  const last = Array.from(words.length > 1 ? (words.at(-1) ?? "") : "");
  return (last.length > 0 ? [first[0], last[0]] : first.slice(0, 2)).join("").toUpperCase();
}
