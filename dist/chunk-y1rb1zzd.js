import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-j96rq7kq.js";
import {
  useCopyToClipboard
} from "./chunk-z2k223mk.js";
import {
  clamp,
  take
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/utils/parseTerminalLine.ts
import stripAnsi from "strip-ansi";
import Anser from "anser";

// src/components/assistant-ui/utils/stripTerminalControls.ts
var ESCAPE = String.fromCharCode(27);
var BELL = String.fromCharCode(7);
function stripTerminalControls(line) {
  let result = "";
  let index = 0;
  while (index < line.length) {
    const character = line[index];
    if (character !== ESCAPE) {
      result += character;
      index += 1;
      continue;
    }
    const command = line[index + 1];
    if (command === undefined)
      break;
    if (/[ -/]/u.test(command)) {
      let end = index + 2;
      while (end < line.length && /[ -/]/u.test(line[end] ?? ""))
        end += 1;
      if (end === line.length)
        break;
      const final = line.charCodeAt(end);
      index = final >= 48 && final <= 126 ? end + 1 : end;
      continue;
    }
    if (command === "]" || command === "P" || command === "X" || command === "^" || command === "_") {
      index += 2;
      while (index < line.length) {
        if (command === "]" && line[index] === BELL) {
          index += 1;
          break;
        }
        if (line[index] === ESCAPE && line[index + 1] === "\\") {
          index += 2;
          break;
        }
        index += 1;
      }
      continue;
    }
    if (command === "[") {
      let end = index + 2;
      while (end < line.length && /[ -?]/u.test(line[end] ?? ""))
        end += 1;
      if (end === line.length)
        break;
    }
    result += character;
    index += 1;
  }
  return result;
}

// src/components/assistant-ui/utils/parseTerminalLine.ts
function parseTerminalLine(line) {
  const normalized = line.replace(/[\u0090\u0098\u009b-\u009f]/gu, (control) => `\x1B${String.fromCharCode(control.charCodeAt(0) - 64)}`);
  const parsed = Anser.ansiToJson(stripTerminalControls(normalized), { remove_empty: true, use_classes: false });
  const fragments = parsed.map((fragment) => ({
    text: stripAnsi(fragment.content),
    foregroundColor: fragment.fg ? `rgb(${fragment.fg})` : null,
    backgroundColor: fragment.bg ? `rgb(${fragment.bg})` : null,
    isBold: fragment.decorations.includes("bold"),
    isDim: fragment.decorations.includes("dim"),
    isItalic: fragment.decorations.includes("italic"),
    isUnderline: fragment.decorations.includes("underline"),
    isStrikethrough: fragment.decorations.includes("strikethrough"),
    isHidden: fragment.decorations.includes("hidden"),
    isReverse: fragment.decorations.includes("reverse")
  }));
  return { fragments, text: fragments.map((fragment) => fragment.text).join("") };
}

// src/components/assistant-ui/elements/TerminalAnsiFragment.tsx
import { useLayoutEffect, useRef, useState } from "react";

// src/components/assistant-ui/utils/readTerminalBackground.ts
function readTerminalBackground(element) {
  const backgrounds = [];
  let current = element;
  while (current) {
    backgrounds.push(getComputedStyle(current).backgroundColor);
    const root = current.getRootNode();
    current = current.parentElement ?? (root instanceof ShadowRoot ? root.host : null);
  }
  const canvas = element.ownerDocument.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context)
    return;
  for (const background of backgrounds.reverse()) {
    context.fillStyle = background;
    context.fillRect(0, 0, 1, 1);
  }
  const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
  if (alpha !== 255)
    return;
  return `rgb(${red}, ${green}, ${blue})`;
}

