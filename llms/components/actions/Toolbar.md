# Toolbar

Story: @alexgorbatchev/shadcn/components/actions/Toolbar
Source: src/components/stories/actions/Toolbar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/actions/Toolbar.stories.tsx)

## Public imports

```tsx
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarInput, ToolbarLink, ToolbarSeparator } from "@alexgorbatchev/shadcn";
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
        <ToolbarButton onClick={fn()}>Undo</ToolbarButton>
        <ToolbarButton>Redo</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarInput aria-label="Document title" defaultValue="Untitled"/>
      <ToolbarLink href="#toolbar-help">Help</ToolbarLink>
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
          <ToolbarButton>Find a page…</ToolbarButton>
          <ToolbarButton aria-pressed>Needs you</ToolbarButton>
          <ToolbarButton>New project</ToolbarButton>
          <ToolbarButton>Show archived</ToolbarButton>
        </ToolbarGroup>
      </Toolbar>
    </div>)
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
