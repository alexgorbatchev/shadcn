import {
  usePrefersReducedMotion
} from "./chunk-jy57625a.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";

// src/components/assistant-ui/elements/DotMatrix.tsx
import { useLayoutEffect, useMemo, useRef } from "react";

// src/components/assistant-ui/utils/getDotMatrixPattern.ts
var GRID = 5;
var CENTER = (GRID - 1) / 2;
var DOT_INDEXES = Array.from({ length: GRID * GRID }, (_, i) => i);
var hash = (n, salt, range) => {
  let h = Math.imul(n, 374761393) + Math.imul(salt, 668265263) >>> 0;
  h = Math.imul(h ^ h >>> 13, 1274126177) >>> 0;
  return (h ^ h >>> 16) % range / 1000;
};
var glyph = (dots) => new Set(dots.map(([row, col]) => row * GRID + col));
var CHECK = glyph([
  [1, 4],
  [2, 3],
  [3, 0],
  [3, 2],
  [4, 1]
]);
var CROSS = glyph([
  [0, 0],
  [0, 4],
  [1, 1],
  [1, 3],
  [2, 2],
  [3, 1],
  [3, 3],
  [4, 0],
  [4, 4]
]);
var BANG = glyph([
  [0, 2],
  [1, 2],
  [2, 2],
  [4, 2]
]);
var INFO = glyph([
  [0, 2],
  [2, 2],
  [3, 2],
  [4, 2]
]);
var PAUSE = glyph([
  [1, 1],
  [2, 1],
  [3, 1],
  [1, 3],
  [2, 3],
  [3, 3]
]);
var STOP = glyph([
  [1, 1],
  [1, 2],
  [1, 3],
  [2, 1],
  [2, 2],
  [2, 3],
  [3, 1],
  [3, 2],
  [3, 3]
]);
var RECORD = glyph([
  [1, 2],
  [2, 1],
  [2, 2],
  [2, 3],
  [3, 2]
]);
var ELLIPSIS = glyph([
  [2, 0],
  [2, 2],
  [2, 4]
]);
var OFFLINE = glyph([
  [0, 3],
  [0, 4],
  [1, 3],
  [1, 4],
  [3, 0],
  [3, 1],
  [4, 0],
  [4, 1]
]);
var STATES = {
  idle: { color: "text-muted-foreground", base: 0.75 },
  loading: {
    blink: (i) => ({
      duration: 0.9 + hash(i, 2, 700),
      delay: -hash(i, 1, 1200),
      lo: 0.15
    })
  },
  thinking: {
    blink: (_i, row, col) => ({
      duration: 1.2,
      delay: -(row + col) * 0.09,
      lo: 0.2
    })
  },
  streaming: {
    blink: (_i, row, col) => ({
      duration: 0.9,
      delay: -(row * 0.12 + hash(col, 3, 900)),
      lo: 0.15
    })
  },
  searching: {
    blink: (_i, _row, col) => ({ duration: 1.1, delay: -col * 0.12, lo: 0.2 })
  },
  syncing: {
    blink: (_i, row, col) => {
      const turn = (Math.atan2(row - CENTER, col - CENTER) + Math.PI) / (2 * Math.PI);
      return { duration: 1.3, delay: -turn * 1.3, lo: 0.2 };
    }
  },
  connecting: {
    blink: (_i, row, col) => ({
      duration: 1.4,
      delay: -Math.max(Math.abs(row - CENTER), Math.abs(col - CENTER)) * 0.18,
      lo: 0.15
    })
  },
  waiting: {
    glyph: ELLIPSIS,
    blink: (_i, _row, col) => ({
      duration: 1.2,
      delay: -col * 0.09,
      lo: 0.2
    })
  },
  uploading: {
    blink: (_i, row) => ({
      duration: 1,
      delay: -(GRID - 1 - row) * 0.12,
      lo: 0.2
    })
  },
  downloading: {
    blink: (_i, row) => ({ duration: 1, delay: -row * 0.12, lo: 0.2 })
  },
  listening: {
    blink: (_i, _row, col) => ({
      duration: 0.7 + hash(col, 4, 500),
      delay: -hash(col, 5, 900),
      lo: 0.25
    })
  },
  speaking: {
    blink: (_i, _row, col) => ({
      duration: 0.4 + hash(col, 6, 350),
      delay: -hash(col, 7, 700),
      lo: 0.2
    })
  },
  recording: {
    color: "text-destructive",
    glyph: RECORD,
    dim: 0.12,
    blink: () => ({ duration: 1.4, delay: 0, lo: 0.3 })
  },
  success: { color: "text-success", glyph: CHECK },
  error: {
    color: "text-destructive",
    glyph: CROSS,
    blink: () => ({ duration: 1.1, delay: 0, lo: 0.4 })
  },
  warning: {
    color: "text-warning",
    glyph: BANG,
    blink: () => ({ duration: 1.6, delay: 0, lo: 0.45 })
  },
  info: { color: "text-primary", glyph: INFO },
  paused: { color: "text-muted-foreground", glyph: PAUSE },
  stopped: { color: "text-muted-foreground", glyph: STOP },
  offline: { color: "text-muted-foreground", glyph: OFFLINE }
};
function getDotMatrixPattern(state) {
  const config = STATES[state];
  return {
    color: config.color,
    dots: DOT_INDEXES.map((index) => {
      const row = Math.floor(index / GRID);
      const column = index % GRID;
      const isOn = !config.glyph || config.glyph.has(index);
      return {
        index,
        x: 2 + column * 4,
        y: 2 + row * 4,
        opacity: isOn ? config.base ?? 1 : config.dim ?? 0.15,
        blink: isOn ? config.blink?.(index, row, column) : undefined
      };
    })
  };
}

// src/components/assistant-ui/elements/DotMatrix.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function DotMatrixDot({ dot, isReducedMotion }) {
  const reference = useRef(null);
  useLayoutEffect(() => {
    if (!reference.current || !dot.blink || isReducedMotion)
      return;
    const animation = reference.current.animate([{ opacity: dot.opacity }, { opacity: dot.blink.lo }, { opacity: dot.opacity }], {
      duration: dot.blink.duration * 1000,
      delay: dot.blink.delay * 1000,
      iterations: Infinity,
      easing: "ease-in-out"
    });
    return () => animation.cancel();
  }, [dot, isReducedMotion]);
  return /* @__PURE__ */ jsx("circle", {
    ref: reference,
    cx: dot.x,
    cy: dot.y,
    r: 1.3,
    opacity: dot.opacity
  });
}
function DotMatrix2({ state = "loading", label, ...props }) {
  const pattern = useMemo(() => getDotMatrixPattern(state), [state]);
  const isReducedMotion = usePrefersReducedMotion();
  return /* @__PURE__ */ jsxs("span", {
    "data-testid": "DotMatrix",
    "data-state": state,
    role: "status",
    className: cn2("inline-block size-4 shrink-0", pattern.color),
    ...props,
    children: [
      /* @__PURE__ */ jsx("span", {
        className: "sr-only",
        children: label ?? state
      }),
      /* @__PURE__ */ jsx("svg", {
        "aria-hidden": "true",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        className: "size-full",
        children: pattern.dots.map((dot) => /* @__PURE__ */ jsx(DotMatrixDot, {
          dot,
          isReducedMotion
        }, dot.index))
      })
    ]
  });
}

export { DotMatrix2 };
