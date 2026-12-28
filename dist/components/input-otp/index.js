import"../../chunk-r4m2rwnx.js";
import"../../chunk-sngtcwn2.js";
import {
  cn2
} from "../../chunk-sz57pn6b.js";
import {
  Alert2,
  AlertTitle2,
  AlertDescription2
} from "../../chunk-ytpzqt7t.js";
import"../../chunk-311evavt.js";
import"../../chunk-rjjwytbx.js";
import"../../chunk-y27kesza.js";
import"../../chunk-jpvw9xqy.js";
import {
  Button2
} from "../../chunk-n55bgxnb.js";
import {
  Card2,
  CardHeader2,
  CardTitle2,
  CardDescription2,
  CardContent2,
  CardFooter2
} from "../../chunk-vq4etqzc.js";
import"../../chunk-p5gzdj91.js";
import"../../chunk-ee38q7yp.js";
import {
  FieldGroup2,
  Field2,
  FieldLabel2,
  FieldDescription2
} from "../../chunk-98vx5kr6.js";
import"../../chunk-gthhk560.js";
import {
  Input2
} from "../../chunk-egzwdh32.js";
import {
  useAnalyticsCallback
} from "../../chunk-7rgee5rs.js";

// src/components/input-otp/InputOTP.tsx
import { useContext } from "react";

