# Container

Container centers a column with a maximum width: xs 20rem, sm 24rem, md 42rem, lg 64rem (default), xl 80rem, or full. `padding` uses the density-aware spacing tokens. For a centered single-column page such as sign-in, wrap it in a `Stack` with `height="min-viewport"`, `align="center"`, and `justify="center"`, and render the page landmark with `render={<main />}`.

Story: @alexgorbatchev/shadcn/components/layout/Container
Source: src/components/stories/layout/Container.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/Container.stories.tsx)

## Public imports

```tsx
import { AuthForm, Container, Stack, Text } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  padding?: LayoutSpacing;
  // Maximum inline size: `xs` 20rem, `sm` 24rem, `md` 42rem, `lg` 64rem, `xl` 80rem, or `full`.
  width?: ContainerWidth;
}
```

## Default component

```tsx
Container
```

## Story controls

```tsx
{
    width: { control: "select", options: ["xs", "sm", "md", "lg", "xl", "full"] },
    padding: { control: "select", options: ["none", "control", "panel-sm", "panel", "field", "section"] },
}
```

## Default args

```tsx
{ width: "md", padding: "panel" }
```

## Default render

```tsx
(args) => (<Container {...args} render={<article aria-label="Article"/>}>
      <Text>Plans, notes, and decisions stay in one place.</Text>
    </Container>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Centered

```tsx
{
    decorators: [
        (Story) => (<div className="relative left-1/2 w-[min(900px,calc(100vw-3rem))] -translate-x-1/2">
        <Story />
      </div>),
    ]
}
```

### NarrowParent

```tsx
{
    decorators: [
        (Story) => (<div className="w-60">
        <Story />
      </div>),
    ]
}
```

### SignInPage

```tsx
{
    args: { width: "sm", padding: "none" },
    render: (args) => (<Stack height="min-viewport" align="center" justify="center" padding="panel" render={<main aria-label="Sign in page"/>}>
      <Container {...args}>
        <AuthForm onSubmit={fn()}/>
      </Container>
    </Stack>)
}
```

### DefaultWidth

```tsx
{
    args: { width: undefined, padding: undefined },
    decorators: [
        (Story) => (<div className="w-[1200px]">
        <Story />
      </div>),
    ]
}
```
