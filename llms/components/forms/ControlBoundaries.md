# ControlBoundaries

Compare the outlines of the default Later and Cancel buttons with the small Close button. Control boundaries and pressed states must have at least 3:1 contrast against the background in both light and dark themes.

Story: @alexgorbatchev/shadcn/components/forms/ControlBoundaries
Source: src/components/stories/forms/ControlBoundaries.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/forms/ControlBoundaries.stories.tsx)

## Public imports

```tsx
import { Button, ButtonGroup, Checkbox, Input, OptionCard, OptionCardGroup, RadioGroup, RadioGroupItem, Table, TableHead, TableHeader, TableRow, Textarea, Toggle, ToggleGroup, ToggleGroupItem, Toolbar, ToolbarButton, ToolbarGroup, ToolbarLink } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState } from "react";
import type { ReactElement } from "react";
import {
  ArchiveIcon,
  BoldIcon,
  BookOpenIcon,
  ChevronsUpDownIcon,
  CircleQuestionMarkIcon,
  ClockIcon,
  EllipsisIcon,
  FileTextIcon,
  ItalicIcon,
  MessageSquareIcon,
  MessageSquarePlusIcon,
  RulerIcon,
  ScanTextIcon,
  SearchIcon,
  SendIcon,
  XIcon,
} from "lucide-react";
```

## Default component

```tsx
ControlBoundaryGallery
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### BorderlessTextButtonsAreReported

```tsx
{
    render: () => <BorderlessTextDetection />
}
```

### SiblingHeightsAreReported

```tsx
{
    globals: { density: "comfortable" },
    render: () => <SiblingHeightDetection />
}
```

### GroupSizeSharesOneHeight

```tsx
{
    render: () => (<ButtonGroup size="sm" aria-label="Comment actions">
      <Button>
        <MessageSquarePlusIcon data-icon="inline-start"/>
        Comment on whole page
      </Button>
      <Button variant="outline">
        <MessageSquareIcon data-icon="inline-start"/>
        Comment on…
      </Button>
      <Button variant="outline" size="icon-sm" aria-label="More">
        <EllipsisIcon />
      </Button>
    </ButtonGroup>)
}
```
