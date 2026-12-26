import type { JSX } from "react";
import { Fragment, useId, type ComponentProps } from "react";
import { Badge } from "../../Badge.js";
import { Button } from "../../Button.js";
import { BotIcon, CheckIcon, PlugIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { card, mono } from "./constants.js";
import { IconSlot } from "../../IconSlot.js";
export interface IAgentSkill {
  name: string;
  description: string;
}
export function AgentCard({
  name,
  description,
  provider,
  version,
  model,
  endpoint,
  skills,
  connected,
  onConnect,
  ...props
}: IAgentCardProps): JSX.Element {
  const titleId = useId();
  const descriptionId = useId();
  return (
    <div
      data-testid="AgentCard"
      role="group"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      data-slot="agent-card"
      data-scroll="none"
      className={cn(card, "max-w-sm gap-2")}
      {...props}
    >
      <div className="flex items-start gap-3">
        <IconSlot text="base">
          <BotIcon aria-hidden="true" className="size-4" />
        </IconSlot>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="flex items-baseline gap-2">
            <span id={titleId} className="truncate text-base font-medium">
              {name}
            </span>
            <span className={cn(mono, "text-muted-foreground shrink-0")}>v{version}</span>
          </span>
          <span className="text-muted-foreground truncate text-sm">{provider}</span>
        </div>
      </div>

      <p id={descriptionId} className="text-muted-foreground text-sm leading-relaxed">
        {description}
      </p>

      {skills.length > 0 && (
        <div className="grid grid-cols-[fit-content(50%)_minmax(0,1fr)] items-baseline gap-x-2 gap-y-1.5">
          {skills.map((skill) => (
            <Fragment key={skill.name}>
              <Badge variant="secondary" wrap>
                {skill.name}
              </Badge>
              <span className="min-w-0 truncate text-sm text-muted-foreground">{skill.description}</span>
            </Fragment>
          ))}
        </div>
      )}

      <div className="flex border-border items-center gap-2 border-t pt-3">
        <span className={cn(mono, "text-muted-foreground min-w-0 flex-1 truncate")}>{endpoint}</span>
        <span className={cn(mono, "text-muted-foreground shrink-0")}>{model}</span>
      </div>

      <Button variant={connected ? "outline" : "default"} onClick={onConnect} disabled={connected || !onConnect}>
        {connected ? (
          <CheckIcon aria-hidden="true" data-icon="inline-start" className={cn("text-success")} />
        ) : (
          <PlugIcon aria-hidden="true" data-icon="inline-start" />
        )}
        {connected ? "Connected" : "Connect"}
      </Button>
    </div>
  );
}
interface IAgentCardProps extends Omit<
  ComponentProps<"div">,
  | "children"
  | "className"
  | "style"
  | "name"
  | "description"
  | "provider"
  | "version"
  | "model"
  | "endpoint"
  | "skills"
  | "connected"
  | "onConnect"
> {
  name: string;
  description: string;
  provider: string;
  version: string;
  model: string;
  endpoint: string;
  skills: readonly IAgentSkill[];
  connected: boolean;
  onConnect?: () => void;
}
