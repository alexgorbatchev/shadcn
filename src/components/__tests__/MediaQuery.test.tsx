import type { ReactElement } from "react";
import { afterEach, expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { page } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useReducedMotion } from "../../hooks/useReducedMotion";

function Status(): ReactElement {
  const isWide = useMediaQuery("(min-width: 700px)");
  const isReduced = useReducedMotion();
  return (
    <output>
      {isWide ? "wide" : "narrow"}, {isReduced ? "still" : "animated"}
    </output>
  );
}

afterEach(() => vi.unstubAllGlobals());

test("a media query follows the window", async () => {
  await page.viewport(800, 600);
  const screen = await render(<Status />);
  await expect.element(screen.getByRole("status")).toHaveTextContent("wide, animated");
  await page.viewport(400, 600);
  await expect.element(screen.getByRole("status")).toHaveTextContent("narrow, animated");
});

test("reduced motion follows the user's preference", async () => {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query === "(prefers-reduced-motion: reduce)",
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  const screen = await render(<Status />);
  await expect.element(screen.getByRole("status")).toHaveTextContent("narrow, still");
});

test("a query matches nothing where the environment has no matchMedia", async () => {
  const { matchMedia } = window;
  Reflect.deleteProperty(window, "matchMedia");
  try {
    const screen = await render(<Status />);
    await expect.element(screen.getByRole("status")).toHaveTextContent("narrow, animated");
  } finally {
    window.matchMedia = matchMedia;
  }
});
