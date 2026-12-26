# Toolbar

Story: @alexgorbatchev/shadcn/components/actions/Toolbar
Source: src/components/stories/actions/Toolbar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/actions/Toolbar.stories.tsx)

## Public imports

```tsx
import { Input, Toolbar, ToolbarButton, ToolbarGroup, ToolbarInput, ToolbarLink, ToolbarSeparator } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import {
  ArchiveIcon,
  BoldIcon,
  CircleHelpIcon,
  CopyIcon,
  InboxIcon,
  PanelRightIcon,
  PlusIcon,
  Redo2Icon,
  SearchIcon,
  Undo2Icon,
} from "lucide-react";
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  // The element that gets focus after someone uses a control from that menu, such as the editor the toolbar works on.
  // The menu's button gets it by default, and always after Escape.
  overflowFinalFocus?: (() => HTMLElement | null);
  // Names the button that opens the menu with the controls that do not fit. "More actions" by default.
  overflowLabel?: string;
  // Distance from the overflow trigger to the menu, in pixels. Can depend on the side where the menu opens.
  overflowSideOffset?: number | OffsetFunction;
  // `framed` (the default) draws a card around the controls; `plain` lays them out inside another surface.
  variant?: "plain" | "framed";
}
```

## Default component

```tsx
Toolbar
```

## Default args

```tsx
{ "aria-label": "Document actions" }
```

## Default render

```tsx
(args) => (<Toolbar {...args}>
      <ToolbarGroup aria-label="Editing">
        <ToolbarButton onClick={fn()}>
          <Undo2Icon data-icon="inline-start"/>
          Undo
        </ToolbarButton>
        <ToolbarButton>
          <Redo2Icon data-icon="inline-start"/>
          Redo
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarInput aria-label="Document title" defaultValue="Untitled"/>
      <ToolbarLink href="#toolbar-help">
        <CircleHelpIcon data-icon="inline-start"/>
        Help
      </ToolbarLink>
    </Toolbar>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Vertical

```tsx
{
    args: { orientation: "vertical" }
}
```

### VerticalTools

```tsx
{
    render: (args) => (<div className="w-64">
      <Toolbar {...args} aria-label="Pages tools" orientation="vertical" variant="plain">
        <ToolbarGroup>
          <ToolbarButton>
            <SearchIcon aria-hidden="true" data-icon="inline-start"/>
            Find a page…
          </ToolbarButton>
          <ToolbarButton aria-pressed>
            <InboxIcon aria-hidden="true" data-icon="inline-start"/>
            Needs you
          </ToolbarButton>
          <ToolbarButton>
            <PlusIcon aria-hidden="true" data-icon="inline-start"/>
            New project
          </ToolbarButton>
          <ToolbarButton>
            <ArchiveIcon aria-hidden="true" data-icon="inline-start"/>
            Show archived
          </ToolbarButton>
        </ToolbarGroup>
      </Toolbar>
    </div>)
}
```

### Overflow

```tsx
{
    args: { overflowLabel: "More document actions" },
    render: function Render(args) {
        const [isBold, setIsBold] = useState(true);
        const [hasPreview, setHasPreview] = useState(false);
        return (<div data-testid="column" className="w-96 max-w-full resize-x overflow-hidden p-1">
        <Toolbar {...args}>
          <ToolbarGroup aria-label="History">
            <ToolbarButton size="icon" variant="ghost" aria-label="Undo" onClick={undo}>
              <Undo2Icon />
            </ToolbarButton>
            <ToolbarButton size="icon" variant="ghost" aria-label="Redo" disabled>
              <Redo2Icon />
            </ToolbarButton>
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarInput aria-label="Document title" defaultValue="Quarterly report"/>
          <ToolbarSeparator />
          <ToolbarGroup aria-label="Format">
            <ToolbarButton size="icon" variant="ghost" aria-label="Bold" aria-pressed={isBold} onClick={() => setIsBold(!isBold)}>
              <BoldIcon />
            </ToolbarButton>
            <ToolbarButton aria-pressed={hasPreview} onClick={() => setHasPreview(!hasPreview)}>
              <PanelRightIcon data-icon="inline-start"/>
              Preview
            </ToolbarButton>
          </ToolbarGroup>
          <ToolbarButton onClick={duplicate}>
            <CopyIcon data-icon="inline-start"/>
            Duplicate
          </ToolbarButton>
          <ToolbarLink href="#toolbar-help">
            <CircleHelpIcon data-icon="inline-start"/>
            Help
          </ToolbarLink>
        </Toolbar>
      </div>);
    }
}
```

### NativeStateCallbacks

```tsx
{
    render: (args) => (<Toolbar {...args} className={toolbarClasses} style={(state) => ({ opacity: state.orientation === "vertical" ? 0.9 : 1 })}>
      <ToolbarGroup className={toolbarClasses}>
        <ToolbarButton className={toolbarClasses} disabled style={(state) => ({ opacity: state.disabled ? 0.5 : 1 })}>
          Unavailable
        </ToolbarButton>
        <ToolbarButton className={toolbarClasses}>Enabled</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator className={toolbarClasses}/>
      <ToolbarInput className={toolbarClasses} aria-label="Title"/>
      <ToolbarLink className={toolbarClasses} href="#help">
        Help
      </ToolbarLink>
    </Toolbar>)
}
```

### DisabledState

```tsx
{
    render: (args) => (<Toolbar {...args}>
      <ToolbarButton disabled onClick={disabledAction}>
        Unavailable
      </ToolbarButton>
      <ToolbarButton>Enabled</ToolbarButton>
      <ToolbarInput aria-label="Locked title" defaultValue="Untitled" disabled/>
      <Input aria-label="Input" className="w-32" defaultValue="Untitled" disabled/>
    </Toolbar>)
}
```

### PlainWrapping

```tsx
{
    render: (args) => (<div className="w-48">
      <Toolbar {...args} aria-label="Tags" orientation="vertical" variant="plain">
        <ToolbarGroup aria-label="Vibe" wrap>
          {["Dark", "Bright", "Hypnotic", "Warm", "Deep"].map((name) => (<ToolbarButton key={name}>{name}</ToolbarButton>))}
        </ToolbarGroup>
      </Toolbar>
    </div>)
}
```
