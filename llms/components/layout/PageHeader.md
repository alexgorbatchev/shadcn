# PageHeader

Story: @alexgorbatchev/shadcn/components/layout/PageHeader
Source: src/components/stories/layout/PageHeader.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/PageHeader.stories.tsx)

## Public imports

```tsx
import { PageHeader, Button, Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, Heading } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { PlusIcon } from "lucide-react";
```

## Default component

```tsx
PageHeader
```

## Default args

```tsx
{
    title: "Projects",
    description: "Manage your team's work.",
    breadcrumbs: (<nav aria-label="Breadcrumb">
        <a href="#home">Home</a>
      </nav>),
    actions: (<Button onClick={action}>
        <PlusIcon />
        New project
      </Button>),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### TitleBesideTallerAction

```tsx
{
    globals: { density: "touch" }
}
```

### DisplayTitleBesideShorterAction

```tsx
{
    globals: { density: "compact" },
    args: { titleSize: "3xl" }
}
```

### TitleOnly

```tsx
{
    args: { description: undefined, breadcrumbs: undefined, actions: undefined }
}
```

### WithEyebrow

```tsx
{
    args: { eyebrow: "ENGINE LIBRARY" }
}
```

### NarrowWithLongAddress

```tsx
{
    globals: { theme: "light", density: "compact" },
    decorators: [
        (Story) => (<div className="w-80 max-w-full">
        <Story />
      </div>),
    ],
    args: {
        eyebrow: <strong>ENGINE LIBRARY</strong>,
        actions: "https://music.example.com/a-very-long-server-address-without-spaces-for-the-collection-endpoint",
    }
}
```

### FocusableDisplayTitle

```tsx
{
    args: { titleSize: "3xl", headingProps: { tabIndex: -1, id: "page-title" } }
}
```

### InlineBreadcrumbTitle

```tsx
{
    args: {
        title: undefined,
        breadcrumbs: (<Breadcrumb aria-label="Breadcrumb">
        <BreadcrumbList size="xl">
          <BreadcrumbItem>
            <BreadcrumbLink href="#projects">Projects</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage render={<Heading level={1} size="xl"/>}>workflows</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>),
    }
}
```
