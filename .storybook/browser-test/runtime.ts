import FakeTimers from "@sinonjs/fake-timers";
import { computeAccessibleName } from "dom-accessibility-api";

type InstalledClock = ReturnType<typeof FakeTimers.install>;

type Hook = () => unknown | Promise<unknown>;

interface ITestCase {
  name: string;
  fn: (ctx: { skip: () => void }) => unknown | Promise<unknown>;
  beforeEach: Hook[];
  afterEach: Hook[];
}

export interface ITestRunResult {
  name: string;
  ok: boolean;
  skipped?: boolean;
  error?: string;
  durationMs: number;
}

const tests: ITestCase[] = [];
const suiteStack: { name: string; beforeEach: Hook[]; afterEach: Hook[] }[] = [
  { name: "", beforeEach: [], afterEach: [] },
];
let currentFinishedHooks: Hook[] = [];
let softErrors: string[] = [];

function currentSuite() {
  return suiteStack[suiteStack.length - 1]!;
}

function registerDescribe(name: string, fn: () => void): void {
  const parent = currentSuite();
  const next = {
    name: parent.name ? `${parent.name} > ${name}` : name,
    beforeEach: [...parent.beforeEach],
    afterEach: [...parent.afterEach],
  };
  suiteStack.push(next);
  try {
    fn();
  } finally {
    suiteStack.pop();
  }
}

function eachOverload<F extends (...args: never[]) => unknown>(
  register: (label: string, run: () => ReturnType<F>) => void,
) {
  function each<T extends readonly [unknown, ...unknown[]]>(
    cases: readonly T[],
  ): (name: string, fn: (...args: [...T]) => ReturnType<F>, timeout?: number) => void;
  function each<T>(cases: readonly T[]): (name: string, fn: (arg: T) => ReturnType<F>, timeout?: number) => void;
  function each(cases: readonly unknown[]) {
    return (name: string, fn: (...args: unknown[]) => ReturnType<F>, _timeout?: number) => {
      for (const c of cases) {
        const args = Array.isArray(c) ? c : [c];
        let i = 0;
        const label = name.replace(/%[sdjo]/g, () => String(args[i++] ?? ""));
        register(label, () => fn(...args));
      }
    };
  }
  return each;
}

export const describe = Object.assign(registerDescribe, {
  each: eachOverload<() => void>((label, run) => registerDescribe(label, run)),
});

export function beforeEach(fn: Hook): void {
  currentSuite().beforeEach.push(fn);
}

export function afterEach(fn: Hook): void {
  currentSuite().afterEach.push(fn);
}

export function onTestFinished(fn: Hook): void {
  currentFinishedHooks.push(fn);
}

export interface IAssert {
  (condition: unknown, message?: string): asserts condition;
  instanceOf<T>(value: unknown, ctor: abstract new (...args: never[]) => T, message?: string): asserts value is T;
  isDefined<T>(value: T | null | undefined, message?: string): asserts value is T;
}

export const assert: IAssert = Object.assign(
  function assertFn(condition: unknown, message?: string): asserts condition {
    if (!condition) throw new Error(message ?? "Assertion failed");
  },
  {
    instanceOf<T>(value: unknown, ctor: abstract new (...args: never[]) => T, message?: string): asserts value is T {
      if (!(value instanceof ctor)) {
        throw new Error(message ?? `Expected value to be instance of ${ctor.name}`);
      }
    },
    isDefined<T>(value: T | null | undefined, message?: string): asserts value is T {
      if (value === null || value === undefined) throw new Error(message ?? "Assertion failed");
    },
  },
);

function registerTest(
  name: string,
  fn: (ctx: { skip: () => void }) => unknown | Promise<unknown>,
  _timeout?: number,
): void {
  const s = currentSuite();
  tests.push({
    name: s.name ? `${s.name} > ${name}` : name,
    fn,
    beforeEach: [...s.beforeEach],
    afterEach: [...s.afterEach],
  });
}

export const test = Object.assign(registerTest, {
  each: eachOverload<() => unknown | Promise<unknown>>((label, run) => registerTest(label, run)),
  for<T>(cases: readonly T[]) {
    return (name: string, fn: (arg: T, ctx: { skip: () => void }) => unknown | Promise<unknown>, _timeout?: number) => {
      for (const c of cases) {
        const label = name.replace(/%[sdjo]/g, () => String(c));
        registerTest(label, (ctx) => fn(c, ctx));
      }
    };
  },
  skip(_name: string, _fn: () => unknown) {},
});

interface IAsymmetricMatcher {
  readonly __asymmetric: true;
  asymmetricMatch(other: unknown): boolean;
  describe(): string;
}

function isAsymmetric(v: unknown): v is IAsymmetricMatcher {
  return Boolean(v && typeof v === "object" && "__asymmetric" in (v as Record<string, unknown>));
}

function safeJson(v: unknown): string {
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
}

