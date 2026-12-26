# PageBar

PageBar is a bar across a page or a pane with a rule on one edge: a header, a strip that carries a notice, or a pinned footer. `layout` is `row` for one line of controls, `stack` for rows under each other and `block` for one child that owns its layout. `sticky` keeps it at the top or bottom of its scrolling container, over its own `surface`. Render a page's header as `render={<header />}`. Use `PageHeader` for a page's title, `PanelHeader` for a panel's and `ActionBar` for the status and actions that end a form.

Story: @alexgorbatchev/shadcn/components/layout/PageBar
Source: src/components/stories/layout/PageBar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/PageBar.stories.tsx)

## Public imports

```tsx
import { Alert, AlertDescription, Button, Input, PageBar, Text } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { PageBar, Button, Text } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <PageBar data-testid="bar" render={<header />}>
      <Button variant="outline" size="sm">
        Back
      </Button>
      <Text size="sm" tone="muted" truncate>
        Observatory
      </Text>
    </PageBar>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  // The edge that carries the rule: `bottom` (the default) for a header, `top` for a footer.
  divider?: NonNullable<"top" | "bottom" | "none" | null | undefined>;
  // `row` (the default) is one line of controls, `stack` puts rows under each other, `block` leaves its child alone.
  layout?: NonNullable<"row" | "stack" | "block" | null | undefined>;
  // `default` lines the content up with a page column, `sm` fits a narrow pane, `none` leaves it to the content.
  padding?: NonNullable<"default" | "sm" | "none" | null | undefined>;
  // Keeps the bar at this edge of its scrolling container.
  sticky?: "top" | "bottom";
  // The surface the bar covers, so content scrolling under a sticky bar stays hidden.
  surface?: NonNullable<"card" | "background" | null | undefined>;
}
```

## Default component

```tsx
PageBar
```

## Story controls

```tsx
{
    layout: { control: "select", options: ["row", "stack", "block"] },
    padding: { control: "select", options: ["default", "sm", "none"] },
    divider: { control: "select", options: ["bottom", "top", "none"] },
    surface: { control: "select", options: ["background", "card"] },
    sticky: { control: "select", options: [undefined, "top", "bottom"] },
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Header

```tsx
{
    render: (args) => (<PageBar {...args} data-testid="bar" render={<header />}>
      <Button variant="outline" size="sm">
        Back
      </Button>
      <Text size="sm" tone="muted" truncate>
        Observatory
      </Text>
    </PageBar>)
}
```

### Stacked

```tsx
{
    render: () => (<div className="w-72">
      <PageBar layout="stack" padding="sm" data-testid="bar">
        <Text size="sm" weight="medium">
          Reports
        </Text>
        <Input aria-label="Search reports" placeholder="Search reports"/>
      </PageBar>
    </div>)
}
```

### Notice

```tsx
{
    render: () => (<PageBar layout="block">
      <Alert variant="destructive">
        <AlertDescription>The server does not answer. Your changes stay on this device.</AlertDescription>
      </Alert>
    </PageBar>)
}
```

### Sticky

```tsx
{
    render: () => (<div role="region" aria-label="Scrolling page" tabIndex={0} data-scroll="native" data-testid="scroller" className="h-72 overflow-y-auto border border-border">
      <PageBar sticky="top" data-testid="top" render={<header />}>
        <Text size="sm">Pinned header</Text>
      </PageBar>
      <div className="flex flex-col gap-2 px-4 py-3 md:px-6">
        {LINES.map((line) => (<Text key={line} size="sm">
            {line}
          </Text>))}
      </div>
      <PageBar sticky="bottom" divider="top" surface="card" data-testid="bottom">
        <Button size="sm">Send</Button>
      </PageBar>
    </div>)
}
```

### Surface

```tsx
{
    render: () => (<PageBar layout="block" padding="none" divider="none" surface="card" data-testid="bar">
      <Text size="sm">Backing</Text>
    </PageBar>)
}
```
