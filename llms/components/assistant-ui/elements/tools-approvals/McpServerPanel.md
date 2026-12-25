# McpServerPanel

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/tools-approvals/McpServerPanel
Source: src/components/stories/assistant-ui/elements/tools-approvals/McpServerPanel.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/tools-approvals/McpServerPanel.stories.tsx)

## Public imports

```tsx
import { McpServerPanel } from "@alexgorbatchev/shadcn/assistant-ui/mcp-server-panel";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## React example

```tsx
import { McpServerPanel } from "@alexgorbatchev/shadcn/assistant-ui/mcp-server-panel";

export function Example() {
  return <McpServerPanel servers={[]} />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  servers: readonly IMcpServer[];
  expandedId?: string;
  onAuthorize?: ((id: string) => void);
  onToggle?: ((id: string) => void);
}
```

## Default component

```tsx
McpServerPanel
```

## Default args

```tsx
{
    servers: [
        { id: "files", name: "Files", transport: "stdio", status: "connected", tools: ["read_file", "write_file"] },
        { id: "remote", name: "Remote", transport: "http", status: "needs-auth", tools: ["search"] },
        { id: "pending", name: "Pending", transport: "http", status: "connecting", tools: [] },
        { id: "failed", name: "Unavailable", transport: "http", status: "failed", tools: [] },
    ],
    onToggle: fn(),
    onAuthorize: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### BrowseAndAuthorize

```tsx
{
    render: function Render(args) {
        const [expandedId, setExpandedId] = useState(args.expandedId);
        return (<McpServerPanel {...args} expandedId={expandedId} onToggle={(id) => {
                args.onToggle?.(id);
                setExpandedId((current) => (current === id ? undefined : id));
            }}/>);
    }
}
```

### ReadOnly

```tsx
{
    args: { expandedId: "files", onToggle: undefined, onAuthorize: undefined }
}
```

### Empty

```tsx
{
    args: { servers: [] }
}
```
