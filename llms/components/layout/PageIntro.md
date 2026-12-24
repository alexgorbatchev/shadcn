# PageIntro

Story: @alexgorbatchev/shadcn/components/layout/PageIntro
Source: src/components/stories/layout/PageIntro.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/PageIntro.stories.tsx)

## Public imports

```tsx
import { PageIntro, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { BookmarkIcon, CalendarIcon, HeartIcon, PlusIcon, SparklesIcon } from "lucide-react";
```

## Default component

```tsx
PageIntro
```

## Default args

```tsx
{
    icon: <BookmarkIcon />,
    title: "Projects",
    description: "Everything your team is working on, in one place you will actually want to open.",
    actions: (<Button onClick={action}>
        <PlusIcon data-icon="inline-start"/>
        New project
      </Button>),
    highlights,
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### WithoutHighlights

```tsx
{
    args: { highlights: undefined }
}
```

### EmptyHighlights

```tsx
{
    args: { highlights: [] }
}
```

### WithEyebrow

```tsx
{
    args: { eyebrow: "WEEKEND CREW", actions: undefined }
}
```

### TextOnly

```tsx
{
    args: { icon: undefined, actions: undefined, highlights: undefined }
}
```

### Narrow

```tsx
{
    decorators: [
        (Story) => (<div className="w-80 max-w-full">
        <Story />
      </div>),
    ]
}
```

### Wide

```tsx
{
    decorators: [
        (Story) => (<div className="w-5xl max-w-full">
        <Story />
      </div>),
    ]
}
```

### FocusableDisplayTitle

```tsx
{
    args: { titleSize: "3xl", headingProps: { tabIndex: -1, id: "intro-title" } }
}
```
