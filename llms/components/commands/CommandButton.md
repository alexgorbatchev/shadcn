# CommandButton

Story: @alexgorbatchev/shadcn/components/commands/CommandButton
Source: src/components/stories/commands/CommandButton.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/commands/CommandButton.stories.tsx)

## Public imports

```tsx
import { CommandButton } from "@alexgorbatchev/shadcn/shortcuts";
```

## Default component

```tsx
CommandButton
```

## Default args

```tsx
{ commandId: "delete", variant: "outline" }
```

## Default render

```tsx
(args) => (<CommandStory>
      <div>
        <CommandButton {...args}/>
      </div>
    </CommandStory>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Icon

```tsx
{
    args: { size: "icon" }
}
```

### NotOffered

```tsx
{
    args: { commandId: "missing" }
}
```
