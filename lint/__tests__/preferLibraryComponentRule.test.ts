import { describe, it } from "bun:test";
import { RuleTester } from "oxlint/plugins-dev";
import { preferLibraryComponentRule } from "../preferLibraryComponentRule";

RuleTester.describe = describe;
RuleTester.it = it;

const tester = new RuleTester({ languageOptions: { parserOptions: { lang: "tsx" } } });

tester.run("prefer-library-component", preferLibraryComponentRule, {
  valid: [
    'import { Button as Save } from "@alexgorbatchev/shadcn"; const view = <Save>Save</Save>;',
    'import { Item as Row } from "@alexgorbatchev/shadcn"; const view = <Row render={<button aria-pressed />} />;',
    'import { ItemLink } from "@alexgorbatchev/shadcn"; const view = <ItemLink render={<button />} />;',
    'import { AppShell } from "@alexgorbatchev/shadcn"; const view = <AppShell navigation={tabs.map(tab => ({ ...tab, render: <button /> }))} />;',
    'import type { Dialog } from "@base-ui/react/dialog"; import { type Popover } from "@base-ui/react";',
    'import { useRender } from "@base-ui/react/use-render";',
    'const view = <form><input type="hidden" name="token" /><input hidden type="file" /></form>;',
    'const view = <><select multiple name="tags" /><select size={3} /><input type={kind} /><input {...props} /><input type="text" {...props} /></>;',
  ],
  invalid: [
    ['import { Dialog as Modal } from "@base-ui/react/dialog";', "Dialog"],
    ['import { Menu } from "@base-ui/react";', "DropdownMenu"],
    ['import * as Select from "@radix-ui/react-select";', "Select"],
    ['import { Checkbox as Check } from "radix-ui";', "Checkbox"],
  ].map(([code, replacement]) => ({ code, errors: [{ messageId: "primitive", data: { replacement } }] })),
});

tester.run("prefer-library-component native controls", preferLibraryComponentRule, {
  valid: [],
  invalid: [
    ['const view = <button type="submit">Save</button>;', "Button", "button"],
    ['const view = <input name="email" />;', "Input", "input"],
    ['const view = <input {...props} type={"checkbox"} />;', "Checkbox", "input"],
    ['const view = <textarea name="comment" />;', "Textarea", "textarea"],
    ['const view = <select name="country" />;', "Select", "select"],
    ['import { Item } from "./Item"; const view = <Item render={<button />} />;', "Button", "button"],
    [
      'import { Item } from "@alexgorbatchev/shadcn"; function row(Item: any) { return <Item render={<button />} />; }',
      "Button",
      "button",
    ],
  ].map(([code, replacement, tag]) => ({ code, errors: [{ messageId: "native", data: { replacement, tag } }] })),
});
