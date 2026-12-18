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

test("wraps standalone text runs when hasSiblingElement is set", () => {
  const single = wrapControlText("  Share  ", { hasSiblingElement: true });
  expect(isValidElement(single)).toBe(true);
  if (isValidElement<{ "data-slot": string; children: unknown }>(single)) {
    expect(single.props["data-slot"]).toBe("control-label");
    expect(single.props.children).toBe("Share");
  }

  const num = wrapControlText(7, { hasSiblingElement: true });
  expect(isValidElement(num)).toBe(true);
  if (isValidElement<{ "data-slot": string; children: unknown }>(num)) {
    expect(num.props.children).toBe("7");
  }

  expect(wrapControlText("   ", { hasSiblingElement: true })).toBe("   ");

  const el = createElement("span", null, "Already wrapped");
  expect(wrapControlText(el, { hasSiblingElement: true })).toBe(el);

  const textArray = wrapControlText(["Count ", 4], { hasSiblingElement: true });
  expect(Array.isArray(textArray)).toBe(true);
  if (Array.isArray(textArray)) {
    expect(textArray).toHaveLength(1);
    expect(isValidElement(textArray[0])).toBe(true);
  }
});

test("wraps text runs with truncate while preserving sibling icons when truncate is set", () => {
  const single = wrapControlText("  Long label  ", { truncate: true });
  expect(isValidElement(single)).toBe(true);
  if (isValidElement<{ "data-slot": string; className: string; children: unknown }>(single)) {
    expect(single.props["data-slot"]).toBe("control-label");
    expect(single.props.className).toBe("min-w-0 truncate");
    expect(single.props.children).toBe("Long label");
  }

  const icon = createElement("svg", { key: "icon" });
  const mixed = wrapControlText([icon, " Today Library "], { truncate: true });
  expect(Array.isArray(mixed)).toBe(true);
  if (Array.isArray(mixed)) {
    expect(mixed).toHaveLength(2);
    expect(mixed[0]).toBe(icon);
    const label = mixed[1];
    expect(isValidElement(label)).toBe(true);
    if (isValidElement<{ "data-slot": string; className: string; children: unknown }>(label)) {
      expect(label.props["data-slot"]).toBe("control-label");
      expect(label.props.className).toBe("min-w-0 truncate");
      expect(label.props.children).toBe("Today Library");
    }
  }

  const customEl = createElement("span", null, "Custom");
  const wrappedEl = wrapControlText(customEl, { truncate: true });
  expect(isValidElement(wrappedEl)).toBe(true);
  if (isValidElement<{ className: string; children: unknown }>(wrappedEl)) {
    expect(wrappedEl.props.className).toBe("min-w-0 truncate");
    expect(wrappedEl.props.children).toBe(customEl);
  }

  const iconOnly = [icon];
  const wrappedIconOnly = wrapControlText(iconOnly, { truncate: true });
  expect(isValidElement(wrappedIconOnly)).toBe(true);
  if (isValidElement<{ className: string; children: unknown }>(wrappedIconOnly)) {
    expect(wrappedIconOnly.props.className).toBe("min-w-0 truncate");
    expect(wrappedIconOnly.props.children).toBe(iconOnly);
  }
});
