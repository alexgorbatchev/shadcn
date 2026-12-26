import { describe, it } from "bun:test";
import { RuleTester } from "oxlint/plugins-dev";
import { iconTextRule } from "../iconTextRule";

RuleTester.describe = describe;
RuleTester.it = it;

const tester = new RuleTester({ languageOptions: { parserOptions: { lang: "tsx" } } });
const jsx = (body: string): string => `import { CheckIcon, Clock, XIcon } from "lucide-react"; const view = ${body};`;

tester.run("icon-text", iconTextRule, {
  valid: [
    ["IconText aligns the icon", `<IconText startEnhancer={<CheckIcon />}>Answered</IconText>`],
    ["a component places the icon it is given", `<Button><CheckIcon />Save</Button>`],
    ["an alert places its icon", `<Alert><CheckIcon /><AlertTitle>{title}</AlertTitle></Alert>`],
    [
      "IconSlot holds the icon of a row with more columns",
      `<div className="flex items-start gap-2"><IconSlot><CheckIcon /></IconSlot><p>{title}</p><time>{date}</time></div>`,
    ],
    [
      "an icon in a grid cell of its own",
      `<a className="grid grid-cols-[1fr_auto]"><time className="col-start-2 row-start-1">{date}</time><span className="col-start-2 row-start-2"><CheckIcon /></span></a>`,
    ],
    ["a row of icons without text", `<div className="flex items-center gap-2"><CheckIcon /><XIcon /></div>`],
    ["a row of controls", `<div className="flex items-center"><Button><XIcon />Close</Button><p>{title}</p></div>`],
    [
      "an icon above its text",
      `<div className="flex flex-col items-center"><CheckIcon className="mb-2" /><p>Done</p></div>`,
    ],
    ["an icon above its text in a grid", `<div className="grid justify-items-center"><CheckIcon /><p>Done</p></div>`],
    ["an icon or a text, never both", `<span className="flex">{isDone ? <CheckIcon /> : label}</span>`],
    ["an icon that stands in for missing content", `<span className="flex">{children ?? <CheckIcon />}</span>`],
    [
      "an icon with a text for screen readers",
      `<span className="flex"><CheckIcon /><span className="sr-only">Done</span></span>`,
    ],
    [
      "a picture tile beside a heading",
      `<div className="flex items-center"><div className="flex size-9 bg-primary"><CheckIcon /></div><h1>App</h1></div>`,
    ],
    ["a badge over an icon", `<span className="relative inline-flex size-4"><CheckIcon /><span>{count}</span></span>`],
    [
      "an icon among controls",
      `<div className="flex items-center"><p>{title}</p><Button>Speed</Button><CheckIcon /></div>`,
    ],
    ["a selector that leaves icons out", `<Row className="[&>:not(svg,[data-slot])]:my-1"><p>{title}</p></Row>`],
    ["a chart in a row", `<div className="flex"><svg role="img" className="mt-2" /><p>Sales</p></div>`],
    ["a list rendered next to an icon", `<div className="flex"><CheckIcon />{items.map(renderItem)}</div>`],
  ]
    .map(([name, code]) => ({ name, code: jsx(code) }))
    .concat({
      name: "an icon over a field held in a variable",
      code: `import { SearchIcon } from "lucide-react"; const input = <Input />; const view = <div className="relative">{input}<SearchIcon className="absolute top-1/2" /></div>;`,
    }),
  invalid: [
    ["a row of an icon and text", `<div className="flex items-center gap-2"><CheckIcon />Answered</div>`, "manualRow"],
    [
      "a row with several lines",
      `<div className="flex gap-2"><Clock /><div><strong>Answered</strong><p>{date}</p></div></div>`,
      "manualRow",
    ],
    [
      "a wrapped icon",
      `<p className="inline-flex gap-1"><span className="shrink-0"><XIcon size={12} /></span>{error}</p>`,
      "manualRow",
    ],
    [
      "a small coloured mark",
      `<p className="flex"><span className="size-[18px] bg-success"><CheckIcon /></span>Ready</p>`,
      "manualRow",
    ],
    ["a row by condition", `<div className={cn("gap-2", isOpen && "flex")}><CheckIcon />{title}</div>`, "manualRow"],
    ["an icon under a condition", `<p className="flex">{isDone && <CheckIcon />}{title}</p>`, "manualRow"],
    ["a spinner with a message", `<p className="flex items-center gap-2"><Spinner />Loading…</p>`, "manualRow"],
    ["a drawn icon", `<p className="flex"><svg className="size-4" />{label}</p>`, "manualRow"],
    [
      "a centred row around IconSlot",
      `<div className="flex items-center"><IconSlot><CheckIcon /></IconSlot><p>{title}</p></div>`,
      "centredSlot",
    ],
    [
      "an icon positioned by hand inside an alert title",
      `<AlertTitle><span className="block ps-6"><span className="absolute inset-y-0 start-panel flex items-center"><Icon size={16} /></span>{capitalize(title)}</span></AlertTitle>`,
      "iconOffset",
    ],
    [
      "an icon passed in by its name",
      `<li className="flex gap-2"><span>{item.icon}</span><p>{item.title}</p></li>`,
      "manualRow",
    ],
    [
      "a row whose layout depends on a condition",
      `<div className={cn("gap-2", isRow && "flex", isWide ? "p-2" : ["p-1"])}><CheckIcon /><p>{title}</p></div>`,
      "manualRow",
    ],
    [
      "a row described by a template",
      "<div className={`flex ${isWide ? 'gap-4' : 'gap-2'}`}><CheckIcon /><p>{title}</p></div>",
      "manualRow",
    ],
    [
      "an icon or a fallback beside a text",
      `<div className="flex">{mark || <CheckIcon />}<p>Done</p></div>`,
      "manualRow",
    ],
    ["a text in a fragment", `<div className="flex"><CheckIcon /><>{/* The name. */}Done</></div>`, "manualRow"],
    [
      "an icon nudged through a template selector",
      "<Alert className={`[&>svg]:top-1 ${className}`}><AlertTitle>{title}</AlertTitle></Alert>",
      "iconOffset",
    ],
    ["an icon nudged on its own", `<Link icon={<CheckIcon className="mt-0.5" />} />`, "iconOffset"],
    ["an icon nudged inside a component", `<Button><CheckIcon className="mt-0.5" />Save</Button>`, "iconOffset"],
    [
      "an icon nudged through a selector",
      `<Alert className="[&>svg]:top-1"><AlertTitle>{title}</AlertTitle></Alert>`,
      "iconOffset",
    ],
  ].map(([name, code, messageId]) => ({ name, code: jsx(code), errors: [{ messageId }] })),
});

tester.run("icon-text with media components", iconTextRule, {
  valid: [{ code: jsx(`<div className="flex"><CoinIcon /><p>{coin}</p></div>`), options: [{ media: ["CoinIcon"] }] }],
  invalid: [
    { code: jsx(`<div className="flex"><CoinIcon /><p>{coin}</p></div>`), errors: [{ messageId: "manualRow" }] },
  ],
});
