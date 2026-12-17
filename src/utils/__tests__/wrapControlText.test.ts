import { createElement, isValidElement } from "react";
import { expect, test } from "vitest";
import { wrapControlText } from "../wrapControlText.js";

test("leaves text-only, null, single-element, and element-only children unchanged", () => {
  expect(wrapControlText("Save")).toBe("Save");
  expect(wrapControlText(42)).toBe(42);
  expect(wrapControlText(null)).toBeNull();
  expect(wrapControlText(undefined)).toBeUndefined();

  const textArray = ["Tasks ", 3];
  expect(wrapControlText(textArray)).toBe(textArray);

  const el = createElement("span", null, "Label");
  expect(wrapControlText(el)).toBe(el);

  const arr = [createElement("svg", { key: "icon" }), createElement("span", { key: "label" }, "Label")];
  expect(wrapControlText(arr)).toBe(arr);

  const iconWithSpaces = [createElement("svg", { key: "icon" }), "   "];
  expect(wrapControlText(iconWithSpaces)).toBe(iconWithSpaces);
});

test("wraps and coalesces bare text runs when mixed with elements such as icons", () => {
  const icon = createElement("svg", { key: "icon" });
  const wrapped = wrapControlText([icon, "   ", "Tasks ", 3, " "]);
  expect(Array.isArray(wrapped)).toBe(true);
  if (Array.isArray(wrapped)) {
    expect(wrapped).toHaveLength(2);
    expect(wrapped[0]).toBe(icon);
    const label = wrapped[1];
    expect(isValidElement(label)).toBe(true);
    if (isValidElement<{ "data-slot": string; children: unknown }>(label)) {
      expect(label.props["data-slot"]).toBe("control-label");
      expect(label.props.children).toBe("Tasks 3");
    }
  }
});
