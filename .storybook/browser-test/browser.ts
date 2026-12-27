import { queryAllByLabelText, queryAllByRole, queryAllByTestId, queryAllByText } from "@testing-library/dom";
import type { IBrowserCommands } from "./commands.ts";

type RpcFn = (method: string, ...args: unknown[]) => Promise<unknown>;

declare global {
  interface Window {
    __bunRpc: RpcFn;
  }
}

export type LocatorStep =
  | { type: "role"; role: string; options?: Record<string, unknown> }
  | { type: "text"; text: string | { __re: string; flags: string }; options?: Record<string, unknown> }
  | { type: "label"; text: string | { __re: string; flags: string }; options?: Record<string, unknown> }
  | { type: "testid"; id: string }
  | { type: "css"; selector: string }
  | { type: "nth"; index: number }
  | { type: "first" }
  | { type: "last" }
  | { type: "filter"; options: Record<string, unknown> };

function serializeMatcher(v: unknown): unknown {
  if (v instanceof RegExp) return { __re: v.source, flags: v.flags };
  if (v && typeof v === "object" && !Array.isArray(v)) {
    const out: Record<string, unknown> = {};
    for (const [k, val] of Object.entries(v)) out[k] = serializeMatcher(val);
    return out;
  }
  return v;
}

function reviveMatcher(v: unknown): unknown {
  if (v && typeof v === "object" && "__re" in (v as Record<string, unknown>)) {
    const r = v as { __re: string; flags: string };
    return new RegExp(r.__re, r.flags);
  }
  if (v && typeof v === "object" && !Array.isArray(v)) {
    const out: Record<string, unknown> = {};
    for (const [k, val] of Object.entries(v)) out[k] = reviveMatcher(val);
    return out;
  }
  return v;
}

let tagSeq = 0;
function tagElement(el: Element): string {
  const existing = el.getAttribute("data-bun-ref");
  if (existing) return `[data-bun-ref="${existing}"]`;
  const id = `el-${++tagSeq}`;
  el.setAttribute("data-bun-ref", id);
  return `[data-bun-ref="${id}"]`;
}

export class Locator {
  constructor(public readonly steps: LocatorStep[]) {}

  private next(step: LocatorStep): Locator {
    return new Locator([...this.steps, step]);
  }

  getByRole(role: string, options?: Record<string, unknown>) {
    return this.next({ type: "role", role, options: serializeMatcher(options) as Record<string, unknown> | undefined });
  }
  getByText(text: string | RegExp, options?: Record<string, unknown>) {
    return this.next({
      type: "text",
      text: serializeMatcher(text) as string | { __re: string; flags: string },
      options,
    });
  }
  getByLabelText(text: string | RegExp, options?: Record<string, unknown>) {
    return this.next({
      type: "label",
      text: serializeMatcher(text) as string | { __re: string; flags: string },
      options,
    });
  }
  getByTestId(id: string) {
    return this.next({ type: "testid", id });
  }
  locator(selector: string) {
    return this.next({ type: "css", selector });
  }
  nth(index: number) {
    return this.next({ type: "nth", index });
  }
  first() {
    return this.next({ type: "first" });
  }
  last() {
    return this.next({ type: "last" });
  }
  filter(options: Record<string, unknown>) {
    return this.next({ type: "filter", options: serializeMatcher(options) as Record<string, unknown> });
  }

  element(): HTMLElement | SVGElement {
    const el = this.syncQueryAll()[0];
    if (!el) throw new Error(`Locator did not match any element: ${JSON.stringify(this.steps)}`);
    return el as HTMLElement | SVGElement;
  }

  elements(): (HTMLElement | SVGElement)[] {
    return this.syncQueryAll() as (HTMLElement | SVGElement)[];
  }

  async query(): Promise<Element | null> {
    const sync = this.syncQueryAll()[0];
    if (sync) return sync;
    const token = (await window.__bunRpc("tagLocator", this.steps)) as string | null;
    if (!token) return null;
    const el = document.querySelector(`[data-bun-loc="${token}"]`);
    el?.removeAttribute("data-bun-loc");
    return el;
  }

