import type { ComponentProps, JSX } from "react";
import { CheckIcon, CloudOffIcon, Loader2Icon, RotateCcwIcon } from "lucide-react";
import { Button } from "../../Button.js";
import { IconText } from "../../IconText.js";
export type ConnectionPhase = "online" | "dropped" | "reconnecting" | "resumed";
interface IConnectionStateProps extends Omit<ComponentProps<"div">, "children" | "className" | "style" | "role"> {
  phase: ConnectionPhase;
  attempt?: number;
  resumedTokens?: number;
  onRetry?: () => void;
}
export function ConnectionState({
  phase,
  attempt,
  resumedTokens,
  onRetry,
  ...props
}: IConnectionStateProps): JSX.Element | null {
  if (phase === "online") return null;
  return (
    <div
      {...props}
      role="status"
      data-testid="ConnectionState"
      data-slot="connection-state"
      className="flex w-full max-w-sm items-center gap-2 rounded-md border border-frame-edge bg-card p-2 text-sm text-card-foreground shadow-frame"
    >
      {phase === "dropped" ? (
        <>
          <IconText
            inline={false}
            gap="md"
            className="flex-1"
            startEnhancer={<CloudOffIcon aria-hidden="true" className="size-4" />}
          >
            Connection lost. The run kept going on the server.
          </IconText>
          <Button variant="ghost" onClick={onRetry} disabled={!onRetry}>
            <RotateCcwIcon aria-hidden="true" data-icon="inline-start" />
            Reconnect
          </Button>
        </>
      ) : null}
      {phase === "reconnecting" ? (
        <>
          <IconText
            inline={false}
            gap="md"
            className="flex-1"
            startEnhancer={
              <Loader2Icon aria-hidden="true" className="size-4 animate-spin motion-reduce:animate-none" />
            }
          >
            Reconnecting
          </IconText>
          {attempt !== undefined ? (
            <span className="shrink-0 font-mono text-sm text-muted-foreground tabular-nums">attempt {attempt}</span>
          ) : null}
        </>
      ) : null}
      {phase === "resumed" ? (
        <>
          <IconText
            inline={false}
            gap="md"
            className="flex-1"
            startEnhancer={<CheckIcon aria-hidden="true" className="size-4 text-success" />}
          >
            Picked the stream back up.
          </IconText>
          {resumedTokens !== undefined ? (
            <span className="shrink-0 font-mono text-sm text-muted-foreground tabular-nums">
              +{resumedTokens} tokens
            </span>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
