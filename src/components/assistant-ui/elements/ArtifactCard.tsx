import { Button } from "../../Button.js";
import type { JSX } from "react";
import type { ComponentProps } from "react";
import { ArrowUpRightIcon, FileTextIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { mono } from "./constants.js";
import { RowIcon } from "./RowIcon.js";
import { ShimmerLabel } from "./ShimmerLabel.js";
export function ArtifactCard({
  title,
  meta,
  generating = false,
  words = 0,
  ...props
}: IArtifactCardProps): JSX.Element {
  return (
    <Button
      data-testid="ArtifactCard"
      data-slot="artifact-card"
      data-scroll="none"
      variant="outline"
      size="content"
      align="start"
      fullWidth
      className="max-w-sm"
      disabled={!props.onClick}
      {...props}
    >
      <span className="flex w-full min-w-0 items-start gap-2.5">
        <RowIcon text="base">
          <FileTextIcon aria-hidden="true" className={cn(generating && "animate-pulse motion-reduce:animate-none")} />
        </RowIcon>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate text-base font-medium">{title}</span>
          {generating ? (
            <span className={cn(mono, "flex items-center gap-1 font-normal text-muted-foreground")}>
              <ShimmerLabel>Writing</ShimmerLabel>
              <span>·</span>
              <span className="tabular-nums">{words} words</span>
            </span>
          ) : (
            <span
              className={cn(
                mono,
                "fade-in blur-in-[2px] animate-in truncate font-normal text-muted-foreground duration-300 motion-reduce:animate-none",
              )}
            >
              {meta}
            </span>
          )}
        </span>
        <RowIcon text="base">
          <ArrowUpRightIcon aria-hidden="true" />
        </RowIcon>
      </span>
    </Button>
  );
}
interface IArtifactCardProps extends Omit<
  Omit<ComponentProps<"button">, "children" | "title" | "meta" | "generating" | "words">,
  "className" | "style"
> {
  title: string;
  meta: string;
  generating?: boolean;
  words?: number;
}
