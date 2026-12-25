# CommandMenuItems

Story: @alexgorbatchev/shadcn/components/commands/CommandMenuItems
Source: src/components/stories/commands/CommandMenuItems.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/commands/CommandMenuItems.stories.tsx)

## Public imports

```tsx
import { ActionsMenu } from "@alexgorbatchev/shadcn";
import { CommandMenuItems } from "@alexgorbatchev/shadcn/shortcuts";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Command IDs in sections, which separators divide. Sections with nothing on offer are left out.
  sections: readonly (readonly string[])[];
}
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
