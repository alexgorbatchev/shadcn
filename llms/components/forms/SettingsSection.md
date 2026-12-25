# SettingsSection

Story: @alexgorbatchev/shadcn/components/forms/SettingsSection
Source: src/components/stories/forms/SettingsSection.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/forms/SettingsSection.stories.tsx)

## Public imports

```tsx
import { SettingsSection, Field, FieldLabel, Input } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  children: ReactNode;
  onSubmit: FormEventHandler<HTMLFormElement>;
  title: string;
  density?: Density;
  description?: ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  footer?: ReactNode;
  pending?: boolean;
  saveLabel?: string;
}
```

## Default component

```tsx
SettingsSection
```

## Default args

```tsx
{
    title: "Profile settings",
    description: "Keep your details up to date.",
    onSubmit: fn((event) => event.preventDefault()),
    footer: "Changes apply to this workspace.",
    children: (<Field>
        <FieldLabel htmlFor="profile-name">Display name</FieldLabel>
        <Input id="profile-name" name="displayName" required defaultValue="Alex"/>
      </Field>),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Saving

```tsx
{
    args: { pending: true }
}
```

### Destructive

```tsx
{
    args: {
        title: "Delete workspace",
        description: undefined,
        destructive: true,
        saveLabel: "Delete workspace",
        children: "This action permanently removes the workspace.",
    }
}
```
