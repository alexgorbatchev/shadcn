# GitHubIcon

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/branding/GitHubIcon
Source: src/components/stories/assistant-ui/elements/branding/GitHubIcon.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/branding/GitHubIcon.stories.tsx)

## Public imports

```tsx
import { Button } from "@alexgorbatchev/shadcn";
import { GitHubIcon } from "@alexgorbatchev/shadcn/assistant-ui/git-hub-icon";
```

## React example

```tsx
import { GitHubIcon } from "@alexgorbatchev/shadcn/assistant-ui/git-hub-icon";

export function Example() {
  return <GitHubIcon />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  variant?: "default" | "tile";
}
```

## Default component

```tsx
GitHubIcon
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Tile

```tsx
{
    args: { variant: "tile" },
    render: (args) => (<Button onClick={open}>
      <GitHubIcon {...args}/>
      Open repository
    </Button>)
}
```