// src/components/assistant-ui/utils/readableTerminalForeground.ts
import Color from "colorjs.io";
function readableTerminalForeground(foreground, background, isDim = false) {
  const original = new Color(foreground);
  const surface = new Color(background);
  const minimum = 4.6;
  if (original.contrastWCAG21(surface) >= minimum) {
    if (!isDim)
      return foreground;
    const perceptual = original.to("oklch");
    const initial = perceptual.coords[0] ?? 0;
    const destination = surface.to("oklch").coords[0] ?? 0;
    let lower = 0;
    let upper = 1;
    let result = original;
    for (let iteration = 0;iteration < 18; iteration += 1) {
      const fraction = (lower + upper) / 2;
      const candidate = perceptual.clone().set("l", initial + (destination - initial) * fraction).toGamut("srgb");
      if (candidate.contrastWCAG21(surface) >= minimum) {
        lower = fraction;
        result = candidate;
      } else {
        upper = fraction;
      }
    }
    return result.to("srgb").toString({ format: "rgb", precision: 6 });
  }
  const perceptual = original.to("oklch");
  const initialLightness = perceptual.coords[0] ?? 0;
  const destination = new Color("white").contrastWCAG21(surface) >= new Color("black").contrastWCAG21(surface) ? 1 : 0;
  let lower = 0;
  let upper = 1;
  let result = perceptual.clone().set("l", destination).toGamut("srgb");
  for (let iteration = 0;iteration < 18; iteration += 1) {
    const fraction = (lower + upper) / 2;
    const candidate = perceptual.clone().set("l", initialLightness + (destination - initialLightness) * fraction).toGamut("srgb");
    if (candidate.contrastWCAG21(surface) >= minimum) {
      upper = fraction;
      result = candidate;
    } else {
      lower = fraction;
    }
  }
  return result.to("srgb").toString({ format: "rgb", precision: 6 });
}

// src/components/assistant-ui/elements/TerminalAnsiFragment.tsx
import { jsx } from "react/jsx-runtime";
function TerminalAnsiFragment({ fragment }) {
  const elementRef = useRef(null);
  const [readableForeground, setReadableForeground] = useState();
  const foreground = fragment.isReverse ? fragment.backgroundColor : fragment.foregroundColor;
  const background = fragment.isReverse ? fragment.foregroundColor : fragment.backgroundColor;
  useLayoutEffect(() => {
    const element = elementRef.current;
    if (!element)
      return;
    if (!foreground && !background && !fragment.isDim) {
      setReadableForeground(undefined);
      return;
    }
    const measure = () => {
      const surface = readTerminalBackground(element);
      const color = foreground ?? getComputedStyle(element.parentElement ?? element).color;
      setReadableForeground(surface ? readableTerminalForeground(color, surface, fragment.isDim) : foreground ?? undefined);
    };
    measure();
    const observer = new MutationObserver(measure);
    observer.observe(element.ownerDocument.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme"]
    });
    const root = element.getRootNode();
    if (root instanceof ShadowRoot)
      observer.observe(root.host, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
    return () => observer.disconnect();
  }, [foreground, background, fragment.isDim]);
  return /* @__PURE__ */ jsx("span", {
    ref: elementRef,
    style: {
      color: readableForeground ?? foreground ?? undefined,
      backgroundColor: background ?? undefined,
      fontWeight: fragment.isBold ? 700 : undefined,
      fontStyle: fragment.isItalic ? "italic" : undefined,
      textDecorationLine: [fragment.isUnderline ? "underline" : "", fragment.isStrikethrough ? "line-through" : ""].filter(Boolean).join(" ") || undefined,
      visibility: fragment.isHidden ? "hidden" : undefined
    },
    children: fragment.text
  });
}