function deepEqual(a: unknown, b: unknown): boolean {
  if (isAsymmetric(b)) return b.asymmetricMatch(a);
  if (isAsymmetric(a)) return a.asymmetricMatch(b);
  if (Object.is(a, b)) return true;
  if (a instanceof RegExp && b instanceof RegExp) return a.source === b.source && a.flags === b.flags;
  if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
  if (a instanceof Set && b instanceof Set) {
    if (a.size !== b.size) return false;
    for (const item of a) if (!b.has(item)) return false;
    return true;
  }
  if (a instanceof Map && b instanceof Map) {
    if (a.size !== b.size) return false;
    for (const [k, v] of a) if (!b.has(k) || !deepEqual(v, b.get(k))) return false;
    return true;
  }
  if (typeof a !== typeof b || a === null || b === null || typeof a !== "object") return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((v, i) => deepEqual(v, b[i]));
  }
  const ka = Object.keys(a as Record<string, unknown>).filter((k) => (a as Record<string, unknown>)[k] !== undefined);
  const kb = Object.keys(b as Record<string, unknown>).filter((k) => (b as Record<string, unknown>)[k] !== undefined);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]));
}

function matchesSubset(received: unknown, expected: unknown): boolean {
  if (isAsymmetric(expected)) return expected.asymmetricMatch(received);
  if (Object.is(received, expected)) return true;
  if (expected instanceof RegExp && received instanceof RegExp) {
    return expected.source === received.source && expected.flags === received.flags;
  }
  if (expected instanceof Date && received instanceof Date) return expected.getTime() === received.getTime();
  if (typeof expected !== "object" || expected === null || typeof received !== "object" || received === null) {
    return false;
  }
  if (Array.isArray(expected)) {
    return (
      Array.isArray(received) &&
      received.length === expected.length &&
      expected.every((item, i) => matchesSubset(received[i], item))
    );
  }
  return Object.entries(expected as Record<string, unknown>).every(([k, v]) =>
    matchesSubset((received as Record<string, unknown>)[k], v),
  );
}