// node_modules/input-otp/dist/index.mjs
import * as e from "react";
import * as Z from "react";
import * as h from "react";
var kt = Object.defineProperty;
var xt = Object.defineProperties;
var Gt = Object.getOwnPropertyDescriptors;
var U = Object.getOwnPropertySymbols;
var ht = Object.prototype.hasOwnProperty;
var St = Object.prototype.propertyIsEnumerable;
var Et = (o, r, t) => r in o ? kt(o, r, { enumerable: true, configurable: true, writable: true, value: t }) : o[r] = t;
var bt = (o, r) => {
  for (var t in r || (r = {}))
    ht.call(r, t) && Et(o, t, r[t]);
  if (U)
    for (var t of U(r))
      St.call(r, t) && Et(o, t, r[t]);
  return o;
};
var Pt = (o, r) => xt(o, Gt(r));
var wt = (o, r) => {
  var t = {};
  for (var u in o)
    ht.call(o, u) && r.indexOf(u) < 0 && (t[u] = o[u]);
  if (o != null && U)
    for (var u of U(o))
      r.indexOf(u) < 0 && St.call(o, u) && (t[u] = o[u]);
  return t;
};
function _t(o) {
  let r = setTimeout(o, 0), t = setTimeout(o, 10), u = setTimeout(o, 50);
  return [r, t, u];
}
function Tt(o) {
  let r = Z.useRef();
  return Z.useEffect(() => {
    r.current = o;
  }), r.current;
}
var Ot = 18;
var nt = 40;
var Lt = `${nt}px`;
function Ct(o) {
  let r = o.getBoundingClientRect().right, t = o;
  for (;t; ) {
    if (getComputedStyle(t).overflowX !== "visible")
      return t.getBoundingClientRect().left + t.clientLeft + t.clientWidth - r;
    t = t.parentElement;
  }
  return document.documentElement.clientWidth - r;
}
var jt = ["[data-lastpass-icon-root]", "com-1password-button", "[data-dashlanecreated]", '[style$="2147483647 !important;"]'].join(",");
function Mt({ containerRef: o, inputRef: r, pushPasswordManagerStrategy: t, isFocused: u }) {
  let [w, T] = h.useState(false), [x, M] = h.useState(false), [V, I] = h.useState(false), q = h.useMemo(() => t === "none" ? false : (t === "increase-width" || t === "experimental-no-flickering") && w && x, [w, x, t]), y = h.useCallback(() => {
    let m = o.current, S = r.current;
    if (!m || !S || V || t === "none")
      return;
    let R = m, i = R.getBoundingClientRect().left + R.offsetWidth, G = R.getBoundingClientRect().top + R.offsetHeight / 2, ot = i - Ot, X = G;
    document.querySelectorAll(jt).length === 0 && document.elementFromPoint(ot, X) === m || (M(Ct(m) >= nt), T(true), I(true));
  }, [o, r, V, t]);
  return h.useEffect(() => {
    let m = o.current;
    if (!m || t === "none")
      return;
    function S() {
      M(Ct(m) >= nt);
    }
    S();
    let R = setInterval(S, 1000);
    return () => {
      clearInterval(R);
    };
  }, [o, t]), h.useEffect(() => {
    let m = u || document.activeElement === r.current;
    if (t === "none" || !m)
      return;
    let S = setTimeout(y, 0), R = setTimeout(y, 2000), i = setTimeout(y, 5000), G = setTimeout(() => {
      I(true);
    }, 6000);
    return () => {
      clearTimeout(S), clearTimeout(R), clearTimeout(i), clearTimeout(G);
    };
  }, [r, u, t, y]), { hasPWMBadge: w, willPushPWMBadge: q, PWM_BADGE_SPACE_WIDTH: Lt };
}
var Nt = e.createContext({});
var $t = e.forwardRef((ot, G) => {
  var X = ot, { defaultValue: initialDefaultValue, value: o, onChange: r, maxLength: t, textAlign: u = "left", pattern: w, placeholder: T, inputMode: x = "numeric", onComplete: M, pushPasswordManagerStrategy: V = "increase-width", pasteTransformer: I, containerClassName: q, noScriptCSSFallback: y = Ft, nonce: m, render: S, children: R } = X, i = wt(X, ["defaultValue", "value", "onChange", "maxLength", "textAlign", "pattern", "placeholder", "inputMode", "onComplete", "pushPasswordManagerStrategy", "pasteTransformer", "containerClassName", "noScriptCSSFallback", "nonce", "render", "children"]);
  var z, ft, mt, pt, Rt;
  let [rt, at] = e.useState(typeof initialDefaultValue == "string" ? initialDefaultValue : ""), l = o != null ? o : rt, D = Tt(l), O = e.useCallback((a) => {
    r == null || r(a), at(a);
  }, [r]), p = e.useMemo(() => w ? typeof w == "string" ? new RegExp(w) : w : null, [w]), d = e.useRef(null), K = e.useRef(null), J = e.useRef({ value: l, onChange: O, isIOS: typeof window != "undefined" && ((ft = (z = window == null ? undefined : window.CSS) == null ? undefined : z.supports) == null ? undefined : ft.call(z, "-webkit-touch-callout", "none")) }), Y = e.useRef({ prev: [(mt = d.current) == null ? undefined : mt.selectionStart, (pt = d.current) == null ? undefined : pt.selectionEnd, (Rt = d.current) == null ? undefined : Rt.selectionDirection] });
  e.useImperativeHandle(G, () => d.current, []), e.useEffect(() => {
    let a = d.current, n = K.current;
    if (!a || !n)
      return;
    J.current.value !== a.value && J.current.onChange(a.value), Y.current.prev = [a.selectionStart, a.selectionEnd, a.selectionDirection];
    function c() {
      if (document.activeElement !== a) {
        j(null), N(null);
        return;
      }
      let { selectionStart: s, selectionEnd: P, selectionDirection: $, maxLength: v, value: B } = a, _ = Y.current.prev, g = -1, E = -1, C;
      if (B.length !== 0 && s !== null && P !== null) {
        let Bt = s === P, Wt = s === B.length && B.length < v;
        if (Bt && !Wt) {
          let W = s;
          if (W === 0)
            g = 0, E = 1, C = "forward";
          else if (W === v)
            g = W - 1, E = W, C = "backward";
          else if (v > 1 && B.length > 1) {
            let et = 0;
            if (_[0] !== null && _[1] !== null) {
              C = W < _[1] ? "backward" : "forward";
              let At = _[0] === _[1] && _[0] < v;
              C === "backward" && !At && (et = -1);
            }
            g = et + W, E = et + W + 1;
          }
        }
        g !== -1 && E !== -1 && g !== E && a.setSelectionRange(g, E, C);
      }
      let vt = g !== -1 ? g : s, gt = E !== -1 ? E : P, Ht = C != null ? C : $;
      j(vt), N(gt), Y.current.prev = [vt, gt, Ht];
    }
    if (document.addEventListener("selectionchange", c, { capture: true }), c(), document.activeElement === a && Q(true), !document.getElementById("input-otp-style")) {
      let s = document.createElement("style");
      if (s.id = "input-otp-style", m && s.setAttribute("nonce", m), document.head.appendChild(s), s.sheet) {
        let P = "background: transparent !important; color: transparent !important; border-color: transparent !important; opacity: 0 !important; box-shadow: none !important; -webkit-box-shadow: none !important; -webkit-text-fill-color: transparent !important;";
        F(s.sheet, "[data-input-otp]::selection { background: transparent !important; color: transparent !important; }"), F(s.sheet, `[data-input-otp]:autofill { ${P} }`), F(s.sheet, `[data-input-otp]:-webkit-autofill { ${P} }`), F(s.sheet, "@supports (-webkit-touch-callout: none) { [data-input-otp] { letter-spacing: -.6em !important; font-weight: 100 !important; font-stretch: ultra-condensed; font-optical-sizing: none !important; left: -1px !important; right: 1px !important; } }"), F(s.sheet, "[data-input-otp] + * { pointer-events: all !important; }");
      }
    }
    let b = () => {
      n && n.style.setProperty("--root-height", `${a.clientHeight}px`);
    };
    b();
    let f = typeof ResizeObserver == "undefined" ? null : new ResizeObserver(b);
    return f == null || f.observe(a), () => {
      document.removeEventListener("selectionchange", c, { capture: true }), f == null || f.disconnect();
    };
  }, []);
  let [ct, it] = e.useState(false), [L, Q] = e.useState(false), [H, j] = e.useState(null), [A, N] = e.useState(null);
  e.useEffect(() => {
    let a = _t(() => {
      var f, s, P, $;
      (f = d.current) == null || f.dispatchEvent(new Event("input"));
      let n = (s = d.current) == null ? undefined : s.selectionStart, c = (P = d.current) == null ? undefined : P.selectionEnd, b = ($ = d.current) == null ? undefined : $.selectionDirection;
      n !== null && c !== null && (j(n), N(c), Y.current.prev = [n, c, b]);
    });
    return () => {
      a.forEach((n) => clearTimeout(n));
    };
  }, [l, L]), e.useEffect(() => {
    D !== undefined && l !== D && D.length < t && l.length === t && (M == null || M(l));
  }, [t, M, D, l]);
  let k = Mt({ containerRef: K, inputRef: d, pushPasswordManagerStrategy: V, isFocused: L }), st = e.useCallback((a) => {
    let n = a.currentTarget.value.slice(0, t);
    if (n.length > 0 && p && !p.test(n)) {
      a.preventDefault();
      return;
    }
    typeof D == "string" && n.length < D.length && document.dispatchEvent(new Event("selectionchange")), O(n);
  }, [t, O, D, p]), lt = e.useCallback(() => {
    var a;
    if (d.current) {
      let n = Math.min(d.current.value.length, t - 1), c = d.current.value.length;
      (a = d.current) == null || a.setSelectionRange(n, c), j(n), N(c);
    }
    Q(true);
  }, [t]), ut = e.useCallback((a) => {
    var g, E;
    let n = d.current;
    if (!I && (!J.current.isIOS || !a.clipboardData || !n))
      return;
    let c = a.clipboardData.getData("text/plain"), b = I ? I(c) : c;
    a.preventDefault();
    let f = (g = d.current) == null ? undefined : g.selectionStart, s = (E = d.current) == null ? undefined : E.selectionEnd, v = (f !== s ? l.slice(0, f) + b + l.slice(s) : l.slice(0, f) + b + l.slice(f)).slice(0, t);
    if (v.length > 0 && p && !p.test(v))
      return;
    n.value = v, O(v);
    let B = Math.min(v.length, t - 1), _ = v.length;
    n.setSelectionRange(B, _), j(B), N(_);
  }, [t, O, I, p, l]), It = e.useMemo(() => ({ position: "relative", cursor: i.disabled ? "default" : "text", userSelect: "none", WebkitUserSelect: "none", pointerEvents: "none" }), [i.disabled]), dt = e.useMemo(() => ({ position: "absolute", inset: 0, width: k.willPushPWMBadge ? `calc(100% + ${k.PWM_BADGE_SPACE_WIDTH})` : "100%", clipPath: k.willPushPWMBadge ? `inset(0 ${k.PWM_BADGE_SPACE_WIDTH} 0 0)` : undefined, height: "100%", display: "flex", textAlign: u, opacity: "1", color: "transparent", pointerEvents: "all", background: "transparent", caretColor: "transparent", border: "0 solid transparent", outline: "0 solid transparent", boxShadow: "none", lineHeight: "1", letterSpacing: "-.5em", fontSize: "var(--root-height, 16px)", fontFamily: "monospace", fontVariantNumeric: "tabular-nums" }), [k.PWM_BADGE_SPACE_WIDTH, k.willPushPWMBadge, u]), yt = e.useMemo(() => {
    var a;
    return e.createElement("input", Pt(bt({ autoComplete: i.autoComplete || "one-time-code" }, i), { "data-input-otp": true, "data-input-otp-placeholder-shown": l.length === 0 || undefined, "data-input-otp-mss": H, "data-input-otp-mse": A, inputMode: x, pattern: p == null ? undefined : p.source, "aria-placeholder": T, style: dt, maxLength: t, value: l, ref: d, spellCheck: (a = i.spellCheck) != null ? a : false, onPaste: (n) => {
      var c;
      ut(n), (c = i.onPaste) == null || c.call(i, n);
    }, onChange: st, onMouseOver: (n) => {
      var c;
      it(true), (c = i.onMouseOver) == null || c.call(i, n);
    }, onMouseLeave: (n) => {
      var c;
      it(false), (c = i.onMouseLeave) == null || c.call(i, n);
    }, onFocus: (n) => {
      var c;
      lt(), (c = i.onFocus) == null || c.call(i, n);
    }, onBlur: (n) => {
      var c;
      Q(false), (c = i.onBlur) == null || c.call(i, n);
    } }));
  }, [st, lt, ut, x, dt, t, A, H, T, i, p == null ? undefined : p.source, l]), tt = e.useMemo(() => ({ slots: Array.from({ length: t }).map((a, n) => {
    var s;
    let c = L && H !== null && A !== null && (H === A && n === H || n >= H && n < A), b = l[n] !== undefined ? l[n] : null, f = l[0] !== undefined ? null : (s = T == null ? undefined : T[n]) != null ? s : null;
    return { char: b, placeholderChar: f, isActive: c, hasFakeCaret: c && b === null };
  }), isFocused: L, isHovering: !i.disabled && ct }), [L, ct, t, A, H, T, i.disabled, l]), Dt = e.useMemo(() => S ? S(tt) : e.createElement(Nt.Provider, { value: tt }, R), [R, tt, S]);
  return e.createElement(e.Fragment, null, y !== null && e.createElement("noscript", null, e.createElement("style", null, y)), e.createElement("div", { ref: K, "data-input-otp-container": true, translate: "no", style: It, className: q }, Dt, e.createElement("div", { style: { position: "absolute", inset: 0, pointerEvents: "none" } }, yt)));
});
$t.displayName = "Input";
function F(o, r) {
  try {
    o.insertRule(r);
  } catch (t) {
    console.warn("input-otp could not insert CSS rule:", r);
  }
}
var Ft = `
[data-input-otp] {
  --nojs-bg: white !important;
  --nojs-fg: black !important;

  background-color: var(--nojs-bg) !important;
  color: var(--nojs-fg) !important;
  caret-color: var(--nojs-fg) !important;
  letter-spacing: .25em !important;
  text-align: center !important;
  border: 1px solid var(--nojs-fg) !important;
  border-radius: 4px !important;
  width: 100% !important;
}
@media (prefers-color-scheme: dark) {
  [data-input-otp] {
    --nojs-bg: black !important;
    --nojs-fg: white !important;
  }
}`;
var Qt = "^\\d+$";