// src/components/assistant-ui/elements/TerminalBlock.tsx
import { useId, useState as useState2 } from "react";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon, CopyIcon, Loader2Icon, XIcon } from "lucide-react";
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
var formatDuration = (durationMs) => {
  const duration = Math.floor(clamp(durationMs, 0, Number.MAX_SAFE_INTEGER));
  if (duration < 1000)
    return `${duration}ms`;
  if (duration < 60000) {
    const seconds = Math.round(duration / 100) / 10;
    return `${Number.isInteger(seconds) ? seconds : seconds.toFixed(1)}s`;
  }
  const minutes = Math.floor(duration / 60000);
  const seconds = Math.floor(duration % 60000 / 1000);
  return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
};
function TerminalBlock2({
  command,
  lines,
  visibleCount,
  done,
  variant = "paper",
  exitCode: exitCodeProp,
  stderr,
  cwd,
  durationMs,
  truncated,
  maxCollapsedLines,
  className,
  ...props
}) {
  const ink = variant === "ink";
  const exitCode = exitCodeProp ?? 0;
  const failed = done && exitCode !== 0;
  const state = !done ? "running" : failed ? "failed" : "done";
  const output = [
    ...lines.map((line) => ({ line, stderr: false })),
    ...(stderr ?? []).map((line) => ({ line, stderr: true }))
  ];
  const revealedLines = take(output, visibleCount);
  const collapsedLines = Math.floor(clamp(maxCollapsedLines ?? revealedLines.length, 0, revealedLines.length));
  const canCollapse = done && maxCollapsedLines !== undefined && revealedLines.length > collapsedLines;
  const [expanded, setExpanded] = useState2(false);
  const displayedLines = canCollapse && !expanded ? take(revealedLines, collapsedLines) : revealedLines;
  const outputId = useId();
  const { isCopied, copyToClipboard } = useCopyToClipboard();
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "TerminalBlock",
    className: cn2(cn2(ink ? "bg-(--terminal-background) border border-border" : paper, "w-full max-w-md overflow-hidden rounded-md font-mono text-sm"), className),
    ...props,
    "data-slot": "terminal-block",
    "data-state": state,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-start justify-between gap-3 px-4 pt-3 pb-1.5",
        children: [
          /* @__PURE__ */ jsxs("span", {
            className: cn2("min-w-0 break-words", ink ? "text-muted-foreground" : "text-foreground"),
            children: [
              cwd ? /* @__PURE__ */ jsxs("span", {
                className: cn2(ink ? "text-muted-foreground" : "text-muted-foreground"),
                children: [
                  cwd,
                  " $ "
                ]
              }) : null,
              command
            ]
          }),
          done ? /* @__PURE__ */ jsxs("div", {
            className: "flex h-[1lh] shrink-0 items-center gap-1.5",
            children: [
              failed ? /* @__PURE__ */ jsx2(XIcon, {
                "aria-hidden": "true",
                className: cn2("size-4", "text-destructive")
              }) : /* @__PURE__ */ jsx2(CheckIcon, {
                "aria-hidden": "true",
                className: cn2("size-4")
              }),
              /* @__PURE__ */ jsxs("span", {
                className: cn2(mono, failed ? "text-destructive" : ink ? "text-muted-foreground" : "text-muted-foreground"),
                children: [
                  "exit ",
                  exitCode
                ]
              }),
              durationMs !== undefined ? /* @__PURE__ */ jsx2("span", {
                className: cn2(mono, ink ? "text-muted-foreground" : "text-muted-foreground"),
                children: formatDuration(durationMs)
              }) : null,
              output.length > 0 ? /* @__PURE__ */ jsx2(Button2, {
                type: "button",
                "aria-label": "Copy output",
                onClick: () => copyToClipboard(output.map(({ line }) => parseTerminalLine(line).text).join(`
`)),
                variant: "ghost",
                size: "icon",
                children: isCopied ? /* @__PURE__ */ jsx2(CheckIcon, {
                  "aria-hidden": "true"
                }) : /* @__PURE__ */ jsx2(CopyIcon, {
                  "aria-hidden": "true"
                })
              }) : null
            ]
          }) : /* @__PURE__ */ jsx2(Loader2Icon, {
            "aria-hidden": "true",
            className: cn2("size-4 shrink-0", "animate-spin motion-reduce:animate-none")
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        className: cn2("flex min-h-[136px] flex-col gap-1 px-4 pt-1 pb-3.5", ink ? "text-muted-foreground" : "text-muted-foreground"),
        children: [
          /* @__PURE__ */ jsx2("div", {
            id: outputId,
            className: "flex flex-col gap-1",
            children: displayedLines.map(({ line, stderr: isStderr }, index) => {
              const isLast = index === revealedLines.length - 1;
              return /* @__PURE__ */ jsx2("div", {
                className: cn2("fade-in animate-in fill-mode-both break-words whitespace-pre-wrap duration-300 motion-reduce:animate-none", isStderr ? "text-destructive" : isLast && (ink ? "text-muted-foreground" : "text-foreground")),
                children: parseTerminalLine(line).fragments.map((fragment, fragmentIndex) => /* @__PURE__ */ jsx2(TerminalAnsiFragment, {
                  fragment: isStderr ? { ...fragment, foregroundColor: null } : fragment
                }, fragmentIndex))
              }, `${index}-${line}`);
            })
          }),
          canCollapse ? /* @__PURE__ */ jsxs(Button2, {
            type: "button",
            "aria-expanded": expanded,
            "aria-controls": outputId,
            onClick: () => setExpanded((value) => !value),
            variant: "ghost",
            children: [
              expanded ? /* @__PURE__ */ jsx2(ChevronUpIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }) : /* @__PURE__ */ jsx2(ChevronDownIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }),
              expanded ? "Show less" : `Show all ${revealedLines.length} lines`
            ]
          }) : null,
          truncated ? /* @__PURE__ */ jsx2("span", {
            className: cn2(mono, ink ? "text-muted-foreground" : "text-muted-foreground"),
            children: "output truncated"
          }) : null,
          !done && /* @__PURE__ */ jsx2("span", {
            "aria-hidden": true,
            className: "inline-block h-3 w-1.5 animate-pulse bg-primary/70 motion-reduce:animate-none bg-primary/70"
          })
        ]
      })
    ]
  });
}

export { TerminalBlock2 };
