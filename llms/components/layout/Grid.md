# Grid

Grid lays out equal columns without consumer classes. `columns` is 1–6 or 12, or a viewport breakpoint map such as `{ base: 1, md: 2, xl: 4 }`. `minColumnWidth` (xs 8rem, sm 12rem, md 16rem, lg 22rem) instead fits as many columns as the grid's own width allows, which suits card grids inside panes of any size. `gap` defaults to the density-aware `panel` token. GridItem `span` (1–6 or `full`, optionally per breakpoint) widens a cell; `full` always spans every column. Both accept `render` for semantic elements such as `<ul />` and `<li />`.

Story: @alexgorbatchev/shadcn/components/layout/Grid
Source: src/components/stories/layout/Grid.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/Grid.stories.tsx)

## Public imports

```tsx
import { Card, CardContent, CardHeader, CardTitle, Field, FieldLabel, Grid, GridItem, Input, Textarea } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import {
  Grid,
  Field,
  FieldLabel,
  Input,
  GridItem,
  Textarea,
} from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <Grid columns={2} gap="field" render={<form aria-label="Contact" />}>
      <Field>
        <FieldLabel htmlFor="grid-first-name">First name</FieldLabel>
        <Input id="grid-first-name" />
      </Field>
      <Field>
        <FieldLabel htmlFor="grid-last-name">Last name</FieldLabel>
        <Input id="grid-last-name" />
      </Field>
      <GridItem span="full">
        <Field>
          <FieldLabel htmlFor="grid-notes">Notes</FieldLabel>
          <Textarea id="grid-notes" />
        </Field>
      </GridItem>
    </Grid>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Block-axis alignment of items within their rows.
  align?: GridAlign;
  // Column count, optionally per viewport breakpoint, such as `{ base: 1, md: 2, xl: 4 }`.
  columns?: ResponsiveValue<GridColumns>;
  density?: Density;
  gap?: LayoutSpacing;
  // Take the remaining space of a parent Stack; content may shrink below its intrinsic size.
  grow?: boolean;
  height?: LayoutHeight;
  // Fit as many equal columns of at least this width as the grid's own width allows; replaces `columns`.
  minColumnWidth?: GridMinColumnWidth;
  padding?: LayoutSpacing;
}
```

## Default component

```tsx
Grid
```

## Story controls

```tsx
{
    columns: { control: "select", options: [1, 2, 3, 4, 5, 6, 12] },
    gap: { control: "select", options: ["none", "control", "panel-sm", "panel", "field", "section"] },
    align: { control: "select", options: ["start", "center", "end", "stretch"] },
}
```

## Default args

```tsx
{ columns: 2 }
```

## Default render

```tsx
(args) => (<Grid {...args} render={<ul aria-label="Venues"/>}>
      {["Harbor walk", "Night market", "Rooftop bar", "Botanical garden"].map((venue) => (<GridItem key={venue} render={<li />}>
          <Card>
            <CardHeader>
              <CardTitle>{venue}</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">Open until late.</CardContent>
          </Card>
        </GridItem>))}
    </Grid>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Columns

```tsx
{}
```

### ResponsiveColumns

```tsx
{
    args: { columns: { base: 1, md: 2 } }
}
```

### IntrinsicColumns

```tsx
{
    args: { columns: undefined, minColumnWidth: "sm" },
    decorators: [
        (Story) => (<div className="w-[440px] max-w-full">
        <Story />
      </div>),
    ]
}
```

### IntrinsicColumnsInNarrowPane

```tsx
{
    args: { columns: undefined, minColumnWidth: "sm" },
    decorators: [
        (Story) => (<div className="w-[160px]">
        <Story />
      </div>),
    ]
}
```

### TwoColumnForm

```tsx
{
    args: { columns: 2, gap: "field" },
    render: (args) => (<Grid {...args} render={<form aria-label="Contact"/>}>
      <Field>
        <FieldLabel htmlFor="grid-first-name">First name</FieldLabel>
        <Input id="grid-first-name"/>
      </Field>
      <Field>
        <FieldLabel htmlFor="grid-last-name">Last name</FieldLabel>
        <Input id="grid-last-name"/>
      </Field>
      <GridItem span="full">
        <Field>
          <FieldLabel htmlFor="grid-notes">Notes</FieldLabel>
          <Textarea id="grid-notes"/>
        </Field>
      </GridItem>
    </Grid>)
}
```

### ResponsiveSpan

```tsx
{
    args: { columns: 4, gap: "control" },
    render: (args) => (<Grid {...args}>
      <GridItem span={{ base: 2, md: 4 }} render={<section aria-label="Wide"/>}>
        Wide
      </GridItem>
      <GridItem render={<section aria-label="Narrow"/>}>Narrow</GridItem>
    </Grid>)
}
```