  private syncQueryAll(root: ParentNode = document): Element[] {
    let nodes: Element[] = [];
    for (let i = 0; i < this.steps.length; i++) {
      const step = this.steps[i]!;
      const roots: HTMLElement[] =
        i === 0 ? [root === document ? document.body : (root as HTMLElement)] : (nodes as HTMLElement[]);
      if (step.type === "testid") {
        nodes = roots.flatMap((r) => queryAllByTestId(r, step.id));
      } else if (step.type === "css") {
        nodes = roots.flatMap((r) => [...r.querySelectorAll(step.selector)]);
      } else if (step.type === "role") {
        const rawOpts = reviveMatcher(step.options) as Record<string, unknown> | undefined;
        const opts = rawOpts && "includeHidden" in rawOpts ? { ...rawOpts, hidden: rawOpts.includeHidden } : rawOpts;
        nodes = roots.flatMap((r) => queryAllByRole(r, step.role, opts as never));
        if (nodes.length === 0 && rawOpts?.includeHidden) {
          const nameMatcher = rawOpts.name as string | RegExp | undefined;
          const selector = step.role === "button" ? 'button,[role="button"]' : `[role="${step.role}"]`;
          nodes = roots.flatMap((r) =>
            [...r.querySelectorAll(selector)].filter((el) => {
              if (!nameMatcher) return true;
              const label = (el.getAttribute("aria-label") || el.textContent || "").trim();
              return typeof nameMatcher === "string"
                ? label === nameMatcher || label.includes(nameMatcher)
                : nameMatcher.test(label);
            }),
          );
        }
      } else if (step.type === "text") {
        const text = reviveMatcher(step.text) as string | RegExp;
        nodes = roots.flatMap((r) => queryAllByText(r, text, step.options as never));
      } else if (step.type === "label") {
        const text = reviveMatcher(step.text) as string | RegExp;
        nodes = roots.flatMap((r) => queryAllByLabelText(r, text, step.options as never));
      } else if (step.type === "first") {
        nodes = nodes.length ? [nodes[0]!] : [];
      } else if (step.type === "last") {
        nodes = nodes.length ? [nodes[nodes.length - 1]!] : [];
      } else if (step.type === "nth") {
        nodes = nodes[step.index] ? [nodes[step.index]!] : [];
      } else if (step.type === "filter") {
        const opts = reviveMatcher(step.options) as { hasText?: string | RegExp } | undefined;
        if (opts?.hasText !== undefined) {
          const matcher = opts.hasText;
          nodes = nodes.filter((el) => {
            const text = el.textContent ?? "";
            return typeof matcher === "string" ? text.includes(matcher) : matcher.test(text);
          });
        }
      } else {
        return [];
      }
    }
    return nodes;
  }

  async click(options?: Record<string, unknown>) {
    await window.__bunRpc("locatorClick", this.steps, options);
    await new Promise((r) => setTimeout(r, 20));
  }
  async dblClick(options?: Record<string, unknown>) {
    await window.__bunRpc("locatorDblClick", this.steps, options);
  }
  async hover(options?: Record<string, unknown>) {
    await window.__bunRpc("locatorHover", this.steps, options);
  }
  async fill(value: string, options?: Record<string, unknown>) {
    await window.__bunRpc("locatorFill", this.steps, value, options);
  }
  async clear() {
    await window.__bunRpc("locatorFill", this.steps, "");
  }
  async dropTo(target: Locator | Element, options?: Record<string, unknown>) {
    await window.__bunRpc("dragAndDrop", this.steps, toSteps(target), options);
  }
  async screenshot(options: { base64: true; [key: string]: unknown }): Promise<{ base64: string; path: string }>;
  async screenshot(options?: Record<string, unknown>): Promise<string>;
  async screenshot(options?: Record<string, unknown>): Promise<string | { base64: string; path: string }> {
    return (await window.__bunRpc("locatorScreenshot", this.steps, options)) as
      | string
      | { base64: string; path: string };
  }
}

