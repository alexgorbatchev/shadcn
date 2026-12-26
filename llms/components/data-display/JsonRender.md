# JsonRender

Story: @alexgorbatchev/shadcn/components/data-display/JsonRender
Source: src/components/stories/data-display/JsonRender.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/JsonRender.stories.tsx)

## Public imports

```tsx
import { components } from "@alexgorbatchev/shadcn/json-render";
import { componentDefinitions } from "@alexgorbatchev/shadcn/json-render/catalog";
```

## Supporting imports

```tsx
import { useState, type ReactElement } from "react";
import { createStateStore, defineCatalog, type Spec } from "@json-render/core";
import { JSONUIProvider, Renderer, defineRegistry } from "@json-render/react";
import { schema } from "@json-render/react/schema";
```

## Default component

```tsx
JsonExample
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Form

```tsx
{
    args: {
        spec: {
            root: "form",
            elements: {
                form: {
                    type: "Stack",
                    props: {},
                    children: [
                        "input",
                        "textarea",
                        "select",
                        "checkbox",
                        "radio",
                        "switch",
                        "slider",
                        "toggle",
                        "toggles",
                        "buttons",
                    ],
                },
                input: { type: "Input", props: { label: "Name", value: "Ada" } },
                textarea: { type: "Textarea", props: { label: "Notes", value: "Initial notes" } },
                select: { type: "Select", props: { label: "Plan", options: ["Free", "Pro"], value: "Free" } },
                checkbox: { type: "Checkbox", props: { label: "Agree" } },
                radio: { type: "Radio", props: { label: "Frequency", options: ["Daily", "Weekly"] } },
                switch: { type: "Switch", props: { label: "Notifications" } },
                slider: { type: "Slider", props: { label: "Volume", min: 0, max: 10 } },
                toggle: { type: "Toggle", props: { label: "Bold" } },
                toggles: {
                    type: "ToggleGroup",
                    props: {
                        type: "multiple",
                        items: [
                            { label: "Left", value: "left" },
                            { label: "Right", value: "right" },
                        ],
                    },
                },
                buttons: {
                    type: "ButtonGroup",
                    props: {
                        buttons: [
                            { label: "Day", value: "day" },
                            { label: "Month", value: "month" },
                        ],
                    },
                },
            },
        },
    }
}
```

### Overlays

```tsx
{
    args: {
        spec: {
            root: "root",
            elements: {
                root: {
                    type: "Stack",
                    props: {},
                    children: ["tabs", "accordion", "collapse", "tooltip", "popover", "dropdown"],
                },
                tabs: {
                    type: "Tabs",
                    props: {
                        tabs: [
                            { value: "one", label: "First tab" },
                            { value: "two", label: "Second tab" },
                        ],
                    },
                },
                accordion: {
                    type: "Accordion",
                    props: {
                        type: "multiple",
                        items: [
                            { title: "Details", content: "Expanded details" },
                            { title: "More", content: "More details" },
                        ],
                    },
                },
                collapse: { type: "Collapsible", props: { title: "Import options", defaultOpen: false }, children: ["text"] },
                text: { type: "Text", props: { text: "Existing records are kept during import." } },
                tooltip: { type: "Tooltip", props: { content: "Keyboard help", text: "Help trigger" } },
                popover: { type: "Popover", props: { trigger: "Show popover", content: "Popover content" } },
                dropdown: {
                    type: "DropdownMenu",
                    props: { label: "Open menu", items: [{ label: "Choose item", value: "item" }] },
                },
            },
        },
    }
}
```

### Display

```tsx
{
    args: {
        spec: {
            root: "card",
            elements: {
                card: {
                    type: "Card",
                    props: { title: "Archive", description: "Rendered from JSON", maxWidth: "full" },
                    children: ["measurementHeading", "grid", "table", "progress", "spinner", "skeleton", "separator", "carousel"],
                },
                measurementHeading: {
                    type: "Grid",
                    props: { columns: 2, align: "baseline" },
                    children: ["heading", "text"],
                },
                grid: {
                    type: "Grid",
                    props: { columns: 2 },
                    children: ["badge", "alert", "avatar", "image", "link", "button"],
                },
                heading: { type: "Heading", props: { text: "Measurements", level: "h2" } },
                text: { type: "Text", props: { text: "Last updated today", variant: "muted" } },
                badge: { type: "Badge", props: { text: "Ready", variant: "secondary" } },
                alert: { type: "Alert", props: { title: "Synced", message: "All records imported", type: "success" } },
                avatar: { type: "Avatar", props: { name: "Ada Lovelace" } },
                image: {
                    type: "Image",
                    props: {
                        src: new URL("../fixtures/avatar.svg", import.meta.url).href,
                        alt: "Profile",
                        width: 40,
                        height: 40,
                    },
                },
                link: { type: "Link", props: { label: "Read documentation", href: "#docs" } },
                button: { type: "Button", props: { label: "Sync records", variant: "secondary", icon: "refresh-cw" } },
                table: {
                    type: "Table",
                    props: { caption: "Measurements", columns: ["Day", "Score"], rows: [["Monday", "80"]] },
                },
                progress: { type: "Progress", props: { value: 50, max: 100, label: "Import progress" } },
                spinner: { type: "Spinner", props: { size: "md", label: "Loading records" } },
                skeleton: { type: "Skeleton", props: { width: "100%", height: "20px" } },
                separator: { type: "Separator", props: {} },
                carousel: {
                    type: "Carousel",
                    props: {
                        items: [
                            { title: "First slide", description: "First record" },
                            { title: "Second slide", description: "Second record" },
                        ],
                    },
                },
            },
        },
    }
}
```

### BoundForm

```tsx
{
    args: {
        state: {
            name: "Ada",
            notes: "Initial notes",
            plan: "Free",
            agree: false,
            frequency: "Daily",
            notifications: false,
            volume: 0,
            bold: false,
            position: "left",
            period: "day",
        },
        spec: {
            root: "root",
            elements: {
                root: {
                    type: "Stack",
                    props: {},
                    children: [
                        "input",
                        "textarea",
                        "select",
                        "checkbox",
                        "radio",
                        "switch",
                        "slider",
                        "toggle",
                        "toggles",
                        "buttons",
                    ],
                },
                input: {
                    type: "Input",
                    props: {
                        label: "Name",
                        value: { $bindState: "/name" },
                        checks: [{ type: "required", message: "Name required" }],
                        validateOn: "change",
                    },
                },
                textarea: {
                    type: "Textarea",
                    props: {
                        label: "Notes",
                        value: { $bindState: "/notes" },
                        checks: [{ type: "required", message: "Notes required" }],
                        validateOn: "blur",
                    },
                },
                select: {
                    type: "Select",
                    props: {
                        label: "Plan",
                        options: ["Free", "Pro"],
                        value: { $bindState: "/plan" },
                        checks: [{ type: "required", message: "Plan required" }],
                    },
                },
                checkbox: {
                    type: "Checkbox",
                    props: {
                        label: "Agree",
                        checked: { $bindState: "/agree" },
                        checks: [{ type: "matches", args: { other: true }, message: "Agreement required" }],
                    },
                },
                radio: {
                    type: "Radio",
                    props: {
                        label: "Frequency",
                        options: ["Daily", "Weekly"],
                        value: { $bindState: "/frequency" },
                        checks: [{ type: "required", message: "Frequency required" }],
                    },
                },
                switch: {
                    type: "Switch",
                    props: {
                        label: "Notifications",
                        checked: { $bindState: "/notifications" },
                        checks: [{ type: "matches", args: { other: true }, message: "Notification preference required" }],
                    },
                },
                slider: { type: "Slider", props: { label: "Volume", min: 0, max: 10, value: { $bindState: "/volume" } } },
                toggle: { type: "Toggle", props: { label: "Bold", pressed: { $bindState: "/bold" } } },
                toggles: {
                    type: "ToggleGroup",
                    props: {
                        type: "multiple",
                        value: { $bindState: "/position" },
                        items: [
                            { label: "Left", value: "left" },
                            { label: "Right", value: "right" },
                        ],
                    },
                },
                buttons: {
                    type: "ButtonGroup",
                    props: {
                        selected: { $bindState: "/period" },
                        buttons: [
                            { label: "Day", value: "day" },
                            { label: "Month", value: "month" },
                        ],
                    },
                },
            },
        },
    }
}
```

### MissingBoundValues

```tsx
{
    args: { ...BoundForm.args, state: {} }
}
```

### PaginationAndDialog

```tsx
{
    args: {
        state: { page: 1, show: false, drawer: false },
        spec: {
            root: "root",
            elements: {
                root: { type: "Stack", props: {}, children: ["pagination", "open", "dialog", "openDrawer", "drawer"] },
                pagination: { type: "Pagination", props: { page: { $bindState: "/page" }, totalPages: 20 } },
                open: {
                    type: "Button",
                    props: { label: "Open dialog", icon: "panel-top" },
                    on: { press: { action: "setState", params: { statePath: "/show", value: true } } },
                },
                dialog: {
                    type: "Dialog",
                    props: { title: "Confirm import", description: "Import your records", openPath: "/show" },
                },
                openDrawer: {
                    type: "Button",
                    props: { label: "Open drawer", icon: "panel-bottom" },
                    on: { press: { action: "setState", params: { statePath: "/drawer", value: true } } },
                },
                drawer: {
                    type: "Drawer",
                    props: { title: "Archive details", description: "Stored records", openPath: "/drawer" },
                },
            },
        },
    }
}
```

### TypographyAndPlaceholders

```tsx
{
    args: {
        spec: {
            root: "root",
            elements: {
                root: {
                    type: "Stack",
                    props: { direction: "horizontal", gap: "lg", align: "center", justify: "between" },
                    children: [
                        "small",
                        "medium",
                        "large",
                        "empty",
                        "placeholder",
                        "avatar",
                        "spinner",
                        "skeleton",
                        "progress",
                        "separator",
                        "table",
                    ],
                },
                small: {
                    type: "Card",
                    props: { maxWidth: "sm", centered: true, title: "Small card" },
                    children: ["h1", "caption", "alert"],
                },
                medium: {
                    type: "Card",
                    props: { maxWidth: "md", description: "Medium card" },
                    children: ["h3", "lead", "warning"],
                },
                large: { type: "Card", props: { maxWidth: "lg" }, children: ["h4", "code", "info"] },
                empty: { type: "Card", props: {}, children: ["body", "badge"] },
                h1: { type: "Heading", props: { text: "Page heading", level: "h1" } },
                h3: { type: "Heading", props: { text: "Section heading", level: "h3" } },
                h4: { type: "Heading", props: { text: "Detail heading", level: "h4" } },
                caption: { type: "Text", props: { text: "Caption", variant: "caption" } },
                lead: { type: "Text", props: { text: "Lead paragraph", variant: "lead" } },
                code: { type: "Text", props: { text: "const ready = true", variant: "code" } },
                body: { type: "Text", props: { text: "Body paragraph" } },
                badge: { type: "Badge", props: { text: "Default badge" } },
                alert: { type: "Alert", props: { title: "Import failed", type: "error" } },
                warning: { type: "Alert", props: { title: "Warning", type: "warning" } },
                info: { type: "Alert", props: { title: "Default notice" } },
                placeholder: { type: "Image", props: { src: null, alt: "Missing photograph" } },
                avatar: { type: "Avatar", props: { name: "", size: "lg" } },
                spinner: { type: "Spinner", props: { size: "sm" } },
                skeleton: { type: "Skeleton", props: { rounded: true } },
                progress: { type: "Progress", props: { value: 20 } },
                separator: { type: "Separator", props: { orientation: "vertical" } },
                table: { type: "Table", props: { columns: ["Name"], rows: [["Ada"]] } },
            },
        },
    }
}
```

### InitialSelections

```tsx
{
    args: {
        spec: {
            root: "root",
            elements: {
                root: {
                    type: "Grid",
                    props: { columns: 1, gap: "sm" },
                    children: [
                        "buttons",
                        "tabs",
                        "toggles",
                        "pagination",
                        "slider",
                        "accordion",
                        "image",
                        "avatar",
                        "spinner",
                        "button",
                    ],
                },
                buttons: {
                    type: "ButtonGroup",
                    props: {
                        selected: "month",
                        buttons: [
                            { label: "Day view", value: "day" },
                            { label: "Month view", value: "month" },
                        ],
                    },
                },
                tabs: {
                    type: "Tabs",
                    props: {
                        value: "second",
                        tabs: [
                            { label: "One", value: "first" },
                            { label: "Two", value: "second" },
                        ],
                    },
                },
                toggles: { type: "ToggleGroup", props: { value: "", items: [{ label: "Pin", value: "pin", icon: "pin" }] } },
                pagination: { type: "Pagination", props: { totalPages: 3 } },
                slider: { type: "Slider", props: { value: 20 } },
                accordion: { type: "Accordion", props: { items: [{ title: "Single details", content: "Single expanded" }] } },
                image: {
                    type: "Image",
                    props: { src: new URL("../fixtures/avatar.svg", import.meta.url).href, alt: "Small profile" },
                },
                avatar: {
                    type: "Avatar",
                    props: { name: "Ada", size: "sm", src: new URL("../fixtures/avatar.svg", import.meta.url).href },
                },
                spinner: { type: "Spinner", props: { size: "lg", label: "Large loader" } },
                button: { type: "Button", props: { label: "Delete", variant: "danger", icon: "trash", disabled: true } },
            },
        },
    }
}
```

### FullWidthTextFields

```tsx
{
    args: {
        spec: {
            root: "fields",
            elements: {
                fields: { type: "Stack", props: { align: "start" }, children: ["name", "notes"] },
                name: { type: "Input", props: { label: "Full width name" } },
                notes: { type: "Textarea", props: { label: "Full width notes" } },
            },
        },
    }
}
```

### TableInStack

```tsx
{
    args: {
        spec: {
            root: "root",
            elements: {
                root: {
                    type: "Stack",
                    props: { direction: null, gap: null, align: null, justify: null, className: null },
                    children: [...tableAlignments.map((alignment) => `stack-${alignment}`), "wide-stack"],
                },
                ...Object.fromEntries(tableAlignments.flatMap((alignment) => [
                    [
                        `stack-${alignment}`,
                        {
                            type: "Stack",
                            props: { align: alignment === "default" ? null : alignment },
                            children: [`table-${alignment}`],
                        },
                    ],
                    [
                        `table-${alignment}`,
                        {
                            type: "Table",
                            props: {
                                caption: `Benchmarks aligned ${alignment}`,
                                columns: ["Option", "Latency", "Cost"],
                                rows: [
                                    ["Blue-green", "120 ms", "$40"],
                                    ["Canary", "95 ms", "$55"],
                                ],
                            },
                        },
                    ],
                ])),
                "wide-stack": { type: "Stack", props: { align: null }, children: ["wide-table"] },
                "wide-table": {
                    type: "Table",
                    props: {
                        caption: "Wide benchmarks",
                        columns: wideColumns,
                        rows: [wideColumns.map((_, index) => `measured value ${index + 1}`)],
                    },
                },
            },
        },
    }
}
```

### TabsWithPanels

```tsx
{
    args: {
        spec: {
            root: "tabs",
            elements: {
                tabs: {
                    type: "Tabs",
                    props: {
                        tabs: [
                            { value: "summary", label: "Summary" },
                            { value: "risks", label: "Risks" },
                        ],
                    },
                    children: ["summary", "risks", "footer"],
                },
                summary: { type: "Text", props: { text: "Summary panel content" } },
                risks: { type: "Collapsible", props: { title: "Risk details", defaultOpen: true }, children: ["risk-text"] },
                "risk-text": { type: "Text", props: { text: "Risks panel content" } },
                footer: { type: "Text", props: { text: "Shown under every tab" } },
            },
        },
    }
}
```

### WideTabsOnPhone

```tsx
{
    args: {
        spec: {
            root: "tabs",
            elements: {
                tabs: {
                    type: "Tabs",
                    props: {
                        defaultValue: "summary",
                        tabs: [
                            { label: "Summary", value: "summary" },
                            { label: "Architecture", value: "architecture" },
                            { label: "Task lifecycle", value: "lifecycle" },
                            { label: "Phases and open questions", value: "phases" },
                        ],
                    },
                },
            },
        },
    },
    decorators: [
        (Story) => (<div data-testid="phone" className="w-full max-w-80">
        <Story />
      </div>),
    ]
}
```

### GridReflow

```tsx
{
    render: () => <GridReflowExample />
}
```

### GridMinColumnWidth

```tsx
{
    decorators: [
        (Story) => (<div style={{ width: "342px" }}>
        <Story />
      </div>),
    ],
    args: {
        spec: {
            ...rolloutGrid,
            elements: {
                ...rolloutGrid.elements,
                grid: {
                    type: "Grid",
                    props: { columns: 3, gap: "md", minColumnWidth: "xs" },
                    children: ["card0", "card1", "card2"],
                },
            },
        },
    }
}
```