function makeMatchers(received: unknown, negated = false, soft = false, message?: string) {
  const fail = (text: string) => {
    const full = message ? `${message}: ${text}` : text;
    if (soft) {
      softErrors.push(full);
      return;
    }
    throw new Error(full);
  };
  const check = (pass: boolean, msg: () => string) => {
    const ok = negated ? !pass : pass;
    if (!ok) {
      const text = msg();
      fail(negated ? `Expected NOT: ${text}` : text);
    }
  };
  return {
    get not() {
      return makeMatchers(received, !negated, soft, message);
    },
    get resolves(): AsyncMatchers {
      return new Proxy(
        {},
        {
          get(_t, prop: string) {
            return async (...args: unknown[]) => {
              const value = await (received as Promise<unknown>);
              const m = makeMatchers(value, negated, soft, message) as unknown as Record<
                string,
                (...a: unknown[]) => void
              >;
              m[prop]!(...args);
            };
          },
        },
      ) as AsyncMatchers;
    },
    get rejects() {
      return {
        async toThrow(expected?: unknown) {
          let threw = false;
          let err: unknown;
          try {
            await (received as Promise<unknown>);
          } catch (e) {
            threw = true;
            err = e;
          }
          if (!threw) {
            check(false, () => "Expected promise to reject");
            return;
          }
          if (expected !== undefined) {
            if (isAsymmetric(expected)) {
              check(
                expected.asymmetricMatch(err),
                () => `Expected rejection ${safeJson(err)} to match ${expected.describe()}`,
              );
            } else if (typeof expected === "function") {
              check(
                err instanceof expected,
                () => `Expected rejection to be instance of ${expected.name}, got ${String(err)}`,
              );
            } else if (expected instanceof RegExp) {
              const msg = err instanceof Error ? err.message : String(err);
              check(expected.test(msg), () => `Expected rejection ${safeJson(msg)} to match ${expected}`);
            } else {
              const msg = err instanceof Error ? err.message : String(err);
              check(msg.includes(String(expected)), () => `Expected rejection ${safeJson(msg)} to include ${expected}`);
            }
          }
        },
      };
    },
    toBe(expected: unknown) {
      check(Object.is(received, expected), () => `Expected ${safeJson(received)} to be ${safeJson(expected)}`);
    },
    toEqual(expected: unknown) {
      check(deepEqual(received, expected), () => `Expected ${safeJson(received)} to equal ${safeJson(expected)}`);
    },
    toStrictEqual(expected: unknown) {
      check(
        deepEqual(received, expected),
        () => `Expected ${safeJson(received)} to strictly equal ${safeJson(expected)}`,
      );
    },
    toMatchObject(expected: unknown) {
      check(
        matchesSubset(received, expected),
        () => `Expected ${safeJson(received)} to match object ${safeJson(expected)}`,
      );
    },
    toBeCloseTo(expected: number, precision = 2) {
      const diff = Math.abs((received as number) - expected);
      check(diff <= Math.pow(10, -precision) / 2 + 1e-12, () => `Expected ${received} to be close to ${expected}`);
    },
    toBeGreaterThan(n: number) {
      check((received as number) > n, () => `Expected ${received} > ${n}`);
    },
    toBeGreaterThanOrEqual(n: number) {
      check((received as number) >= n, () => `Expected ${received} >= ${n}`);
    },
    toBeLessThan(n: number) {
      check((received as number) < n, () => `Expected ${received} < ${n}`);
    },
    toBeLessThanOrEqual(n: number) {
      check((received as number) <= n, () => `Expected ${received} <= ${n}`);
    },
    toBeNull() {
      check(received === null, () => `Expected ${safeJson(received)} to be null`);
    },
    toBeUndefined() {
      check(received === undefined, () => `Expected ${safeJson(received)} to be undefined`);
    },
    toBeDefined() {
      check(received !== undefined, () => "Expected value to be defined");
    },
    toBeTruthy() {
      check(Boolean(received), () => `Expected ${safeJson(received)} to be truthy`);
    },
    toBeFalsy() {
      check(!received, () => `Expected ${safeJson(received)} to be falsy`);
    },
    toBeNaN() {
      check(Number.isNaN(received), () => `Expected ${received} to be NaN`);
    },
    toBeInstanceOf(ctor: abstract new (...args: never[]) => unknown) {
      check(received instanceof ctor, () => `Expected value to be instance of ${ctor.name}`);
    },
    toBeTypeOf(expected: string) {
      check(
        typeof received === expected,
        () => `Expected typeof ${safeJson(received)} (${typeof received}) to be ${expected}`,
      );
    },
    toContain(item: unknown) {
      const pass =
        typeof received === "string"
          ? received.includes(String(item))
          : Array.isArray(received)
            ? received.includes(item)
            : received instanceof Set
              ? received.has(item)
              : false;
      check(pass, () => `Expected ${safeJson(received)} to contain ${safeJson(item)}`);
    },
    toContainEqual(item: unknown) {
      const pass = Array.isArray(received) && received.some((entry) => deepEqual(entry, item));
      check(pass, () => `Expected ${safeJson(received)} to contain equal ${safeJson(item)}`);
    },
    toMatch(pattern: RegExp | string) {
      const pass = typeof pattern === "string" ? String(received).includes(pattern) : pattern.test(String(received));
      check(pass, () => `Expected ${safeJson(received)} to match ${pattern}`);
    },
    toHaveLength(len: number) {
      check(
        (received as { length: number })?.length === len,
        () => `Expected length ${(received as { length: number })?.length} to be ${len}`,
      );
    },
    toHaveProperty(key: string, value?: unknown) {
      const has = Boolean(received && typeof received === "object" && key in (received as Record<string, unknown>));
      if (!has) {
        check(false, () => `Expected property ${key}`);
        return;
      }
      if (value !== undefined) {
        check(
          deepEqual((received as Record<string, unknown>)[key], value),
          () => `Expected property ${key} to equal ${safeJson(value)}`,
        );
      }
    },
    toThrow(expected?: unknown) {
      let threw = false;
      let err: unknown;
      try {
        (received as () => void)();
      } catch (e) {
        threw = true;
        err = e;
      }
      if (!threw) {
        check(false, () => "Expected function to throw");
        return;
      }
      if (expected !== undefined) {
        if (isAsymmetric(expected)) {
          check(expected.asymmetricMatch(err), () => `Expected error ${safeJson(err)} to match ${expected.describe()}`);
        } else if (expected instanceof Error) {
          check(
            err instanceof Error && err.name === expected.name && err.message === expected.message,
            () => `Expected ${expected.name}(${expected.message}), got ${String(err)}`,
          );
        } else if (typeof expected === "function") {
          check(err instanceof expected, () => `Expected error to be instance of ${expected.name}, got ${String(err)}`);
        } else if (expected instanceof RegExp) {
          const msg = err instanceof Error ? err.message : String(err);
          check(expected.test(msg), () => `Expected error ${safeJson(msg)} to match ${expected}`);
        } else {
          const msg = err instanceof Error ? err.message : String(err);
          check(msg.includes(String(expected)), () => `Expected error ${safeJson(msg)} to include ${expected}`);
        }
      }
    },
    toHaveBeenCalled() {
      const calls = (received as { mock?: { calls: unknown[][] } })?.mock?.calls ?? [];
      check(calls.length > 0, () => `Expected mock to have been called (calls=${safeJson(calls)})`);
    },
    toHaveBeenCalledOnce() {
      const calls = (received as { mock?: { calls: unknown[][] } })?.mock?.calls ?? [];
      check(calls.length === 1, () => `Expected mock to be called once, got ${calls.length}`);
    },
    toHaveBeenCalledTimes(n: number) {
      const calls = (received as { mock?: { calls: unknown[][] } })?.mock?.calls ?? [];
      check(calls.length === n, () => `Expected mock to be called ${n} times, got ${calls.length}`);
    },
    toHaveBeenCalledWith(...args: unknown[]) {
      const calls = (received as { mock?: { calls: unknown[][] } })?.mock?.calls ?? [];
      check(
        calls.some((c) => deepEqual(c, args)),
        () => `Expected mock to be called with ${safeJson(args)}, got ${safeJson(calls)}`,
      );
    },
    toHaveBeenCalledExactlyOnceWith(...args: unknown[]) {
      const calls = (received as { mock?: { calls: unknown[][] } })?.mock?.calls ?? [];
      check(
        calls.length === 1 && deepEqual(calls[0], args),
        () => `Expected mock to be called exactly once with ${safeJson(args)}, got ${safeJson(calls)}`,
      );
    },
    toHaveBeenLastCalledWith(...args: unknown[]) {
      const calls = (received as { mock?: { calls: unknown[][] } })?.mock?.calls ?? [];
      check(
        calls.length > 0 && deepEqual(calls[calls.length - 1], args),
        () => `Expected last call ${safeJson(calls[calls.length - 1])} to equal ${safeJson(args)}`,
      );
    },
    // Synchronous DOM matchers (jest-dom parity for expect(element))
    toBeInTheDocument() {
      const el = received instanceof Element ? received : null;
      check(Boolean(el && el.isConnected), () => "Expected element in document");
    },
    toBeVisible() {
      const el = received instanceof Element ? received : null;
      const style = el ? getComputedStyle(el) : null;
      const visible = Boolean(
        el &&
        el.isConnected &&
        style &&
        style.display !== "none" &&
        style.visibility !== "hidden" &&
        (el.getBoundingClientRect().width > 0 || el.getBoundingClientRect().height > 0),
      );
      check(visible, () => "Expected element to be visible");
    },
    toHaveTextContent(expected: string | RegExp) {
      const text = received instanceof Element ? (received.textContent ?? "") : "";
      const pass = typeof expected === "string" ? text.includes(expected) : expected.test(text);
      check(pass, () => `Expected text ${safeJson(text)} to contain ${expected}`);
    },
    toMatchTextContent(expected: string | RegExp) {
      const text = received instanceof Element ? (received.textContent ?? "") : "";
      const pass = typeof expected === "string" ? text.includes(expected) : expected.test(text);
      check(pass, () => `Expected text ${safeJson(text)} to match ${expected}`);
    },
    toHaveAttribute(name: string, value?: string | RegExp | null) {
      const el = received instanceof Element ? received : null;
      if (!el || !el.hasAttribute(name)) {
        check(false, () => `Expected attribute ${name}`);
        return;
      }
      if (value !== undefined && value !== null) {
        const actual = el.getAttribute(name) ?? "";
        const pass = typeof value === "string" ? actual === value : value.test(actual);
        check(pass, () => `Expected ${name}=${safeJson(actual)} to match ${value}`);
      } else {
        check(true, () => "");
      }
    },
    toHaveFocus() {
      const el = received instanceof Element ? received : null;
      check(Boolean(el && document.activeElement === el), () => "Expected element to have focus");
    },
    toBeDisabled() {
      const el = received instanceof Element ? received : null;
      check(
        Boolean(el && ((el as HTMLButtonElement).disabled || el.getAttribute("aria-disabled") === "true")),
        () => "Expected element to be disabled",
      );
    },
    toBeEnabled() {
      const el = received instanceof Element ? received : null;
      check(
        Boolean(el && !(el as HTMLButtonElement).disabled && el.getAttribute("aria-disabled") !== "true"),
        () => "Expected element to be enabled",
      );
    },
    toBeChecked() {
      const el = received instanceof Element ? received : null;
      check(
        Boolean(el && ((el as HTMLInputElement).checked || el.getAttribute("aria-checked") === "true")),
        () => "Expected element to be checked",
      );
    },
    toHaveValue(val: string | number) {
      const el = received instanceof Element ? received : null;
      check((el as HTMLInputElement)?.value === String(val), () => `Expected value ${val}`);
    },
    toHaveClass(...classes: string[]) {
      const el = received instanceof Element ? received : null;
      check(
        Boolean(el && classes.every((c) => el.classList.contains(c))),
        () => `Expected classes ${classes.join(", ")}`,
      );
    },
    toBeEmptyDOMElement() {
      const el = received instanceof Element ? received : null;
      const empty = Boolean(
        el &&
        [...el.childNodes].every(
          (n) => n.nodeType === Node.COMMENT_NODE || (n.nodeType === Node.TEXT_NODE && !(n.textContent ?? "").trim()),
        ),
      );
      check(empty, () => "Expected element to be empty");
    },
    toHaveAccessibleErrorMessage(expected?: string | RegExp) {
      const el = received instanceof Element ? received : null;
      const ids = (el?.getAttribute("aria-errormessage") ?? "").split(/\s+/).filter(Boolean);
      const actual = ids
        .map((id) => document.getElementById(id)?.textContent?.trim() ?? "")
        .filter(Boolean)
        .join(" ");
      if (expected === undefined) {
        check(actual.length > 0, () => "Expected accessible error message");
      } else {
        const pass = typeof expected === "string" ? actual === expected : expected.test(actual);
        check(pass, () => `Expected accessible error message ${expected}, got ${safeJson(actual)}`);
      }
    },
  };
}

