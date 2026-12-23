import type { JSX, ComponentProps } from "react";
import { KeyRoundIcon, Loader2Icon, PlugIcon } from "lucide-react";
import { Badge } from "../../Badge.js";
import { Button } from "../../Button.js";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../Card.js";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "../../Collapsible.js";
import { TriggerChevron } from "./TriggerChevron.js";

export type McpServerStatus = "connected" | "connecting" | "needs-auth" | "failed";
export interface IMcpServer {
  id: string;
  name: string;
  transport: string;
  status: McpServerStatus;
  tools: readonly string[];
}
const LABEL: Record<McpServerStatus, string> = {
  connected: "connected",
  connecting: "connecting",
  "needs-auth": "needs auth",
  failed: "failed",
};

function ServerSummary({ server }: { server: IMcpServer }): JSX.Element {
  const { status, tools } = server;
  return (
    <>
      <PlugIcon aria-hidden="true" className="size-4 shrink-0" />
      <span className="min-w-0 flex-1 truncate">{server.name}</span>
      <Badge
        variant={status === "failed" ? "destructive" : status === "connected" ? "success" : "outline"}
        tone={status === "needs-auth" ? "warning" : "default"}
      >
        {status === "connecting" && (
          <Loader2Icon aria-hidden="true" className="animate-spin motion-reduce:animate-none" />
        )}
        {LABEL[status]}
      </Badge>
      <span className="min-w-[7ch] text-end font-normal text-muted-foreground tabular-nums">
        {tools.length} {tools.length === 1 ? "tool" : "tools"}
      </span>
    </>
  );
}

export function McpServerPanel({
  servers,
  expandedId,
  onToggle,
  onAuthorize,
  ...props
}: IMcpServerPanelProps): JSX.Element {
  const connected = servers.filter((server) => server.status === "connected").length;
  return (
    <Card data-testid="McpServerPanel" className="w-full max-w-sm" {...props}>
      <CardHeader>
        <CardTitle>Servers</CardTitle>
        <CardDescription>
          {connected} of {servers.length} connected
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          {servers.map((server) => (
            <Collapsible key={server.id} open={expandedId === server.id} onOpenChange={() => onToggle?.(server.id)}>
              {onToggle ? (
                <CollapsibleTrigger
                  render={<Button variant="ghost" fullWidth align="start" size="content" className="group/trigger" />}
                >
                  <TriggerChevron />
                  <ServerSummary server={server} />
                </CollapsibleTrigger>
              ) : (
                <div className="flex min-h-control items-center gap-control-gap text-sm font-medium">
                  <ServerSummary server={server} />
                </div>
              )}
              <CollapsibleContent>
                <div className="flex flex-col gap-control-gap py-control-y ps-[calc(1rem+var(--ag-control-gap))]">
                  <div className="flex items-center gap-control-gap text-sm text-muted-foreground">
                    <span className="min-w-0 wrap-anywhere">{server.transport}</span>
                    {server.status === "needs-auth" && onAuthorize && (
                      <Button variant="warning" size="sm" onClick={() => onAuthorize(server.id)}>
                        <KeyRoundIcon aria-hidden="true" data-icon="inline-start" />
                        Authorize
                      </Button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-control-gap">
                    {server.tools.map((tool) => (
                      <Badge key={tool} variant="secondary">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

interface IMcpServerPanelProps extends Omit<ComponentProps<"div">, "children" | "className" | "style" | "onToggle"> {
  servers: readonly IMcpServer[];
  expandedId?: string;
  onToggle?: (id: string) => void;
  onAuthorize?: (id: string) => void;
}