// src/components/input-otp/InputOTP.tsx
import { MinusIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function removeCodeSeparators(pasted) {
  return pasted.replace(/[\s\p{Pd}]+/gu, "");
}
function InputOTP({
  analytics,
  density,
  className,
  containerClassName,
  dir,
  pasteTransformer = removeCodeSeparators,
  ...props
}) {
  const onComplete = useAnalyticsCallback("InputOTP", analytics, { name: "ui.commit" }, props.onComplete);
  return /* @__PURE__ */ jsx("div", {
    "data-slot": "input-otp",
    "data-density": density,
    dir,
    className: "inline-flex max-w-full min-w-0 [&:has(input:disabled)_[data-slot=input-otp-slot]]:border-dashed [&:has(input:disabled)_[data-slot=input-otp-slot]]:border-muted-foreground [&:has(input:disabled)_[data-slot=input-otp-slot]]:bg-transparent [&:has(input:disabled)_[data-slot=input-otp-slot]]:text-muted-foreground [&:has(input[readonly]:not(:disabled))_[data-slot=input-otp-slot]]:bg-muted [&:has(input[readonly]:not(:disabled))_[data-slot=input-otp-slot]:not([data-active=true])]:border-border [&:has(input[aria-invalid=true])_[data-slot=input-otp-slot]]:border-destructive [&:has(input[aria-invalid=true])_[data-slot=input-otp-slot]]:[--slot-ring:var(--destructive)]",
    children: /* @__PURE__ */ jsx($t, {
      dir,
      "data-slot": "input-otp-control",
      containerClassName: cn2("flex min-w-0 items-center gap-control-gap [&>div:has(>[data-input-otp])]:overflow-clip", containerClassName),
      spellCheck: false,
      className: cn2("disabled:cursor-not-allowed", className),
      pasteTransformer,
      ...props,
      onComplete
    })
  });
}
function InputOTPGroup({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-slot": "input-otp-group",
    className: cn2("flex min-w-0 items-center", className),
    ...props
  });
}
function InputOTPSlot({ index, className, ...props }) {
  const { char, placeholderChar, hasFakeCaret, isActive } = useContext(Nt).slots[index] ?? {};
  return /* @__PURE__ */ jsxs("div", {
    "data-slot": "input-otp-slot",
    "data-active": isActive,
    "aria-hidden": "true",
    className: cn2("[--slot-ring:var(--focus-color)] relative flex h-[calc(var(--ag-control-h)+12px)] w-[calc(var(--ag-control-h)+12px)] min-w-0 items-center justify-center border-y border-e border-input bg-field text-[length:calc((var(--ag-control-h)+12px)*0.45)] leading-none first:rounded-s-sm first:border-s last:rounded-e-sm data-[active=true]:z-10 data-[active=true]:border-(--slot-ring) data-[active=true]:ring-(length:--focus-extra) data-[active=true]:ring-(--slot-ring)", "data-[active=true]:not-first:shadow-[-1px_0_0_var(--focus-extra)_var(--slot-ring)] rtl:data-[active=true]:not-first:shadow-[1px_0_0_var(--focus-extra)_var(--slot-ring)]", className),
    ...props,
    children: [
      char ?? (hasFakeCaret ? null : /* @__PURE__ */ jsx("span", {
        className: "text-muted-foreground",
        children: placeholderChar
      })),
      hasFakeCaret && /* @__PURE__ */ jsx("div", {
        className: "pointer-events-none absolute h-1/2 w-px animate-caret-blink bg-foreground motion-reduce:animate-none"
      })
    ]
  });
}
function InputOTPSeparator({ className, children, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-slot": "input-otp-separator",
    "aria-hidden": "true",
    className: cn2("flex shrink-0 items-center text-muted-foreground [&_svg]:size-4", className),
    ...props,
    children: children ?? /* @__PURE__ */ jsx(MinusIcon, {})
  });
}
// src/components/input-otp/EmailCodeAuthForm.tsx
import { useRef as useRef3, useState as useState3 } from "react";
import { ArrowLeftIcon, ArrowUpIcon, CheckIcon, RotateCcwIcon } from "lucide-react";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function errorMessage(error) {
  return error instanceof Error ? error.message : "Unable to submit. Please try again.";
}
function EmailCodeAuthForm({
  onRequestCode,
  onVerifyCode,
  codeLength = 6,
  defaultEmail = "",
  title = "Sign in",
  description,
  footer,
  alternativeActions,
  disabled = false,
  idPrefix = "email-code-auth-form",
  density
}) {
  const isVerifyingRef = useRef3(false);
  const [step, setStep] = useState3("email");
  const [email, setEmail] = useState3(defaultEmail);
  const [code, setCode] = useState3("");
  const [pending, setPending] = useState3(null);
  const [error, setError] = useState3("");
  const [isResent, setIsResent] = useState3(false);
  const isBusy = disabled || pending !== null;
  async function run(action, operation) {
    setError("");
    setPending(action);
    try {
      await operation();
      return true;
    } catch (error) {
      setError(errorMessage(error));
      return false;
    } finally {
      setPending(null);
    }
  }
  async function requestCode(event) {
    event.preventDefault();
    const address = email.trim();
    if (await run("request", () => onRequestCode(address))) {
      setEmail(address);
      setCode("");
      setIsResent(false);
      setStep("code");
    }
  }
  async function resendCode() {
    setIsResent(false);
    if (await run("resend", () => onRequestCode(email))) {
      setCode("");
      setIsResent(true);
    }
  }
  async function verifyCode(value) {
    if (isVerifyingRef.current || value.length !== codeLength)
      return;
    isVerifyingRef.current = true;
    setIsResent(false);
    await run("verify", () => onVerifyCode(email, value));
    isVerifyingRef.current = false;
  }
  function changeEmail() {
    setStep("email");
    setCode("");
    setError("");
    setIsResent(false);
  }
  const errorAlert = error && /* @__PURE__ */ jsxs2(Alert2, {
    variant: "destructive",
    children: [
      /* @__PURE__ */ jsx2(AlertTitle2, {
        children: "Request failed"
      }),
      /* @__PURE__ */ jsx2(AlertDescription2, {
        children: error
      })
    ]
  });
  return /* @__PURE__ */ jsxs2(Card2, {
    density,
    children: [
      /* @__PURE__ */ jsxs2(CardHeader2, {
        children: [
          /* @__PURE__ */ jsx2(CardTitle2, {
            children: title
          }),
          /* @__PURE__ */ jsx2(CardDescription2, {
            children: step === "email" ? description ?? "Enter your email to receive a sign-in code." : `We sent a code to ${email}.`
          })
        ]
      }),
      /* @__PURE__ */ jsx2(CardContent2, {
        children: step === "email" ? /* @__PURE__ */ jsx2("form", {
          id: `${idPrefix}-request`,
          name: `${idPrefix}-request`,
          method: "post",
          onSubmit: requestCode,
          "aria-label": title,
          "aria-busy": pending !== null,
          children: /* @__PURE__ */ jsxs2(FieldGroup2, {
            children: [
              /* @__PURE__ */ jsxs2(Field2, {
                "data-disabled": isBusy,
                children: [
                  /* @__PURE__ */ jsx2(FieldLabel2, {
                    htmlFor: `${idPrefix}-email`,
                    children: "Email"
                  }),
                  /* @__PURE__ */ jsx2(Input2, {
                    id: `${idPrefix}-email`,
                    name: `${idPrefix}-email`,
                    type: "email",
                    autoComplete: "username",
                    required: true,
                    value: email,
                    onChange: (event) => setEmail(event.target.value),
                    disabled: isBusy
                  })
                ]
              }),
              errorAlert,
              /* @__PURE__ */ jsxs2(Button2, {
                type: "submit",
                disabled: isBusy,
                loading: pending === "request",
                children: [
                  /* @__PURE__ */ jsx2(ArrowUpIcon, {
                    "data-icon": "inline-start"
                  }),
                  "Send code"
                ]
              }),
              alternativeActions
            ]
          })
        }) : /* @__PURE__ */ jsx2("form", {
          id: `${idPrefix}-verify`,
          name: `${idPrefix}-verify`,
          method: "post",
          onSubmit: (event) => {
            event.preventDefault();
            verifyCode(code);
          },
          "aria-label": "Verify code",
          "aria-busy": pending !== null,
          children: /* @__PURE__ */ jsxs2(FieldGroup2, {
            children: [
              /* @__PURE__ */ jsxs2(Field2, {
                "data-disabled": isBusy,
                children: [
                  /* @__PURE__ */ jsx2(FieldLabel2, {
                    htmlFor: `${idPrefix}-code`,
                    children: "Verification code"
                  }),
                  /* @__PURE__ */ jsx2(InputOTP, {
                    id: `${idPrefix}-code`,
                    name: `${idPrefix}-code`,
                    maxLength: codeLength,
                    pattern: Qt,
                    inputMode: "numeric",
                    autoComplete: "one-time-code",
                    autoFocus: true,
                    value: code,
                    onChange: setCode,
                    onComplete: (value) => void verifyCode(value),
                    "aria-invalid": error ? true : undefined,
                    disabled: isBusy,
                    children: /* @__PURE__ */ jsx2(InputOTPGroup, {
                      children: Array.from({ length: codeLength }, (_, index) => /* @__PURE__ */ jsx2(InputOTPSlot, {
                        index
                      }, index))
                    })
                  }),
                  /* @__PURE__ */ jsxs2(FieldDescription2, {
                    children: [
                      "Enter the ",
                      codeLength,
                      "-digit code from the email."
                    ]
                  })
                ]
              }),
              errorAlert,
              /* @__PURE__ */ jsx2(FieldDescription2, {
                role: "status",
                className: "empty:hidden",
                children: isResent ? "A new code is on its way." : ""
              }),
              /* @__PURE__ */ jsxs2(Button2, {
                type: "submit",
                disabled: isBusy || code.length !== codeLength,
                loading: pending === "verify",
                children: [
                  /* @__PURE__ */ jsx2(CheckIcon, {
                    "data-icon": "inline-start"
                  }),
                  "Verify"
                ]
              }),
              /* @__PURE__ */ jsxs2("div", {
                className: "flex flex-wrap gap-control-gap *:grow",
                children: [
                  /* @__PURE__ */ jsxs2(Button2, {
                    type: "button",
                    variant: "ghost",
                    onClick: changeEmail,
                    disabled: isBusy,
                    children: [
                      /* @__PURE__ */ jsx2(ArrowLeftIcon, {
                        "data-icon": "inline-start",
                        className: "rtl:rotate-180"
                      }),
                      "Use a different email"
                    ]
                  }),
                  /* @__PURE__ */ jsxs2(Button2, {
                    type: "button",
                    variant: "ghost",
                    onClick: resendCode,
                    disabled: isBusy,
                    loading: pending === "resend",
                    children: [
                      /* @__PURE__ */ jsx2(RotateCcwIcon, {
                        "data-icon": "inline-start"
                      }),
                      "Resend code"
                    ]
                  })
                ]
              })
            ]
          })
        })
      }),
      footer && /* @__PURE__ */ jsx2(CardFooter2, {
        children: footer
      })
    ]
  });
}
export {
  EmailCodeAuthForm,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot
};
