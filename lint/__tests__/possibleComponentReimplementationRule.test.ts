import { describe, it } from "bun:test";
import { RuleTester } from "oxlint/plugins-dev";
import { possibleComponentReimplementationRule } from "../possibleComponentReimplementationRule";

RuleTester.describe = describe;
RuleTester.it = it;

const tester = new RuleTester({ languageOptions: { parserOptions: { lang: "tsx" } } });

tester.run("possible-component-reimplementation", possibleComponentReimplementationRule, {
  valid: [
    'const view = <div role="dialog" aria-modal="true" />;',
    'const view = <div role="dialog" onKeyDown={event => event.key === "Escape" && close()} />;',
    'const view = <div role="dialog" aria-modal="false" onKeyDown={event => event.key === "Escape" && close()} />;',
    'const view = <div role="dialog" aria-modal="true" onKeyDown={event => log("Escape", event.key)} />;',
    'const view = <div role="listbox" onKeyDown={event => event.key === "ArrowDown" && move()} />;',
    'const view = <List role="listbox" aria-activedescendant={active} onKeyDown={event => event.key === "ArrowDown" && move()} />;',
  ],
  invalid: [
    [
      'const view = <div role="dialog" aria-modal={true} onKeyDown={event => event.key === "Escape" && close()} />;',
      "Dialog",
    ],
    [
      'function keyboard(event) { switch (event.key) { case "Escape": close(); } } const view = <div role="alertdialog" aria-modal="true" onKeyDown={keyboard} />;',
      "AlertDialog",
    ],
    [
      'const keyboard = event => "ArrowDown" === event["key"] && move(); const view = <input role="combobox" aria-expanded={open} aria-controls="options" onKeyDown={keyboard} />;',
      "Combobox",
    ],
    [
      'const view = <div role="listbox" aria-activedescendant={active} onKeyDownCapture={event => event.key === "ArrowUp" && move()} />;',
      "Select or Combobox",
    ],
  ].map(([code, replacement]) => ({ code, errors: [{ messageId: "reimplementation", data: { replacement } }] })),
});
