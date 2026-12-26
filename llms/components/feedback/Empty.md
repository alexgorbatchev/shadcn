# Empty

Story: @alexgorbatchev/shadcn/components/feedback/Empty
Source: src/components/stories/feedback/Empty.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/feedback/Empty.stories.tsx)

## Public imports

```tsx
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, Button, Avatar, AvatarFallback, AvatarGroup, InputGroup, InputGroupAddon, InputGroupInput, Field, FieldGroup, FieldLabel } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { FolderIcon, MessageSquareIcon, PlusIcon, SearchIcon, UploadIcon, UserPlusIcon } from "lucide-react";
```

## React example

```tsx
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>0</EmptyMedia>
        <EmptyTitle>No matches</EmptyTitle>
        <EmptyDescription>Try a different search.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
}
```

## Default component

```tsx
Empty
```

## Default render

```tsx
(args) => (<Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderIcon />
        </EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>Create your first project to get started.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={onCreate}>
          <PlusIcon data-icon="inline-start"/>
          Create project
        </Button>
      </EmptyContent>
    </Empty>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Compact

```tsx
{
    args: { density: "compact" }
}
```

### WithoutIcon

```tsx
{
    render: (args) => (<Empty {...args}>
      <EmptyHeader>
        <EmptyMedia>0</EmptyMedia>
        <EmptyTitle>No matches</EmptyTitle>
        <EmptyDescription>Try a different search.</EmptyDescription>
      </EmptyHeader>
    </Empty>)
}
```

### Outline

```tsx
{
    args: { className: "border" }
}
```

### Background

```tsx
{
    args: { className: "bg-muted/30" }
}
```

### WithAvatar

```tsx
{
    render: (args) => (<Empty {...args}>
      <EmptyHeader>
        <EmptyMedia>
          <Avatar size="lg">
            <AvatarFallback>AG</AvatarFallback>
          </Avatar>
        </EmptyMedia>
        <EmptyTitle>User offline</EmptyTitle>
        <EmptyDescription>Leave a message for Alex.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={onCreate}>
          <MessageSquareIcon data-icon="inline-start"/>
          Leave message
        </Button>
      </EmptyContent>
    </Empty>)
}
```

### WithAvatarGroup

```tsx
{
    render: (args) => (<Empty {...args}>
      <EmptyHeader>
        <EmptyMedia>
          <AvatarGroup aria-label="Potential members">
            <Avatar>
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </AvatarGroup>
        </EmptyMedia>
        <EmptyTitle>No team members</EmptyTitle>
        <EmptyDescription>Invite your team to collaborate.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={onCreate}>
          <UserPlusIcon data-icon="inline-start"/>
          Invite members
        </Button>
      </EmptyContent>
    </Empty>)
}
```

### WithSearch

```tsx
{
    render: (args) => (<Empty {...args}>
      <EmptyHeader>
        <EmptyTitle>Page not found</EmptyTitle>
        <EmptyDescription>Search for a different page.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="empty-search">Search pages</FieldLabel>
            <InputGroup>
              <InputGroupInput id="empty-search" placeholder="Search pages..."/>
              <InputGroupAddon aria-label="Search icon">
                <SearchIcon aria-hidden="true"/>
              </InputGroupAddon>
            </InputGroup>
          </Field>
        </FieldGroup>
        <EmptyDescription>
          Need help?{" "}
          <a href="#support" onClick={(event) => event.preventDefault()}>
            Contact support
          </a>
        </EmptyDescription>
      </EmptyContent>
    </Empty>)
}
```

### RightToLeft

```tsx
{
    args: { dir: "rtl", lang: "ar" },
    render: (args) => (<Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderIcon aria-hidden="true"/>
        </EmptyMedia>
        <EmptyTitle>لا توجد مشاريع بعد</EmptyTitle>
        <EmptyDescription>أنشئ مشروعًا أو استورده.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex flex-wrap justify-center gap-2">
          <Button onClick={onCreate}>
            <PlusIcon data-icon="inline-start"/>
            إنشاء مشروع
          </Button>
          <Button variant="outline" onClick={onImport}>
            <UploadIcon data-icon="inline-start"/>
            استيراد مشروع
          </Button>
        </div>
      </EmptyContent>
    </Empty>)
}
```
