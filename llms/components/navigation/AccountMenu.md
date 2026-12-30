# AccountMenu

Story: @alexgorbatchev/shadcn/components/navigation/AccountMenu
Source: src/components/stories/navigation/AccountMenu.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/navigation/AccountMenu.stories.tsx)

## Public imports

```tsx
import { AccountMenu } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  name: string;
  onAction: (action: AccountAction) => void;
  density?: Density;
  email?: string;
  image?: string;
}
```

## Default component

```tsx
AccountMenu
```

## Default args

```tsx
{ name: "Alex", email: "alex@example.com", onAction: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Densities

```tsx
{
    render: (args) => (<div className="flex flex-col items-start gap-2">
      <AccountMenu {...args} name="Alex" density="compact"/>
      <AccountMenu {...args} name="Blair" density="comfortable"/>
      <AccountMenu {...args} name="Casey" density="touch"/>
    </div>)
}
```

### FullName

```tsx
{
    args: { name: "Alex Morgan" }
}
```

### NameOnly

```tsx
{
    args: { email: undefined }
}
```