interface ILocatorLike {
  query?: () => Promise<Element | null>;
  elements?: () => Element[];
}

async function resolveElement(target: unknown): Promise<Element | null> {
  if (!target) return null;
  if (target instanceof Element) return target;
  if (typeof (target as ILocatorLike).query === "function") {
    return await (target as ILocatorLike).query!();
  }
  return null;
}

async function resolveElements(target: unknown): Promise<Element[]> {
  if (!target) return [];
  if (target instanceof Element) return [target];
  if (typeof (target as ILocatorLike).elements === "function") {
    return (target as ILocatorLike).elements!();
  }
  const single = await resolveElement(target);
  return single ? [single] : [];
}

function makeElementMatchers(target: unknown, negated = false) {
  const retry = async (predicate: (el: Element | null, all: Element[]) => { pass: boolean; msg: string }) => {
    const deadline = Date.now() + 10_000;
    let lastMsg = "";
    for (;;) {
      const all = await resolveElements(target);
      const el = all[0] ?? (await resolveElement(target));
      const { pass, msg } = predicate(el, all);
      const ok = negated ? !pass : pass;
      if (ok) return;
      lastMsg = negated ? `Expected NOT: ${msg}` : msg;
      if (Date.now() >= deadline) throw new Error(lastMsg);
      await new Promise((r) => setTimeout(r, 25));
    }
  };
  return {
    get not() {
      return makeElementMatchers(target, !negated);
    },
    toBeInTheDocument: () =>
      retry((el) => ({ pass: Boolean(el && el.isConnected), msg: "Expected element in document" })),
    toBeVisible: () =>
      retry((el) => {
        if (!el || !el.isConnected) return { pass: false, msg: "Expected element to be visible (not in DOM)" };
        const style = getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        const visible =
          style.display !== "none" &&
          style.visibility !== "hidden" &&
          Number.parseFloat(style.opacity) > 0 &&
          (rect.width > 0 || rect.height > 0);
        return { pass: visible, msg: "Expected element to be visible" };
      }),
    toHaveTextContent: (expected: string | RegExp) =>
      retry((el) => {
        const text = el?.textContent ?? "";
        const pass = typeof expected === "string" ? text.includes(expected) : expected.test(text);
        return { pass, msg: `Expected text ${safeJson(text)} to contain ${expected}` };
      }),
    toMatchTextContent: (expected: string | RegExp) =>
      retry((el) => {
        const text = el?.textContent ?? "";
        const pass = typeof expected === "string" ? text.includes(expected) : expected.test(text);
        return { pass, msg: `Expected text ${safeJson(text)} to match ${expected}` };
      }),
    toHaveAttribute: (name: string, value?: string | RegExp | null) =>
      retry((el) => {
        if (!el || !el.hasAttribute(name)) return { pass: false, msg: `Expected attribute ${name}` };
        if (value === undefined || value === null) return { pass: true, msg: "" };
        const actual = el.getAttribute(name) ?? "";
        const pass = typeof value === "string" ? actual === value : value.test(actual);
        return { pass, msg: `Expected ${name}=${safeJson(actual)} to match ${value}` };
      }),
    toHaveFocus: () =>
      retry((el) => ({ pass: Boolean(el && document.activeElement === el), msg: "Expected element to have focus" })),
    toBeDisabled: () =>
      retry((el) => ({
        pass: Boolean(el && ((el as HTMLButtonElement).disabled || el.getAttribute("aria-disabled") === "true")),
        msg: "Expected element to be disabled",
      })),
    toBeEnabled: () =>
      retry((el) => ({
        pass: Boolean(el && !(el as HTMLButtonElement).disabled && el.getAttribute("aria-disabled") !== "true"),
        msg: "Expected element to be enabled",
      })),
    toBeChecked: () =>
      retry((el) => ({
        pass: Boolean(el && ((el as HTMLInputElement).checked || el.getAttribute("aria-checked") === "true")),
        msg: "Expected element to be checked",
      })),
    toHaveValue: (val: string | number) =>
      retry((el) => ({ pass: (el as HTMLInputElement)?.value === String(val), msg: `Expected value ${val}` })),
    toHaveLength: (len: number) =>
      retry((_el, all) => ({ pass: all.length === len, msg: `Expected ${len} elements, found ${all.length}` })),
    toHaveClass: (...classes: string[]) =>
      retry((el) => ({
        pass: Boolean(el && classes.every((c) => el.classList.contains(c))),
        msg: `Expected element to have classes ${classes.join(", ")}`,
      })),
    toHaveAccessibleName: (name: string | RegExp) =>
      retry((el) => {
        const actual = el ? computeAccessibleName(el) : "";
        const pass = typeof name === "string" ? actual === name : name.test(actual);
        return { pass, msg: `Expected accessible name ${name}, got ${actual}` };
      }),
    toHaveStyle: (expected: Record<string, string>) =>
      retry((el) => {
        if (!el || !el.isConnected) return { pass: false, msg: "Expected element for style check" };
        const style = getComputedStyle(el);
        for (const [prop, val] of Object.entries(expected)) {
          const actual =
            style.getPropertyValue(prop.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)) ||
            (style as unknown as Record<string, string>)[prop];
          if (actual !== val) return { pass: false, msg: `Expected style ${prop}=${val}, got ${actual}` };
        }
        return { pass: true, msg: "" };
      }),
    toHaveAccessibleDescription: (expected?: string | RegExp) =>
      retry((el) => {
        const ids = (el?.getAttribute("aria-describedby") ?? "").split(/\s+/).filter(Boolean);
        const actual =
          ids
            .map((id) => document.getElementById(id)?.textContent?.trim() ?? "")
            .filter(Boolean)
            .join(" ") ||
          el?.getAttribute("aria-description") ||
          "";
        if (expected === undefined) return { pass: actual.length > 0, msg: "Expected accessible description" };
        const pass = typeof expected === "string" ? actual === expected : expected.test(actual);
        return { pass, msg: `Expected accessible description ${expected}, got ${safeJson(actual)}` };
      }),
    toBeInViewport: () =>
      retry((el) => {
        if (!el || !el.isConnected) return { pass: false, msg: "Expected element in viewport (not in DOM)" };
        const r = el.getBoundingClientRect();
        const inView =
          r.width > 0 &&
          r.height > 0 &&
          r.bottom > 0 &&
          r.right > 0 &&
          r.top < window.innerHeight &&
          r.left < window.innerWidth;
        return { pass: inView, msg: `Expected element rect ${safeJson(r)} to intersect viewport` };
      }),
  };
}

