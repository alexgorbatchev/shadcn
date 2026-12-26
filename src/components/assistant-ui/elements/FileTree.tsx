import type { JSX, ComponentProps } from "react";
import { FileIcon, FolderOpenIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { card, mono } from "./constants.js";
import { DiffViewerStats } from "./DiffViewerStats.js";
import { take } from "../utils/range.js";
import { IconSlot } from "../../IconSlot.js";

export interface IFileTreeNode {
  path: string;
  name: string;
  depth: number;
  kind: "folder" | "file";
  additions?: number;
  deletions?: number;
}

export function FileTree({
  nodes,
  visibleCount,
  totalAdditions,
  totalDeletions,
  ...props
}: IFileTreeProps): JSX.Element {
  const files = nodes.filter((node) => node.kind === "file").length;
  return (
    <div
      data-testid="FileTree"
      data-slot="file-tree"
      data-scroll="none"
      className={cn(card, "max-w-sm gap-2")}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="min-w-0 truncate text-base font-medium">{files} files changed</span>
        <DiffViewerStats additions={totalAdditions} deletions={totalDeletions} />
      </div>
      <ul aria-label="Changed files" className="grid list-none grid-cols-[minmax(0,1fr)_auto_auto] gap-control-gap">
        {take(nodes, visibleCount).map(({ path, name, kind, depth, additions, deletions }) => {
          const Icon = kind === "folder" ? FolderOpenIcon : FileIcon;
          return (
            <li key={path} className="col-span-3 grid grid-cols-subgrid items-start text-sm">
              <div
                className="flex min-w-0 items-start gap-control-gap"
                style={{ paddingInlineStart: `${Math.max(0, depth)}em` }}
              >
                <IconSlot>
                  <Icon aria-hidden="true" className="size-4" />
                </IconSlot>
                <span className="min-w-0 truncate">{name}</span>
              </div>
              {kind === "file" && additions ? (
                <span className={cn(mono, "col-start-2 text-end tabular-nums text-success")}>+{additions}</span>
              ) : null}
              {kind === "file" && deletions ? (
                <span className={cn(mono, "col-start-3 text-end tabular-nums text-destructive")}>−{deletions}</span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

interface IFileTreeProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
  nodes: readonly IFileTreeNode[];
  visibleCount: number;
  totalAdditions: number;
  totalDeletions: number;
}
