import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { getInitials } from "../getInitials";

test.each([
  ["Sam Rivera", "SR"],
  ["  sam   de la rivera ", "SR"],
  ["Alex", "AL"],
  ["é", "É"],
  ["?", "?"],
  ["", ""],
])("the initials of %j are %j", (name, initials) => {
  expect(getInitials(name)).toBe(initials);
});
