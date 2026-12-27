import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import type { RefObject } from "react";
import { afterEach, describe, expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { useFitInComposer } from "../useFitInComposer.js";

interface IAlignmentProps {
  align: "start" | "end";
}
afterEach(cleanup);

describe("useFitInComposer", () => {
  test("fits a menu when its composer appears and follows container resizing", async () => {
    const bounds = document.createElement("div");
    bounds.dataset.slot = "composer";
    Object.assign(bounds.style, {
      display: "none",
      position: "fixed",
      left: "24px",
      top: "24px",
      width: "200px",
      height: "40px",
    });
    const menu = document.createElement("div");
    Object.assign(menu.style, { position: "absolute", left: "-40px", width: "140px", height: "20px" });
    bounds.append(menu);
    document.body.append(bounds);
    const menuRef: RefObject<HTMLDivElement | null> = { current: menu };
    try {
      const { result } = renderHook(() => useFitInComposer(menuRef, menuRef, "start"));
      expect(result.current).toBeNull();
      bounds.style.display = "block";
      await waitFor(() => expect(result.current).toMatchObject({ shift: 40, maxWidth: 200, side: "bottom" }));
      await act(async () => {
        const resized = new Promise<void>((resolve) => {
          const observer = new ResizeObserver(() => {
            observer.disconnect();
            resolve();
          });
          observer.observe(bounds);
        });
        bounds.style.width = "300px";
        await resized;
      });
      expect(result.current).toMatchObject({ shift: 40, maxWidth: 300 });
    } finally {
      cleanup();
      bounds.remove();
    }
  });

  test("remeasures a menu when its alignment changes", () => {
    const bounds = document.createElement("div");
    bounds.dataset.slot = "composer";
    Object.assign(bounds.style, { position: "fixed", left: "24px", top: "24px", width: "200px", height: "40px" });
    const menu = document.createElement("div");
    Object.assign(menu.style, { position: "absolute", left: "0px", width: "140px", height: "20px" });
    bounds.append(menu);
    document.body.append(bounds);
    const menuRef: RefObject<HTMLDivElement | null> = { current: menu };
    const initialProps: IAlignmentProps = { align: "start" };
    try {
      const { result, rerender } = renderHook(
        ({ align }: IAlignmentProps) => useFitInComposer(menuRef, menuRef, align),
        {
          initialProps,
        },
      );
      expect(result.current).toMatchObject({ shift: 0, maxWidth: 200, side: "bottom" });
      menu.style.left = "150px";
      rerender({ align: "end" });
      expect(result.current).toMatchObject({ shift: -90, maxWidth: 200 });
    } finally {
      cleanup();
      bounds.remove();
    }
  });
});
