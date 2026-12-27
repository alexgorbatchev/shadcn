import type { ReactElement } from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { Locator } from "./browser.ts";

async function withAct(fn: () => void | Promise<void>) {
  const g = globalThis as Record<string, unknown>;
  const prev = g.IS_REACT_ACT_ENVIRONMENT;
  g.IS_REACT_ACT_ENVIRONMENT = true;
  try {
    await act(async () => {
      await fn();
    });
  } finally {
    g.IS_REACT_ACT_ENVIRONMENT = prev;
  }
}

const mounted = new Set<{ root: Root; container: HTMLDivElement }>();
let rootSeq = 0;

export async function render(ui: ReactElement) {
  const container = document.createElement("div");
  const id = `bun-root-${++rootSeq}`;
  container.setAttribute("data-bun-root", id);
  document.body.appendChild(container);
  const root = createRoot(container);
  const entry = { root, container };
  mounted.add(entry);
  await withAct(() => {
    root.render(ui);
  });
  const base = new Locator([]);
  return {
    container,
    baseElement: document.body,
    getByRole: (role: string, options?: Record<string, unknown>) => base.getByRole(role, options),
    getByText: (text: string | RegExp, options?: Record<string, unknown>) => base.getByText(text, options),
    getByLabelText: (text: string | RegExp, options?: Record<string, unknown>) => base.getByLabelText(text, options),
    getByTestId: (testId: string) => base.getByTestId(testId),
    locator: (selector: string) => base.locator(selector),
    async rerender(nextUi: ReactElement) {
      await withAct(() => {
        root.render(nextUi);
      });
    },
    async unmount() {
      if (!mounted.has(entry)) return;
      mounted.delete(entry);
      await withAct(() => {
        root.unmount();
      });
      container.remove();
    },
  };
}

export async function cleanup() {
  for (const entry of Array.from(mounted)) {
    mounted.delete(entry);
    await withAct(() => {
      entry.root.unmount();
    });
    entry.container.remove();
  }
}
