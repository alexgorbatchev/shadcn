import type { JSX, ComponentProps } from "react";
import { FileIcon, FolderOpenIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
import { DiffViewerStats } from "./DiffViewerStats.js";
import { take } from "../utils/range.js";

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
      <ul aria-label="Changed files" className="flex list-none flex-col gap-control-gap">
        {take(nodes, visibleCount).map((node) => (
          <li
            key={node.path}
            className="flex items-center gap-control-gap text-sm"
            style={{ paddingInlineStart: `${Math.max(0, node.depth)}em` }}
          >
            {node.kind === "folder" ? (
              <FolderOpenIcon aria-hidden="true" className="size-4 shrink-0" />
            ) : (
              <FileIcon aria-hidden="true" className="size-4 shrink-0" />
            )}
            <span className="min-w-0 flex-1 truncate">{node.name}</span>
            {node.kind === "file" && (
              <span className="shrink-0 tabular-nums">
                {node.additions ? <span className="text-success">+{node.additions}</span> : null}{" "}
                {node.deletions ? <span className="text-destructive">−{node.deletions}</span> : null}
              </span>
            )}
          </li>
        ))}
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