interface IAsyncMatchers {
  readonly not: IAsyncMatchers;
  toBe(expected: unknown): Promise<void>;
  toEqual(expected: unknown): Promise<void>;
  toStrictEqual(expected: unknown): Promise<void>;
  toMatchObject(expected: unknown): Promise<void>;
  toBeCloseTo(expected: number, precision?: number): Promise<void>;
  toBeGreaterThan(n: number): Promise<void>;
  toBeGreaterThanOrEqual(n: number): Promise<void>;
  toBeLessThan(n: number): Promise<void>;
  toBeLessThanOrEqual(n: number): Promise<void>;
  toBeNull(): Promise<void>;
  toBeUndefined(): Promise<void>;
  toBeDefined(): Promise<void>;
  toBeTruthy(): Promise<void>;
  toBeFalsy(): Promise<void>;
  toBeNaN(): Promise<void>;
  toBeInstanceOf(ctor: abstract new (...args: never[]) => unknown): Promise<void>;
  toBeTypeOf(expected: string): Promise<void>;
  toContain(item: unknown): Promise<void>;
  toContainEqual(item: unknown): Promise<void>;
  toMatch(pattern: RegExp | string): Promise<void>;
  toHaveLength(len: number): Promise<void>;
  toHaveProperty(key: string, value?: unknown): Promise<void>;
  toThrow(expected?: unknown): Promise<void>;
  toHaveBeenCalled(): Promise<void>;
  toHaveBeenCalledOnce(): Promise<void>;
  toHaveBeenCalledTimes(n: number): Promise<void>;
  toHaveBeenCalledWith(...args: unknown[]): Promise<void>;
  toHaveBeenCalledExactlyOnceWith(...args: unknown[]): Promise<void>;
  toHaveBeenLastCalledWith(...args: unknown[]): Promise<void>;
}

