import { describe, it } from "bun:test";
import { RuleTester } from "oxlint/plugins-dev";
import { noHandStylingRule } from "../noHandStylingRule";

RuleTester.describe = describe;
RuleTester.it = it;

const tester = new RuleTester({ languageOptions: { parserOptions: { lang: "tsx" } } });

tester.run("no-hand-styling", noHandStylingRule, {
  valid: [
    ["classes that place and size", `<div className="flex min-w-0 max-w-3xl items-center gap-2 px-4 pt-3" />`],
    ["classes that place a component", `<Button className="ms-auto w-full" />`],
    ["the arrangement of a text", `<p className="text-center text-balance whitespace-nowrap truncate" />`],
    ["a text for screen readers", `<span className="sr-only">Loading</span>`],
    ["the prose of the library", `<div className="typeset typeset-compact" />`],
    ["the layout of a table", `<table className="border-separate border-spacing-2" />`],
    ["a layout class with a variant", `<div className="md:grid [&>svg]:shrink-0 empty:hidden" />`],
    ["an arbitrary layout property", `<div className="[grid-area:main] w-[calc(100%-2px)]" />`],
    ["a class handed in from outside", `<div className={cn("flex", className)} />`],
    ["a place worked out at run time", `<div style={{ left: x, top: y, "--gutter": gutter }} />`],
    ["a drawing", `<svg className="text-primary"><path className="fill-current stroke-2" /></svg>`],
    [
      "a layout class for a part inside a component",
      `<Dialog contentClassName="max-w-lg" classNames={{ body: "p-4" }} />`,
    ],
    ["an attribute that only names a style", `<Card tone="border" title="shadow-lg" />`],
  ]
    .map(([name, code]) => ({ name, code: `const view = ${code};` }))
    .concat(
      {
        name: "the names of variants that read like classes",
        code: `const row = cva("flex", { variants: { look: { outline: "gap-2" } }, compoundVariants: [{ look: "outline", class: "p-2" }], defaultVariants: { look: "outline" } }); const view = <div className={row({ look })} />;`,
      },
      {
        name: "the names of states that read like classes",
        code: `const PLACE = { underline: "mt-2" }; const view = <div className={PLACE[look]} />;`,
      },
      {
        name: "another entry of a map",
        code: `const LOOK = { place: "mt-2", tone: "bg-card" }; const view = <div className={LOOK.place} />;`,
      },
      {
        name: "a constant that names itself",
        code: `const place = cn("flex", place); const view = <div className={place} />;`,
      },
    ),
  invalid: [
    ["a surface", `<div className="flex bg-card p-4" />`, "bg-card"],
    ["an edge", `<header className="flex border-b" />`, "border-b"],
    ["a text style", `<p className="text-sm">{note}</p>`, "text-sm"],
    ["a text colour", `<span className="text-muted-foreground" />`, "text-muted-foreground"],
    ["a weight", `<strong className="block font-medium" />`, "font-medium"],
    ["aligned figures", `<td className="tabular-nums" />`, "tabular-nums"],
    ["a corner", `<div className="rounded" />`, "rounded"],
    ["a motion", `<li className="transition-opacity" />`, "transition-opacity"],
    ["a variant", `<a className="flex hover:underline" />`, "underline"],
    ["an important class", `<a className="!shadow-none" />`, "shadow-none"],
    ["a selector", `<div className="[&>p]:text-xs" />`, "text-xs"],
    ["an arbitrary property", `<div className="[color:red]" />`, "[color:red]"],
    ["a class by condition", `<div className={cn("flex", isOpen && "bg-muted")} />`, "bg-muted"],
    ["a class by an object", `<div className={cn({ "opacity-50": isOld })} />`, "opacity-50"],
    ["a class by a choice", `<div className={isOpen ? "p-2" : ["ring-2"]} />`, "ring-2"],
    ["a class in a template", "<div className={`flex ${isOpen ? 'cursor-pointer' : ''}`} />", "cursor-pointer"],
    ["a colour put together", "<div className={`bg-${tone}`} />", "bg-"],
    ["a class joined on", `<div className={"flex " + "italic"} />`, "italic"],
    ["a style object", `<div style={{ backgroundColor: color, left: 0 }} />`, "backgroundColor"],
    ["a style by condition", `<div style={isOld ? { opacity: 0.5 } : undefined} />`, "opacity"],
  ]
    .map(([name, code, style]) => ({
      name,
      code: `const view = ${code};`,
      errors: [{ messageId: "element", data: { style, name: /<(\w+)/.exec(code)?.[1] ?? "" } }],
    }))
    .concat(
      [
        ["a component", `const view = <Button className="bg-primary" />;`, "bg-primary", "Button"],
        [
          "a class for a part inside a component",
          `const view = <Field labelClassName="uppercase" />;`,
          "uppercase",
          "Field",
        ],
        [
          "classes by part",
          `const view = <Dialog classNames={{ header: "p-2", title: "text-lg" }} />;`,
          "text-lg",
          "Dialog",
        ],
        [
          "classes by state",
          `const view = <Calendar modifiersClassNames={{ booked: "[&>button]:line-through" }} />;`,
          "line-through",
          "Calendar",
        ],
        ["a part of a component", `const view = <Menu.Item className="text-xs" />;`, "text-xs", "Menu.Item"],
      ].map(([name, code, style, component]) => ({
        name,
        code,
        errors: [{ messageId: "component", data: { style, name: component } }],
      })),
      [
        ["a constant", `const bar = "flex border-t"; const view = <div className={bar} />;`, "border-t"],
        ["a map", `const LOOK = { on: "bg-card" } as const; const view = <div className={LOOK[state]} />;`, "bg-card"],
        ["an entry of a map", `const LOOK = { on: "bg-card" }; const view = <div className={LOOK.on} />;`, "bg-card"],
        [
          "variants",
          `const row = cva("flex", { variants: { look: { plain: "", framed: "border" } } }); const view = <div className={row({ look })} />;`,
          "border",
        ],
        [
          "variants that meet",
          `const row = cva("flex", { compoundVariants: [{ look: "a", className: "shadow-md" }] }); const view = <div className={cn(row())} />;`,
          "shadow-md",
        ],
        ["a style constant", `const look = { color: "red" }; const view = <div style={look} />;`, "color"],
      ].map(([name, code, style]) => ({
        name: `${name} of the same file`,
        code,
        errors: [{ messageId: "element", data: { style, name: "div" } }],
      })),
    ),
});
