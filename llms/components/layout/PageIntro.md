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

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // One inviting sentence on what this page is for.
  description: ReactNode;
  title: string;
  actions?: ReactNode;
  density?: Density;
  // Context above the page title without introducing another heading.
  eyebrow?: ReactNode;
  // Props for the title's `h1`, such as a `ref` and `tabIndex={-1}` so the app can move focus to it.
  headingProps?: Omit<DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>, "children">;
  // Short items naming what people can do here, laid out in as many columns as the intro's width allows.
  highlights?: readonly PageIntroHighlight[];
  // Decorative mark for the page; hidden from assistive technology.
  icon?: ReactNode;
  // The title's visual size. Defaults to `2xl`; match the app's page titles with a display size such as `3xl`.
  titleSize?: HeadingSize;
}
```

## Default component

```tsx
PageIntro
```

## Story controls

```tsx
{
    headingProps: { table: { type: { summary: 'Omit<ComponentProps<"h1">, "children">' } } },
    actions: { control: false },
    icon: { control: false },
    highlights: { control: false },
}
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