type AsyncMatchers = IAsyncMatchers;

function makePollMatchers(
  getter: () => unknown | Promise<unknown>,
  opts?: { timeout?: number; interval?: number; message?: string },
  negated = false,
): AsyncMatchers {
  const timeout = opts?.timeout ?? 10_000;
  const interval = opts?.interval ?? 25;
  const wrap =
    (method: string) =>
    async (...args: unknown[]) => {
      const deadline = Date.now() + timeout;
      for (;;) {
        try {
          const val = await getter();
          const m = makeMatchers(val, negated) as unknown as Record<string, (...a: unknown[]) => void>;
          m[method]!(...args);
          return;
        } catch (err) {
          if (Date.now() >= deadline) throw err;
          await new Promise((r) => setTimeout(r, interval));
        }
      }
    };
  const handler: ProxyHandler<Record<string, unknown>> = {
    get(_target, prop: string) {
      if (prop === "not") return makePollMatchers(getter, opts, !negated);
      return wrap(prop);
    },
  };
  return new Proxy({}, handler) as unknown as AsyncMatchers;
}

export const expect = Object.assign(
  (received: unknown, message?: string) => makeMatchers(received, false, false, message),
  {
    soft: (received: unknown, message?: string) => makeMatchers(received, false, true, message),
    element: (target: unknown) => makeElementMatchers(target, false),
    poll: (
      getter: () => unknown | Promise<unknown>,
      opts?: { timeout?: number; interval?: number; message?: string },
    ) => makePollMatchers(getter, opts, false),
    objectContaining: (subset: Record<string, unknown>): IAsymmetricMatcher => ({
      __asymmetric: true,
      asymmetricMatch: (other) => matchesSubset(other, subset),
      describe: () => `ObjectContaining(${safeJson(subset)})`,
    }),
    arrayContaining: (items: unknown[]): IAsymmetricMatcher => ({
      __asymmetric: true,
      asymmetricMatch: (other) =>
        Array.isArray(other) && items.every((item) => other.some((entry) => deepEqual(entry, item))),
      describe: () => `ArrayContaining(${safeJson(items)})`,
    }),
    any: (ctor: abstract new (...args: never[]) => unknown): IAsymmetricMatcher => ({
      __asymmetric: true,
      asymmetricMatch: (other) => {
        if (ctor === String) return typeof other === "string" || other instanceof String;
        if (ctor === Number) return typeof other === "number" || other instanceof Number;
        if (ctor === Boolean) return typeof other === "boolean" || other instanceof Boolean;
        if (ctor === Function) return typeof other === "function";
        if (ctor === Object) return typeof other === "object" && other !== null;
        return other instanceof ctor;
      },
      describe: () => `Any(${ctor.name})`,
    }),
    anything: (): IAsymmetricMatcher => ({
      __asymmetric: true,
      asymmetricMatch: (other) => other !== null && other !== undefined,
      describe: () => "Anything",
    }),
  },
);

