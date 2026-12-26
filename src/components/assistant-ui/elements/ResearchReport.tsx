import { IconSlot } from "../../IconSlot.js";
import type { JSX } from "react";
import { TaskStateIcon } from "./TaskStateIcon.js";
type ResearchReportProps = Omit<ComponentProps<"div">, "children" | "title" | "sections" | "sourcesRead"> & {
  title: string;
  sections: readonly IReportSection[];
  sourcesRead: number;
};
import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
export type SectionState = "pending" | "writing" | "done";
export interface IReportSection {
  id: string;
  heading: string;
  state: SectionState;
  sources: number;
  preview?: string;
}
export function ResearchReport({
  title,
  sections,
  sourcesRead,
  className,
  ...props
}: ResearchReportProps): JSX.Element {
  const done = sections.filter((section) => section.state === "done").length;
  return (
    <div
      data-testid="ResearchReport"
      data-slot="research-report"
      className={cn(card, "max-w-sm gap-3", className)}
      {...props}
    >
      <div className="flex flex-col gap-1">
        <span className="text-base font-medium">{title}</span>
        <span className={"text-sm text-muted-foreground tabular-nums"}>
          {done}/{sections.length} sections · {sourcesRead} sources read
        </span>
      </div>

      <div className="flex flex-col">
        {sections.map((section) => (
          <div
            key={section.id}
            className="border-foreground/[0.06] flex flex-col gap-1 border-t py-2 first:border-t-0 first:pt-0"
          >
            <div className="flex items-baseline gap-2">
              <IconSlot text="base">
                <TaskStateIcon
                  state={section.state === "done" ? "done" : section.state === "writing" ? "working" : "waiting"}
                />
              </IconSlot>
              <span
                className={cn(
                  "min-w-0 flex-1 truncate text-base",
                  section.state === "pending" ? "text-foreground/85" : "text-foreground",
                )}
              >
                {section.heading}
              </span>
              {section.sources > 0 && (
                <span className={"shrink-0 text-sm text-muted-foreground tabular-nums"}>{section.sources} src</span>
              )}
            </div>
            {section.preview && (
              <p className="text-muted-foreground fade-in animate-in ps-6 text-sm leading-relaxed duration-300">
                {section.preview}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
