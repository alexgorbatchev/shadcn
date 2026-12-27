import { expect, test } from "bun:test";
import { createRequire } from "node:module";
import type { ReactElement } from "react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

// The library bundles the ES module; only a consumer's or tool's `require` loads the CommonJS file, which is patched too.
test("the patched input-otp loads from CommonJS and starts from its default value", () => {
  const { OTPInput } = createRequire(import.meta.url)("input-otp") as typeof import("input-otp");
  const html = renderToString(
    createElement(OTPInput, {
      maxLength: 3,
      defaultValue: "12",
      render: ({ slots }): ReactElement => createElement("p", null, slots.map(({ char }) => char ?? "-").join("")),
    }),
  );
  expect(html).toContain("<p>12-</p>");
});
