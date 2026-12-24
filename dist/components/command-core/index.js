import {
  parseShortcut,
  flattenEntries,
  formatShortcut2,
  rankEntries2
} from "../../chunk-3ys6d5wj.js";
import {
  SEQUENCE_TIMEOUT_MS,
  isCharacterStep,
  isCharacterShortcut2,
  isReservedShortcut2,
  recordShortcut2
} from "../../chunk-13exzzb0.js";
import {
  createPaletteModel2
} from "../../chunk-16r83avq.js";

// src/components/command-core/createCommands.ts
import { detectPlatform } from "@tanstack/hotkeys";

// src/components/command-core/createKeyListener.ts
import { matchesKeyboardEvent } from "@tanstack/hotkeys";

// src/components/command-core/getFocusPath.ts
function isElement(target) {
  return "closest" in target;
}
function isShadowRoot(node) {
  return "host" in node;
}
function getParent(element) {
  if (element.parentElement)
    return element.parentElement;
  const root = element.getRootNode();
  return isShadowRoot(root) ? root.host : null;
}
function getFocusPath(target) {
  const path = [];
  let element = target && isElement(target) ? target : null;
  while (element) {
    path.push(element);
    element = getParent(element);
  }
  return path;
}

// src/components/command-core/isKeyKept.ts
var DIALOG = "[role='dialog']:not([aria-modal='false']), [role='alertdialog']:not([aria-modal='false']), dialog[open]";
var OVERLAY = `${DIALOG}, [role='menu']`;
var TEXT_FIELD = "textarea, input:not([type='button'], [type='checkbox'], [type='color'], [type='file'], [type='image'], [type='radio'], [type='range'], [type='reset'], [type='submit']), [contenteditable]:not([contenteditable='false']), [role='textbox'], [role='searchbox']";
var ACTIVATED = "button, a[href], summary, input, [role='button'], [role='link'], [role='checkbox'], [role='radio'], [role='switch'], [role='tab']";
var NAVIGATED = "input[type='radio'], input[type='range'], [role='radio'], [role='slider'], [role='tab'], [role='toolbar'], [role='menubar'], [role='separator'][tabindex]";
var LIST = "select, [role='listbox'], [role='combobox'], [role='grid'], [role='treegrid'], [role='tree']";
var NAVIGATION_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "Home",
  "End",
  "PageUp",
  "PageDown"
]);
var ACTIVATION_KEYS = new Set(["Enter", "Space"]);
var EDITING_KEYS = new Set([...NAVIGATION_KEYS, "Backspace", "Delete"]);
var CLIPBOARD_KEYS = new Set(["A", "C", "V", "X", "Y", "Z"]);
var MAC_CONTROL_KEYS = new Set(["A", "B", "D", "E", "F", "H", "K", "N", "O", "P", "T", "V", "Y"]);
function getKeyName(step) {
  return step.key ?? step.code.replace(/^(Key|Digit)/, "");
}
function isTextKey(step, platform) {
  const name = getKeyName(step);
  if (/^F\d+$/.test(name))
    return false;
  if (EDITING_KEYS.has(name))
    return true;
  if (step.meta && step.ctrl)
    return false;
  if (platform === "mac" ? step.meta : step.ctrl)
    return !step.alt && CLIPBOARD_KEYS.has(name);
  if (platform === "mac" && step.ctrl)
    return !step.alt && MAC_CONTROL_KEYS.has(name);
  return !step.meta && (platform === "mac" || !step.alt);
}
function isNonModal(element) {
  if (element.localName !== "dialog")
    return false;
  try {
    return !element.matches(":modal");
  } catch {
    return false;
  }
}
function isOpen(element) {
  return !element.hasAttribute("data-closed") && !element.closest("[hidden], [inert], [aria-hidden='true']");
}
function findOverlay({ path, document }) {
  const around = path.find((element) => element.matches(OVERLAY) && !isNonModal(element));
  if (around)
    return around;
  const isFocusLost = path.every((element) => element === document.body || element === document.documentElement);
  return isFocusLost ? [...document.querySelectorAll(DIALOG)].filter((dialog) => isOpen(dialog) && !isNonModal(dialog)).at(-1) : undefined;
}
function isKeyKept({ path, document, step, area, inText, platform }) {
  const isOwn = (element) => area !== null && element.contains(area);
  const overlay = findOverlay({ path, document });
  if (overlay && !isOwn(overlay))
    return true;
  if (path.some((element) => element.matches(TEXT_FIELD)))
    return !inText && isTextKey(step, platform);
  if (step.ctrl || step.alt || step.meta)
    return false;
  const name = getKeyName(step);
  const isActivation = ACTIVATION_KEYS.has(name);
  const isNavigation = NAVIGATION_KEYS.has(name);
  return path.some((element) => !isOwn(element) && (isActivation && element.matches(ACTIVATED) || isNavigation && element.matches(NAVIGATED) || (isActivation || isNavigation || isCharacterStep(step)) && element.matches(LIST)));
}

