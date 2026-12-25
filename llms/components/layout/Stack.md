# Stack

Stack arranges children along one axis without consumer classes. `gap` and `padding` accept the density-aware tokens none, control, panel-sm, panel, field, and section. `direction` is vertical or horizontal, or a breakpoint map such as `{ base: "vertical", md: "horizontal" }`. `align` and `justify` position children; `wrap` lets a row wrap. `grow` takes the remaining space of a parent Stack and lets content shrink, and `height` is auto, full (the parent's height), viewport, or min-viewport. Pass `render={<section />}`, `<ul />`, `<li />`, `<form />`, or `<main />` for semantic elements; props, handlers, and refs merge.

Story: @alexgorbatchev/shadcn/components/layout/Stack
Source: src/components/stories/layout/Stack.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/layout/Stack.stories.tsx)

## Public imports

```tsx
import { Badge, Button, Heading, ScrollArea, Stack, Text } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { CheckIcon, DownloadIcon, RefreshCwIcon, UserPlusIcon } from "lucide-react";
```

## React example

```tsx
import { Stack, Heading, Text } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <Stack gap="panel" render={<section aria-label="Profile" />}>
      <Heading level={2}>Profile</Heading>
      <Text tone="muted">Shown to everyone in the workspace.</Text>
      <Text>Members see your name and avatar.</Text>
    </Stack>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Cross-axis alignment of the children.
  align?: StackAlign;
  density?: Density;
  // Main axis; pass breakpoint values, such as `{ base: "vertical", md: "horizontal" }`, to change it responsively.
  direction?: ResponsiveValue<StackDirection>;
  gap?: LayoutSpacing;
  // Take the remaining space of a parent Stack; content may shrink below its intrinsic size.
  grow?: boolean;
  height?: LayoutHeight;
  // Main-axis distribution of the children.
  justify?: StackJustify;
  padding?: LayoutSpacing;
  wrap?: boolean;
}
```

## Default component

```tsx
Stack
```

## Story controls

```tsx
{
    direction: { control: "inline-radio", options: ["vertical", "horizontal"] },
    gap: { control: "select", options: ["none", "control", "panel-sm", "panel", "field", "section"] },
    padding: { control: "select", options: ["none", "control", "panel-sm", "panel", "field", "section"] },
    align: { control: "select", options: ["start", "center", "end", "stretch", "baseline"] },
    justify: { control: "select", options: ["start", "center", "end", "between"] },
    height: { control: "select", options: ["auto", "full", "viewport", "min-viewport"] },
}
```

## Default args

```tsx
{ gap: "panel" }
```

## Default render

```tsx
(args) => (<Stack {...args} render={<section aria-label="Profile"/>}>
      <Heading level={2}>Profile</Heading>
      <Text tone="muted">Shown to everyone in the workspace.</Text>
      <Text>Members see your name and avatar.</Text>
    </Stack>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Vertical

```tsx
{}
```

### CompactDensity

```tsx
{
    args: { density: "compact" }
}
```

### HeaderWithTrailingActions

```tsx
{
    args: { direction: "horizontal", justify: "between", align: "center", gap: "control", wrap: true },
    render: (args) => (<Stack {...args} render={<section aria-label="Section header"/>}>
      <Heading level={2}>Members</Heading>
      <Stack direction="horizontal" gap="control">
        <Button variant="outline">
          <DownloadIcon data-icon="inline-start"/>
          Export
        </Button>
        <Button>
          <UserPlusIcon data-icon="inline-start"/>
          Invite
        </Button>
      </Stack>
    </Stack>)
}
```

### Wrapping

```tsx
{
    args: { direction: "horizontal", gap: "control", wrap: true },
    decorators: [
        (Story) => (<div className="w-48">
        <Story />
      </div>),
    ],
    render: (args) => (<Stack {...args} render={<ul aria-label="Interests"/>}>
      {["Museums", "Live music", "Hiking", "Street food", "Cinema"].map((interest) => (<Stack key={interest} render={<li />}>
          <Badge variant="secondary">{interest}</Badge>
        </Stack>))}
    </Stack>)
}
```

### ResponsiveDirection

```tsx
{
    args: { direction: { base: "vertical", md: "horizontal" } },
    render: (args) => (<Stack {...args}>
      <Text>First</Text>
      <Text>Second</Text>
    </Stack>)
}
```

### FullHeightRegion

```tsx
{
    args: { height: "full", gap: "none" },
    decorators: [
        (Story) => (<div className="h-60 w-72 border border-border" data-scroll="none">
        <Story />
      </div>),
    ],
    render: (args) => (<Stack {...args}>
      <Stack padding="panel-sm">
        <Heading level={2}>Activity</Heading>
      </Stack>
      <ScrollArea grow aria-label="Activity log">
        <Stack padding="panel-sm" gap="control" render={<ol />}>
          {Array.from({ length: 30 }, (_, index) => (<Text key={index} render={<li />}>
              Update {index + 1}
            </Text>))}
        </Stack>
      </ScrollArea>
      <Stack padding="panel-sm" direction="horizontal" justify="end">
        <Button>
          <RefreshCwIcon data-icon="inline-start"/>
          Refresh
        </Button>
      </Stack>
    </Stack>)
}
```

### GrowingPane

```tsx
{
    args: { direction: "horizontal", gap: "panel", height: "full" },
    decorators: [
        (Story) => (<div className="h-24 w-96">
        <Story />
      </div>),
    ],
    render: (args) => (<Stack {...args}>
      <Text>Fixed</Text>
      <Stack grow padding="control" render={<section aria-label="Remaining space"/>}>
        <Text truncate>A very long description that must shrink to the remaining width instead of overflowing</Text>
      </Stack>
    </Stack>)
}
```

### FormElement

```tsx
{
    render: (args) => (<Stack {...args} render={<form aria-label="Rename" onSubmit={submitForm}/>}>
      <Text>Rename the workspace.</Text>
      <Button type="submit">
        <CheckIcon data-icon="inline-start"/>
        Save
      </Button>
    </Stack>)
}
```
