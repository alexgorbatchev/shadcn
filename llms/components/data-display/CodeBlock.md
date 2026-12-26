# CodeBlock

CodeBlock shows text exactly as written: source, a command, an address, a prompt or error output. It keeps line breaks and spaces and wraps long lines, so it never widens its container. `size` is `default` for source and logs and `large` for one address or prompt. `maxHeight` stops at `sm` (12rem) or `md` (24rem) and scrolls the rest; a block that scrolls takes keyboard focus, so it requires `aria-label` or `aria-labelledby`. Use `TerminalBlock` for coloured terminal output and `JsonViewer` for JSON.

Story: @alexgorbatchev/shadcn/components/data-display/CodeBlock
Source: src/components/stories/data-display/CodeBlock.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/CodeBlock.stories.tsx)

## Public imports

```tsx
import { CodeBlock } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Defines a string value that labels the current element.
  "aria-label"?: string;
  // Identifies the element (or elements) that labels the current element.
  "aria-labelledby"?: string;
  density?: Density;
  maxHeight?: "sm" | "md";
  size?: "default" | "large" | null;
}
```

## Default component

```tsx
CodeBlock
```

## Story controls

```tsx
{
    size: { control: "select", options: ["default", "large"] },
    maxHeight: { control: "select", options: [undefined, "sm", "md"] },
}
```

## Default args

```tsx
{ children: SOURCE }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    render: (args) => <CodeBlock {...args} data-testid="code"/>
}
```

### Large

```tsx
{
    render: () => (<div className="flex flex-col gap-3">
      <CodeBlock data-testid="default">https://example.com/guide</CodeBlock>
      <CodeBlock data-testid="large" size="large">
        https://example.com/guide
      </CodeBlock>
    </div>)
}
```

### LongLine

```tsx
{
    args: { children: `https://example.com/${"segment".repeat(40)}` },
    render: (args) => <CodeBlock {...args} data-testid="code"/>,
    decorators: [
        (Story) => (<div data-testid="column" className="w-56">
        <Story />
      </div>),
    ]
}
```

### Scrolling

```tsx
{
    render: () => (<CodeBlock maxHeight="sm" aria-label="Server log">
      {LOG}
    </CodeBlock>)
}
```
