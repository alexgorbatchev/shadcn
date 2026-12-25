// src/components/command-core/formatShortcut.ts
import { formatForAria, formatForDisplay } from "@tanstack/hotkeys";

// src/components/command-core/parseShortcut.ts
import { checkHotkey, parseHotkey, validateHotkey } from "@tanstack/hotkeys";
var parsed = new Map;
function splitShortcut(shortcut) {
  return shortcut.trim().split(/\s+/).filter(Boolean);
}
function parseShortcut(shortcut, platform) {
  const key = `${platform} ${shortcut}`;
  const known = parsed.get(key);
  if (known)
    return known;
  const steps = splitShortcut(shortcut);
  checkHotkey(steps);
  const result = validateHotkey(steps).valid ? parseHotkey(steps, platform) : [];
  parsed.set(key, result);
  return result;
}

// src/components/command-core/formatShortcut.ts
var KEY_WORDS = {
  Space: "Space",
  PageUp: "Page Up",
  PageDown: "Page Down"
};
var MAC_KEY_WORDS = { ...KEY_WORDS, Delete: "Del" };
var PC_KEY_WORDS = {
  ...KEY_WORDS,
  Backspace: "Backspace",
  Delete: "Del",
  Enter: "Enter",
  Tab: "Tab"
};
var SPOKEN_WORDS = {
  ...KEY_WORDS,
  ArrowUp: "Up Arrow",
  ArrowDown: "Down Arrow",
  ArrowLeft: "Left Arrow",
  ArrowRight: "Right Arrow"
};
function formatShortcut2(shortcut, platform) {
  const steps = parseShortcut(shortcut, platform);
  const keycaps = {
    platform,
    parts: true,
    keyLabels: platform === "mac" ? MAC_KEY_WORDS : PC_KEY_WORDS
  };
  const words = {
    platform,
    parts: true,
    useSymbols: false,
    keyLabels: SPOKEN_WORDS
  };
  const [only] = steps;
  return {
    steps: steps.map((step) => formatForDisplay(step, keycaps)),
    text: steps.map((step) => formatForDisplay(step, words).join("+")).join(" then "),
    aria: steps.length === 1 && only ? formatForAria(only, { platform }) : undefined
  };
}

// src/components/command-core/flattenEntries.ts
function flattenEntries(entries, parent) {
  return entries.flatMap((entry) => [{ entry, parent }, ...flattenEntries(entry.options ?? [], entry)]);
}

// src/components/command-core/rankEntries.ts
var RANKS = { shortcut: 0, start: 1, wordStarts: 2, label: 3, keywordStart: 4, keyword: 5, detail: 6 };
function foldText(text) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}
function splitWords(text) {
  return text.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}
function sortKeys(shortcut) {
  return foldText(shortcut).split(/\s+/).map((step) => step.split(/\+(?=.)/).sort().join("+")).join(" ");
}
function startsWords(labelWords, words) {
  const unused = [...labelWords];
  return words.every((word) => {
    const index = unused.findIndex((candidate) => candidate.startsWith(word));
    if (index < 0)
      return false;
    unused.splice(index, 1);
    return true;
  });
}
function rankEntry(entry, query, platform, parentLabel) {
  const words = query.split(/\s+/);
  const label = foldText(parentLabel ? `${parentLabel} ${entry.label}` : entry.label);
  const match = (rank, matchedKeyword) => ({ entry, rank, parentLabel, matchedKeyword });
  const isShortcut = entry.activeShortcuts.some((shortcut) => {
    const { steps, text } = formatShortcut2(shortcut, platform);
    return [text, steps.map((step) => step.join("+")).join(" ")].some((name) => sortKeys(name) === sortKeys(query));
  });
  if (isShortcut)
    return match(RANKS.shortcut);
  if (label.startsWith(query))
    return match(RANKS.start);
  if (startsWords(splitWords(label), words))
    return match(RANKS.wordStarts);
  if (words.every((word) => label.includes(word)))
    return match(RANKS.label);
  const keywords = entry.keywords.map((keyword) => ({ keyword, text: foldText(keyword) }));
  const isKeywordMatch = words.every((word) => label.includes(word) || keywords.some(({ text }) => text.includes(word)));
  if (isKeywordMatch) {
    const unseen = words.filter((word) => !label.includes(word));
    const startsKeyword = (word) => keywords.find(({ text }) => splitWords(text).some((part) => part.startsWith(word)));
    const [first = ""] = unseen;
    if (unseen.every(startsKeyword))
      return match(RANKS.keywordStart, startsKeyword(first)?.keyword);
    return match(RANKS.keyword, keywords.find(({ text }) => text.includes(first))?.keyword);
  }
  const detail = foldText([label, ...entry.keywords, entry.description, entry.group].filter((part) => part !== undefined).join(" "));
  return words.every((word) => detail.includes(word)) ? match(RANKS.detail) : undefined;
}
function rankEntries2(entries, query, platform) {
  const folded = foldText(query.trim());
  if (!folded)
    return entries.map((entry) => ({ entry, rank: 0 }));
  return flattenEntries(entries).flatMap(({ entry, parent }) => {
    if (parent?.disabledReason)
      return [];
    const ranked = rankEntry(entry, folded, platform, parent?.label);
    return ranked ? [ranked] : [];
  }).sort((left, right) => left.rank - right.rank);
}

export { parseShortcut, flattenEntries, formatShortcut2, foldText, rankEntries2 };
