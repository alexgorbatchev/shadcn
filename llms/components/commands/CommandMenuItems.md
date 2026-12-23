# CommandMenuItems

Story: @alexgorbatchev/shadcn/components/commands/CommandMenuItems
Source: src/components/stories/commands/CommandMenuItems.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/commands/CommandMenuItems.stories.tsx)

## Public imports

```tsx
import { ActionsMenu } from "@alexgorbatchev/shadcn";
import { CommandMenuItems } from "@alexgorbatchev/shadcn/shortcuts";
```

## Default component

```tsx
CommandMenuItems
```

## Default args

```tsx
{ sections: [["duplicate", "rename", "color"], ["missing"], ["delete"]] }
```

## Default render

```tsx
(args) => (<CommandStory>
      <div>
        <ActionsMenu label="Part actions" size="sm" variant="outline" items={<CommandMenuItems {...args}/>}/>
      </div>
    </CommandStory>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Unavailable

```tsx
{}
```

### Options

```tsx
{}
```
