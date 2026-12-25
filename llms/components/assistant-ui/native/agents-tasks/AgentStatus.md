# AgentStatus

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/agents-tasks/AgentStatus
Source: src/components/stories/assistant-ui/native/agents-tasks/AgentStatus.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/native/agents-tasks/AgentStatus.stories.tsx)

## Public imports

```tsx
import { AgentStatus } from "@alexgorbatchev/shadcn/assistant-ui/native/agent-status";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  className?: string;
}
```

## Default component

```tsx
AgentStatus
```

## Default render

```tsx
() => (<NativeRuntimeFixture initialMessages={[
        {
            role: "assistant",
            status: { type: "running" },
            content: [
                {
                    type: "tool-call",
                    toolCallId: "review",
                    toolName: "delegate",
                    args: { description: "Review the page" },
                    argsText: '{"description":"Review the page"}',
                    messages: [],
                },
            ],
        },
    ]}>
      <AgentStatus />
    </NativeRuntimeFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Running

```tsx
{}
```

### Finished

```tsx
{
    render: () => (<NativeRuntimeFixture initialMessages={[
            {
                role: "assistant",
                status: { type: "complete", reason: "stop" },
                content: [
                    {
                        type: "tool-call",
                        toolCallId: "review",
                        toolName: "delegate",
                        args: {},
                        argsText: "{}",
                        result: "Done",
                        messages: [],
                    },
                ],
            },
        ]}>
      <AgentStatus />
    </NativeRuntimeFixture>)
}
```

### NoTasks

```tsx
{
    render: () => (<NativeRuntimeFixture>
      <AgentStatus />
    </NativeRuntimeFixture>)
}
```
