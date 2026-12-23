import { matchesKeyboardEvent, type ParsedHotkeyChord } from "@tanstack/hotkeys";
import { SEQUENCE_TIMEOUT_MS } from "./constants.js";
import { getFocusPath } from "./getFocusPath.js";
import { isKeyKept } from "./isKeyKept.js";
import type { ShortcutPlatform } from "./types.js";

/** One shortcut of one command, in the order commands are asked. */
export interface IKeyBinding {
  steps: readonly ParsedHotkeyChord[];
  area: Element | null;
  inText: boolean;
  repeat: boolean;
  /** Whether the app leaves this key press to the page. */
  isTaken: (event: KeyboardEvent) => boolean;
  /** Whether the command is offered now, even if it would refuse. */
  isOffered: () => boolean;
  /** Runs the command and returns what to do when a held key comes up. */
  run: () => (() => void) | undefined;
}

interface IKeyListenerOptions {
  target: Window;
  platform: ShortcutPlatform;
  getBindings: (path: readonly Element[]) => readonly IKeyBinding[];
}

interface IPendingSequence {
  /** The bindings the keys so far belong to. */
  bindings: readonly IKeyBinding[];
  position: number;
  at: number;
}

interface IHeldKey {
  step: ParsedHotkeyChord;
  code: string;
  release: () => void;
}

const MODIFIER_KEYS = new Set(["Alt", "AltGraph", "Control", "Meta", "Shift"]);

/**
 * A radio button or checkbox cancels every Enter so it never submits its form. It has no use for one with Control or
 * Command, so that is not a sign that it handled the key.
 */
function isChordOnChoice(event: KeyboardEvent, path: readonly Element[]): boolean {
  return (event.ctrlKey || event.metaKey) && Boolean(path[0]?.closest("[role='radio'], [role='checkbox']"));
}

function isSameSequence(left: IKeyBinding, right: IKeyBinding): boolean {
  return JSON.stringify(left.steps) === JSON.stringify(right.steps);
}

/** Runs the shortcuts pressed in a window, and returns the function that stops. */
export function createKeyListener({ target, platform, getBindings }: IKeyListenerOptions): () => void {
  let pending: IPendingSequence | undefined;
  const held = new Map<string, IHeldKey>();

  const releaseAll = (): void => {
    const keys = [...held.values()];
    held.clear();
    pending = undefined;
    for (const key of keys) key.release();
  };

  const onKeyDown = (event: KeyboardEvent): void => {
    // Safari ends a composition before the Enter that commits it, and only the key code still says so.
    if (event.isComposing || event.keyCode === 229 || MODIFIER_KEYS.has(event.key)) return;
    const path = getFocusPath(event.composedPath()[0]);
    if (event.defaultPrevented && !isChordOnChoice(event, path)) {
      pending = undefined;
      return;
    }
    const previous = pending && event.timeStamp - pending.at <= SEQUENCE_TIMEOUT_MS ? pending : undefined;
    if (!event.repeat) pending = undefined;

    const matching = (position: number, candidates: readonly IKeyBinding[]): readonly IKeyBinding[] =>
      candidates.filter((binding) => {
        const step = binding.steps[position];
        return (
          step !== undefined &&
          matchesKeyboardEvent(event, step, platform) &&
          !isKeyKept({ path, document: target.document, step, area: binding.area, inText: binding.inText, platform }) &&
          !binding.isTaken(event) &&
          binding.isOffered()
        );
      });

    const press = (matches: readonly IKeyBinding[], position: number): boolean => {
      const [binding] = matches;
      if (!binding) return false;
      event.preventDefault();
      if (event.repeat && !(binding.repeat && binding.steps.length === 1)) return true;
      if (binding.steps.length > position + 1) {
        pending = { bindings: matches, position: position + 1, at: event.timeStamp };
        return true;
      }
      const release = binding.run();
      const step = binding.steps[position];
      if (release && step) {
        held.get(event.code)?.release();
        held.set(event.code, { step, code: event.code, release });
      }
      return true;
    };

    const bindings = getBindings(path);
    if (previous && !event.repeat) {
      // The layers may have changed since the first key, so the sequences are looked up again.
      const continued = bindings.filter((binding) =>
        previous.bindings.some((candidate) => isSameSequence(candidate, binding)),
      );
      if (press(matching(previous.position, continued), previous.position)) return;
    }
    press(matching(0, bindings), 0);
  };

  const onKeyUp = (event: KeyboardEvent): void => {
    for (const [code, key] of held) {
      // macOS sends no keyup for a key released while Command is down, so releasing Command ends it.
      const isModifierUp =
        (event.key === "Meta" && key.step.meta) ||
        (event.key === "Control" && key.step.ctrl) ||
        (event.key === "Alt" && key.step.alt);
      if (key.code !== event.code && !isModifierUp) continue;
      held.delete(code);
      key.release();
    }
  };

  const onVisibilityChange = (): void => {
    if (target.document.hidden) releaseAll();
  };

  target.addEventListener("keydown", onKeyDown);
  target.addEventListener("keyup", onKeyUp, true);
  target.addEventListener("blur", releaseAll);
  target.document.addEventListener("visibilitychange", onVisibilityChange);
  return () => {
    releaseAll();
    target.removeEventListener("keydown", onKeyDown);
    target.removeEventListener("keyup", onKeyUp, true);
    target.removeEventListener("blur", releaseAll);
    target.document.removeEventListener("visibilitychange", onVisibilityChange);
  };
}