function toSteps(target: Locator | Element): LocatorStep[] {
  if (target instanceof Locator) return target.steps;
  return [{ type: "css", selector: tagElement(target) }];
}

export const page = {
  getByRole: (role: string, options?: Record<string, unknown>) => new Locator([]).getByRole(role, options),
  getByText: (text: string | RegExp, options?: Record<string, unknown>) => new Locator([]).getByText(text, options),
  getByLabelText: (text: string | RegExp, options?: Record<string, unknown>) =>
    new Locator([]).getByLabelText(text, options),
  getByTestId: (id: string) => new Locator([]).getByTestId(id),
  elementLocator: (el: Element) => new Locator([{ type: "css", selector: tagElement(el) }]),
  viewport: async (width: number, height: number) => {
    await window.__bunRpc("viewport", width, height);
  },
  screenshot: (async (options?: Record<string, unknown>) => {
    if (options && "element" in options && options.element) {
      const { element, ...rest } = options;
      return (await window.__bunRpc("locatorScreenshot", toSteps(element as Locator | Element), rest)) as
        | string
        | { base64: string; path: string };
    }
    return (await window.__bunRpc("screenshot", options)) as string | { base64: string; path: string };
  }) as {
    (options: { base64: true; [key: string]: unknown }): Promise<{ base64: string; path: string }>;
    (options?: Record<string, unknown>): Promise<string>;
  },
};

export const userEvent = {
  click: async (target: Locator | Element, options?: Record<string, unknown>) => {
    await window.__bunRpc("locatorClick", toSteps(target), options);
    await new Promise((r) => requestAnimationFrame(r));
  },
  dblClick: async (target: Locator | Element, options?: Record<string, unknown>) => {
    await window.__bunRpc("locatorDblClick", toSteps(target), options);
  },
  hover: async (target: Locator | Element, options?: Record<string, unknown>) => {
    await window.__bunRpc("locatorHover", toSteps(target), options);
  },
  fill: async (target: Locator | Element, value: string, options?: Record<string, unknown>) => {
    await window.__bunRpc("locatorFill", toSteps(target), value, options);
  },
  type: async (target: Locator | Element, text: string) => {
    await window.__bunRpc("locatorType", toSteps(target), text);
  },
  clear: async (target: Locator | Element) => {
    await window.__bunRpc("locatorFill", toSteps(target), "");
  },
  keyboard: async (keys: string) => {
    await window.__bunRpc("keyboard", keys);
  },
  tab: async (options?: { shift?: boolean }) => {
    await window.__bunRpc("tab", options);
  },
  dragAndDrop: async (src: Locator | Element, dst: Locator | Element, options?: Record<string, unknown>) => {
    await window.__bunRpc("dragAndDrop", toSteps(src), toSteps(dst), options);
  },
  upload: async (target: Locator | Element, files: File | File[] | string | string[]) => {
    const list = Array.isArray(files) ? files : [files];
    const serialized = await Promise.all(
      list.map(async (item) => {
        if (typeof item === "string") return { path: item };
        const buf = new Uint8Array(await item.arrayBuffer());
        let bin = "";
        for (const byte of buf) bin += String.fromCharCode(byte);
        return { name: item.name, mimeType: item.type || "application/octet-stream", base64: btoa(bin) };
      }),
    );
    await window.__bunRpc("locatorUpload", toSteps(target), serialized);
  },
};

export const commands: IBrowserCommands = new Proxy({} as IBrowserCommands, {
  get(_target, name: string) {
    return async (...args: unknown[]) => window.__bunRpc("command", name, args);
  },
});

export function cdp() {
  return {
    send: (method: string, params?: Record<string, unknown>) => window.__bunRpc("cdp", method, params),
  };
}
