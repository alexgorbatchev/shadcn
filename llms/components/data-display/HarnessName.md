# HarnessName

Story: @alexgorbatchev/shadcn/components/data-display/HarnessName
Source: src/components/stories/data-display/HarnessName.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/HarnessName.stories.tsx)

## Public imports

```tsx
import { HarnessName, Stack } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { Stack, HarnessName } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <Stack gap="control">
      <HarnessName kind="codex" size="sm" />
      <HarnessName kind="claude" size="lg" weight="semibold" />
      <HarnessName kind="antigravity" size="2xl">
        Antigravity workspace
      </HarnessName>
    </Stack>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  kind: HarnessKind;
  // Plain English labels without tall glyphs center the mark on x-height. Other labels use cap height.
  children?: ReactNode;
  density?: Density;
  size?: TextSize;
  weight?: TextWeight;
}
```

## Default component

```tsx
HarnessName
```

## Default args

```tsx
{ kind: "codex" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### TypeScale

```tsx
{
    render: () => (<Stack gap="control">
      <HarnessName kind="codex" size="sm"/>
      <HarnessName kind="claude" size="lg" weight="semibold"/>
      <HarnessName kind="antigravity" size="2xl">
        Antigravity workspace
      </HarnessName>
    </Stack>)
}
```

### AutomaticAlignment

```tsx
{
    render: () => (<Stack gap="control">
      {ALIGNMENT_EXAMPLES.map(({ label }) => (<HarnessName key={label} kind="codex">
          {label}
        </HarnessName>))}
    </Stack>)
}
```