// src/components/command-core/createKeyListener.ts
var MODIFIER_KEYS = new Set(["Alt", "AltGraph", "Control", "Meta", "Shift"]);
function isChordOnChoice(event, path) {
  return (event.ctrlKey || event.metaKey) && Boolean(path[0]?.closest("[role='radio'], [role='checkbox']"));
}
function isSameSequence(left, right) {
  return JSON.stringify(left.steps) === JSON.stringify(right.steps);
}
function createKeyListener({ target, platform, getBindings }) {
  let pending;
  const held = new Map;
  const releaseAll = () => {
    const keys = [...held.values()];
    held.clear();
    pending = undefined;
    for (const key of keys)
      key.release();
  };
  const onKeyDown = (event) => {
    if (event.isComposing || event.keyCode === 229 || MODIFIER_KEYS.has(event.key))
      return;
    const path = getFocusPath(event.composedPath()[0]);
    if (event.defaultPrevented && !isChordOnChoice(event, path)) {
      pending = undefined;
      return;
    }
    const previous = pending && event.timeStamp - pending.at <= SEQUENCE_TIMEOUT_MS ? pending : undefined;
    if (!event.repeat)
      pending = undefined;
    const matching = (position, candidates) => candidates.filter((binding) => {
      const step = binding.steps[position];
      return step !== undefined && matchesKeyboardEvent(event, step, platform) && !isKeyKept({ path, document: target.document, step, area: binding.area, inText: binding.inText, platform }) && !binding.isTaken(event) && binding.isOffered();
    });
    const press = (matches, position) => {
      const [binding] = matches;
      if (!binding)
        return false;
      event.preventDefault();
      if (event.repeat && !(binding.repeat && binding.steps.length === 1))
        return true;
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
      const continued = bindings.filter((binding) => previous.bindings.some((candidate) => isSameSequence(candidate, binding)));
      if (press(matching(previous.position, continued), previous.position))
        return;
    }
    press(matching(0, bindings), 0);
  };
  const onKeyUp = (event) => {
    for (const [code, key] of held) {
      const isModifierUp = event.key === "Meta" && key.step.meta || event.key === "Control" && key.step.ctrl || event.key === "Alt" && key.step.alt;
      if (key.code !== event.code && !isModifierUp)
        continue;
      held.delete(code);
      key.release();
    }
  };
  const onVisibilityChange = () => {
    if (target.document.hidden)
      releaseAll();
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

// src/components/command-core/resolveCommand.ts
var NONE = [];
function readText(text, context) {
  return typeof text === "function" ? text(context) : text;
}
function resolveShortcuts(command, { platform, settings, preset }) {
  const defaults = preset?.keymap[command.id] ?? command.shortcuts ?? NONE;
  const current = settings.keymap[command.id] ?? defaults;
  const active = settings.isSingleKeyEnabled ? current : current.filter((shortcut) => !isCharacterShortcut2(shortcut, platform));
  return { defaults, current, active };
}
function resolveCommand(command, context, rules) {
  const availability = command.when?.(context) ?? true;
  if (availability === false)
    return;
  const shortcuts = resolveShortcuts(command, rules);
  return {
    id: command.id,
    label: readText(command.label, context),
    description: command.description === undefined ? undefined : readText(command.description, context),
    group: command.group,
    keywords: command.keywords ?? NONE,
    shortcuts: shortcuts.current,
    activeShortcuts: shortcuts.active,
    defaultShortcuts: shortcuts.defaults,
    disabledReason: typeof availability === "string" ? availability : undefined,
    hiddenFrom: command.hiddenFrom ?? NONE,
    options: command.options?.(context).map((option) => resolveCommand(option, context, rules)).filter((option) => option !== undefined)
  };
}

// src/components/command-core/createCommands.ts
var RECENT_LIMIT = 20;
var NOT_OFFERED = "This command is not available here";
function isFunction(value) {
  return typeof value === "function";
}
function flatten(commands, context) {
  return commands.flatMap((command) => [command, ...flatten(command.options?.(context) ?? [], context)]);
}
function createCommands({
  context: readContext,
  platform = detectPlatform(),
  presets = [],
  settings: savedSettings,
  onSettingsChange,
  isKeyTaken,
  onRun,
  onRefused
}) {
  const layers = new Set;
  const sources = new Set;
  const listeners = new Set;
  const refusalListeners = new Set;
  const choosers = new Set;
  let settings = { keymap: {}, isSingleKeyEnabled: true, ...savedSettings };
  let recents = [];
  let entries = [];
  let hiddenEntries = [];
  let signature = "";
  let isStale = false;
  const getRules = () => ({
    platform,
    settings,
    preset: presets.find((preset) => preset.id === settings.presetId)
  });
  const getOpenLayers = () => {
    const latestFirst = [...layers].reverse();
    const exclusive = latestFirst.findIndex((layer) => layer.isExclusive);
    return exclusive < 0 ? latestFirst : latestFirst.slice(0, exclusive + 1);
  };
  const resolveLayers = (from, context) => {
    const rules = getRules();
    const found = new Map;
    for (const layer of [...from].reverse()) {
      for (const command of layer.read()) {
        const entry = resolveCommand(command, context, rules);
        if (!entry)
          continue;
        found.delete(entry.id);
        found.set(entry.id, entry);
      }
    }
    return [...found.values()];
  };
  const readEntries = () => {
    isStale = false;
    const context = readContext();
    const next = resolveLayers(getOpenLayers(), context);
    const nextHidden = [...layers].some((layer) => layer.isExclusive) ? resolveLayers([...layers].reverse(), context) : [];
    const nextSignature = JSON.stringify([next, nextHidden, settings]);
    if (nextSignature === signature)
      return;
    signature = nextSignature;
    entries = next;
    hiddenEntries = nextHidden;
    for (const listener of listeners)
      listener();
  };
  const refresh = () => {
    isStale = true;
    if (listeners.size > 0)
      readEntries();
  };
  const getEntries = () => {
    if (isStale)
      readEntries();
    return entries;
  };
  const findCommand = (id, context) => {
    let hidden;
    for (const layer of [...layers].reverse()) {
      const command = flatten(layer.read(), context).findLast((candidate) => candidate.id === id);
      if (command && command.when?.(context) !== false)
        return command;
      hidden ??= command;
    }
    return hidden;
  };
  const refuse = (id, label, trigger, reason) => {
    const refusal = { id, label, trigger, reason };
    onRefused?.(refusal);
    for (const listener of refusalListeners)
      listener(refusal);
    return { hasRun: false, reason };
  };
  const runCommand = (command, context, trigger, isFound = false) => {
    const entry = resolveCommand(command, context, getRules());
    if (!entry)
      return refuse(command.id, command.id, trigger, NOT_OFFERED);
    if (entry.disabledReason)
      return refuse(entry.id, entry.label, trigger, entry.disabledReason);
    if (!command.run) {
      const [chooser] = [...choosers].reverse();
      if (!chooser)
        return refuse(entry.id, entry.label, trigger, `Choose one of the options of ${entry.label}`);
      chooser(entry.id);
      return { hasRun: true, value: undefined };
    }
    if (!entry.hiddenFrom.includes("palette"))
      recents = [
        { id: entry.id, found: isFound ? command : undefined },
        ...recents.filter((recent) => recent.id !== entry.id)
      ].slice(0, RECENT_LIMIT);
    onRun?.({ id: entry.id, label: entry.label, trigger });
    return { hasRun: true, value: command.run(context, trigger) };
  };
  const runById = (id, context, trigger) => {
    const command = findCommand(id, context);
    return command ? runCommand(command, context, trigger) : refuse(id, id, trigger, `There is no command named ${id}`);
  };
  const getPlacedCommands = (path, context) => getOpenLayers().map((layer) => {
    const area = layer.getArea?.();
    return { layer, depth: layer.getArea ? area ? path.indexOf(area) : -1 : path.length };
  }).filter(({ depth }) => depth >= 0).sort((left, right) => left.depth - right.depth).flatMap(({ layer }) => [...flatten(layer.read(), context)].reverse().map((command) => ({ command, layer })));
  const getBindings = (path) => {
    const context = readContext();
    const rules = getRules();
    return getPlacedCommands(path, context).flatMap(({ command, layer }) => resolveShortcuts(command, rules).active.map((shortcut) => ({
      steps: parseShortcut(shortcut, platform),
      area: layer.getArea?.() ?? null,
      inText: command.inText ?? false,
      repeat: command.repeat ?? false,
      isTaken: (event) => {
        const entry = isKeyTaken && resolveCommand(command, context, rules);
        return entry ? isKeyTaken(event, entry) : false;
      },
      isOffered: () => command.when?.(context) !== false,
      run: () => {
        const result = runCommand(command, context, "shortcut");
        return command.hold && result.hasRun && isFunction(result.value) ? result.value : undefined;
      }
    })));
  };
  const getLayerPlace = (layer) => layer.getArea ? layer.getArea() : layer.isExclusive ? "exclusive" : "page";
  const findConflicts = (id, shortcut) => {
    const context = readContext();
    const rules = getRules();
    const placed = [...layers].flatMap((layer) => flatten(layer.read(), context).map((command) => ({ command, place: getLayerPlace(layer) })));
    const places = new Set(placed.filter(({ command }) => command.id === id).map(({ place }) => place));
    const read = (value) => formatShortcut2(value, platform).steps.map((step) => step.join("+"));
    const wanted = read(shortcut);
    const conflicts = new Map;
    for (const { command, place } of placed) {
      if (command.id === id || !places.has(place))
        continue;
      const used = resolveShortcuts(command, rules).current.find((candidate) => {
        const steps = read(candidate);
        const length = Math.min(steps.length, wanted.length);
        return length > 0 && steps.slice(0, length).every((step, index) => step === wanted[index]);
      });
      const label = used && resolveCommand({ ...command, when: undefined }, context, rules)?.label;
      if (used && label)
        conflicts.set(command.id, { id: command.id, label, shortcut: used });
    }
    return [...conflicts.values()];
  };
  const capture = () => {
    const context = readContext();
    return {
      context,
      entries: resolveLayers(getOpenLayers(), context),
      recents,
      sources: [...sources],
      describe: (command) => resolveCommand(command, context, getRules()),
      run: (id, trigger = "script") => runById(id, context, trigger),
      runCommand: (command, trigger = "script") => runCommand(command, context, trigger, true)
    };
  };
  return {
    platform,
    presets,
    add(commands, { within, exclusive = false } = {}) {
      const layer = {
        read: typeof commands === "function" ? commands : () => commands,
        getArea: within && (() => (typeof within === "function" ? within() : within) ?? null),
        isExclusive: exclusive
      };
      layers.add(layer);
      refresh();
      return () => {
        if (layers.delete(layer))
          refresh();
      };
    },
    addSource(source) {
      sources.add(source);
      return () => void sources.delete(source);
    },
    addChooser(chooser) {
      choosers.add(chooser);
      return () => void choosers.delete(chooser);
    },
    addRefusalListener(listener) {
      refusalListeners.add(listener);
      return () => void refusalListeners.delete(listener);
    },
    getEntries,
    getEntry: (id) => flattenEntries([...getEntries(), ...hiddenEntries]).find(({ entry }) => entry.id === id)?.entry,
    run: (id, trigger = "script") => runById(id, readContext(), trigger),
    capture,
    refresh,
    subscribe(listener) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    listen: (target) => createKeyListener({ target, platform, getBindings }),
    getSettings: () => settings,
    setSettings(changes) {
      settings = { ...settings, ...changes };
      refresh();
      onSettingsChange?.(settings);
    },
    findConflicts
  };
}
// src/components/command-core/createShortcutStorage.ts
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isStringList(value) {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}
function readKeymap(value) {
  if (!isRecord(value))
    return {};
  return Object.fromEntries(Object.entries(value).flatMap(([id, keys]) => isStringList(keys) ? [[id, keys]] : []));
}
function parseShortcutSettings(saved) {
  if (!saved)
    return {};
  let value;
  try {
    value = JSON.parse(saved);
  } catch {
    return {};
  }
  if (!isRecord(value))
    return {};
  return {
    keymap: readKeymap(value.keymap),
    ...typeof value.isSingleKeyEnabled === "boolean" && { isSingleKeyEnabled: value.isSingleKeyEnabled },
    ...typeof value.presetId === "string" && { presetId: value.presetId }
  };
}
function createShortcutStorage(key) {
  let saved = null;
  try {
    saved = globalThis.localStorage.getItem(key);
  } catch {}
  return {
    settings: parseShortcutSettings(saved),
    onSettingsChange: (settings) => {
      try {
        globalThis.localStorage.setItem(key, JSON.stringify(settings));
      } catch {}
    }
  };
}
export {
  createCommands,
  createPaletteModel2 as createPaletteModel,
  createShortcutStorage,
  formatShortcut2 as formatShortcut,
  isCharacterShortcut2 as isCharacterShortcut,
  isReservedShortcut2 as isReservedShortcut,
  rankEntries2 as rankEntries,
  recordShortcut2 as recordShortcut
};