// oxlint-disable-next-line typescript/no-explicit-any
type AnyProcedure = (...args: any[]) => any;

interface IMockFn<T extends AnyProcedure = AnyProcedure> {
  (...args: Parameters<T>): ReturnType<T>;
  mock: { calls: Parameters<T>[]; contexts: unknown[]; results: { type: "return" | "throw"; value: unknown }[] };
  mockClear(): IMockFn<T>;
  mockReset(): IMockFn<T>;
  mockRestore(): void;
  mockImplementation(fn: T): IMockFn<T>;
  mockImplementationOnce(fn: T): IMockFn<T>;
  mockReturnValue(val: ReturnType<T>): IMockFn<T>;
  mockReturnValueOnce(val: ReturnType<T>): IMockFn<T>;
  mockResolvedValue(val?: Awaited<ReturnType<T>>): IMockFn<T>;
  mockResolvedValueOnce(val?: Awaited<ReturnType<T>>): IMockFn<T>;
  mockRejectedValue(err: unknown): IMockFn<T>;
  mockRejectedValueOnce(err: unknown): IMockFn<T>;
}

const activeSpies: (() => void)[] = [];
const stubbedGlobals = new Map<string, { existed: boolean; descriptor: PropertyDescriptor | undefined }>();
let fakeClock: InstalledClock | null = null;

function createMock<T extends AnyProcedure = AnyProcedure>(initialImpl?: T, onRestore?: () => void): IMockFn<T> {
  let impl: AnyProcedure | undefined = initialImpl;
  const onceQueue: AnyProcedure[] = [];
  const calls: Parameters<T>[] = [];
  const contexts: unknown[] = [];
  const results: { type: "return" | "throw"; value: unknown }[] = [];

  const fn = function (this: unknown, ...args: Parameters<T>) {
    calls.push(args);
    contexts.push(this);
    const active = onceQueue.shift() ?? impl;
    try {
      const value = active ? active.apply(this, args) : undefined;
      results.push({ type: "return", value });
      return value;
    } catch (error) {
      results.push({ type: "throw", value: error });
      throw error;
    }
  } as unknown as IMockFn<T>;

  fn.mock = { calls, contexts, results };
  fn.mockClear = () => {
    calls.length = 0;
    contexts.length = 0;
    results.length = 0;
    return fn;
  };
  fn.mockReset = () => {
    calls.length = 0;
    contexts.length = 0;
    results.length = 0;
    onceQueue.length = 0;
    impl = undefined;
    return fn;
  };
  fn.mockRestore = () => {
    fn.mockReset();
    onRestore?.();
  };
  fn.mockImplementation = (next: T) => {
    impl = next;
    return fn;
  };
  fn.mockImplementationOnce = (next: T) => {
    onceQueue.push(next);
    return fn;
  };
  fn.mockReturnValue = (val: ReturnType<T>) => fn.mockImplementation((() => val) as T);
  fn.mockReturnValueOnce = (val: ReturnType<T>) => fn.mockImplementationOnce((() => val) as T);
  fn.mockResolvedValue = (val?: Awaited<ReturnType<T>>) => fn.mockImplementation((() => Promise.resolve(val)) as T);
  fn.mockResolvedValueOnce = (val?: Awaited<ReturnType<T>>) =>
    fn.mockImplementationOnce((() => Promise.resolve(val)) as T);
  fn.mockRejectedValue = (err: unknown) => fn.mockImplementation((() => Promise.reject(err)) as T);
  fn.mockRejectedValueOnce = (err: unknown) => fn.mockImplementationOnce((() => Promise.reject(err)) as T);
  return fn;
}

