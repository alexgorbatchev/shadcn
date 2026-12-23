import { factory_keyEvent } from "./fixtures.js";

export interface IFixtureContext {
  selection: readonly string[];
}

export interface IPressOptions extends KeyboardEventInit {
  type?: "keydown" | "keyup";
  /** The event's own time, in milliseconds. */
  at?: number;
}

/** Sends a key to the focused element, or to one given, and returns the event. */
export function press(
  key: string,
  options: IPressOptions = {},
  target: Element = document.activeElement ?? document.body,
): KeyboardEvent {
  const event = factory_keyEvent(key, options);
  target.dispatchEvent(event);
  return event;
}

/** Puts markup on the page and focuses the element with the `target` ID. */
export function mount(markup: string): HTMLElement {
  document.body.innerHTML = markup;
  const target = document.getElementById("target");
  target?.focus();
  return target ?? document.body;
}

export function getElement(id: string): HTMLElement {
  const element = document.getElementById(id);
  if (!element) throw new TypeError(`No element has the ID ${id}`);
  return element;
}