export const vi = {
  fn: createMock,
  spyOn<T extends object, K extends keyof T>(obj: T, key: K): IMockFn<T[K] extends AnyProcedure ? T[K] : AnyProcedure> {
    const existed = Object.prototype.hasOwnProperty.call(obj, key);
    const originalDescriptor = Object.getOwnPropertyDescriptor(obj, key);
    const original = obj[key];
    const restore = () => {
      if (existed && originalDescriptor) Object.defineProperty(obj, key, originalDescriptor);
      else delete obj[key];
    };
    const spy = createMock<T[K] extends AnyProcedure ? T[K] : AnyProcedure>(
      typeof original === "function" ? (original as T[K] extends AnyProcedure ? T[K] : AnyProcedure) : undefined,
      restore,
    );
    Object.defineProperty(obj, key, { value: spy, writable: true, configurable: true });
    activeSpies.push(restore);
    return spy;
  },
  restoreAllMocks() {
    while (activeSpies.length) activeSpies.pop()?.();
  },
  clearAllMocks() {},
  stubGlobal(name: string, value: unknown) {
    if (!stubbedGlobals.has(name)) {
      stubbedGlobals.set(name, {
        existed: Object.prototype.hasOwnProperty.call(globalThis, name),
        descriptor: Object.getOwnPropertyDescriptor(globalThis, name),
      });
    }
    Object.defineProperty(globalThis, name, { value, writable: true, configurable: true });
  },
  unstubAllGlobals() {
    for (const [name, saved] of stubbedGlobals) {
      if (saved.existed && saved.descriptor) Object.defineProperty(globalThis, name, saved.descriptor);
      else delete (globalThis as Record<string, unknown>)[name];
    }
    stubbedGlobals.clear();
  },
  useFakeTimers(config?: { now?: number | Date }) {
    if (fakeClock) fakeClock.uninstall();
    fakeClock = FakeTimers.install({
      now: config?.now ?? Date.now(),
      toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "Date", "performance"],
    });
    return vi;
  },
  useRealTimers() {
    if (fakeClock) {
      fakeClock.uninstall();
      fakeClock = null;
    }
    return vi;
  },
  setSystemTime(now: number | Date) {
    fakeClock?.setSystemTime(now);
    return vi;
  },
  advanceTimersByTime(ms: number) {
    fakeClock?.tick(ms);
    return vi;
  },
  async advanceTimersByTimeAsync(ms: number) {
    if (fakeClock) await fakeClock.tickAsync(ms);
    return vi;
  },
  getTimerCount(): number {
    return fakeClock?.countTimers() ?? 0;
  },
  async waitFor<T>(fn: () => T | Promise<T>, opts?: { timeout?: number; interval?: number }): Promise<T> {
    const deadline = Date.now() + (opts?.timeout ?? 5000);
    for (;;) {
      try {
        return await fn();
      } catch (err) {
        if (Date.now() >= deadline) throw err;
        await new Promise((r) => setTimeout(r, opts?.interval ?? 25));
      }
    }
  },
};

async function runAllTests(cleanup: () => Promise<void> | void, namePattern?: string): Promise<ITestRunResult[]> {
  const filter = namePattern ? new RegExp(namePattern, "i") : null;
  const results: ITestRunResult[] = [];
  for (const t of tests) {
    if (filter && !filter.test(t.name)) continue;
    const start = performance.now();
    currentFinishedHooks = [];
    softErrors = [];
    let skipped = false;
    const ctx = {
      skip: () => {
        skipped = true;
      },
    };
    try {
      for (const h of t.beforeEach) await h();
      await t.fn(ctx);
      for (const h of [...currentFinishedHooks].reverse()) await h();
      for (const h of [...t.afterEach].reverse()) await h();
      await cleanup();
      if (softErrors.length) throw new Error(softErrors.join("\n"));
      results.push({ name: t.name, ok: true, skipped, durationMs: performance.now() - start });
    } catch (err) {
      try {
        for (const h of [...currentFinishedHooks].reverse()) await h();
        for (const h of [...t.afterEach].reverse()) await h();
        await cleanup();
      } catch {}
      results.push({
        name: t.name,
        ok: false,
        error: err instanceof Error ? `${err.message}\n${err.stack ?? ""}` : String(err),
        durationMs: performance.now() - start,
      });
    }
  }
  return results;
}

(globalThis as Record<string, unknown>).__bunRunAllTests = runAllTests;
