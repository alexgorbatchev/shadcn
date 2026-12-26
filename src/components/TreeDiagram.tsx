import { useId, type ReactElement, type ReactNode } from "react";
import { CheckIcon, TriangleAlertIcon } from "lucide-react";
import { cn } from "../utils/cn.js";
import { IconSlot } from "./IconSlot.js";

/** `done`: finished. `current`: being worked on. `attention`: needs another look. `planned`: still to come. */
type TreeDiagramState = "done" | "current" | "attention" | "planned";

interface ITreeDiagramAction {
  /** What selecting the node does, such as "Change the answer"; read after the node's name. */
  label: string;
  /** Shown at the end of the node, so it does not look like plain text. */
  icon?: ReactNode;
  onSelect: () => void;
}

interface ITreeDiagramNode {
  id: string;
  label: ReactNode;
  state: TreeDiagramState;
  /** The state in words, such as "Later". Shown under the label, except on a finished node with a detail. */
  stateLabel: string;
  /** What came of the node, such as the answer chosen. */
  detail?: ReactNode;
  /** A line under it all, such as other nodes it depends on. */
  note?: ReactNode;
  /** Makes the whole node a button. */
  action?: ITreeDiagramAction;
  children?: readonly ITreeDiagramNode[];
}

interface ITreeDiagramProps {
  /** Names the tree. */
  label: string;
  nodes: readonly ITreeDiagramNode[];
}

interface ILayout {
  item: string;
  children: string;
  node: string;
}

const LIST: ILayout = {
  item: "flex min-w-0 flex-col gap-2",
  children: "ms-3 flex min-w-0 flex-col gap-2 border-s border-input ps-3",
  node: "w-full",
};
// Lines run at the height of a node's first line of text: out of the parent, down past the children, into each child.
const TREE_UP_TO_3: ILayout = {
  item: cn(LIST.item, "@xl/tree:flex-row @xl/tree:items-start @xl/tree:gap-0"),
  children: cn(
    LIST.children,
    "relative @xl/tree:ms-0 @xl/tree:border-s-0 @xl/tree:ps-6",
    "@xl/tree:before:absolute @xl/tree:before:start-0 @xl/tree:before:top-4 @xl/tree:before:w-3 @xl/tree:before:border-t @xl/tree:before:border-input",
    "@xl/tree:*:relative @xl/tree:*:before:absolute @xl/tree:*:before:-start-3 @xl/tree:*:before:top-4 @xl/tree:*:before:w-3 @xl/tree:*:before:border-t @xl/tree:*:before:border-input",
    "@xl/tree:*:after:absolute @xl/tree:*:after:-start-3 @xl/tree:*:after:-top-2 @xl/tree:*:after:bottom-0 @xl/tree:*:after:border-s @xl/tree:*:after:border-input",
    "@xl/tree:*:first:after:top-4 @xl/tree:*:last:after:bottom-auto @xl/tree:*:last:after:h-6 @xl/tree:*:only:after:hidden",
  ),
  node: "w-full @xl/tree:w-40 @xl/tree:shrink-0",
};
const TREE_OF_4: ILayout = {
  item: cn(LIST.item, "@3xl/tree:flex-row @3xl/tree:items-start @3xl/tree:gap-0"),
  children: cn(
    LIST.children,
    "relative @3xl/tree:ms-0 @3xl/tree:border-s-0 @3xl/tree:ps-6",
    "@3xl/tree:before:absolute @3xl/tree:before:start-0 @3xl/tree:before:top-4 @3xl/tree:before:w-3 @3xl/tree:before:border-t @3xl/tree:before:border-input",
    "@3xl/tree:*:relative @3xl/tree:*:before:absolute @3xl/tree:*:before:-start-3 @3xl/tree:*:before:top-4 @3xl/tree:*:before:w-3 @3xl/tree:*:before:border-t @3xl/tree:*:before:border-input",
    "@3xl/tree:*:after:absolute @3xl/tree:*:after:-start-3 @3xl/tree:*:after:-top-2 @3xl/tree:*:after:bottom-0 @3xl/tree:*:after:border-s @3xl/tree:*:after:border-input",
    "@3xl/tree:*:first:after:top-4 @3xl/tree:*:last:after:bottom-auto @3xl/tree:*:last:after:h-6 @3xl/tree:*:only:after:hidden",
  ),
  node: "w-full @3xl/tree:w-40 @3xl/tree:shrink-0",
};

function getDepth(nodes: readonly ITreeDiagramNode[]): number {
  return nodes.length ? 1 + Math.max(...nodes.map((node) => getDepth(node.children ?? []))) : 0;
}

/** Four levels fit a reading column side by side; a deeper tree stays a list, so it never scrolls sideways. */
function getLayout(nodes: readonly ITreeDiagramNode[]): ILayout {
  const depth = getDepth(nodes);
  if (depth <= 3) return TREE_UP_TO_3;
  return depth === 4 ? TREE_OF_4 : LIST;
}

const NODE_CLASSES: Record<TreeDiagramState, string> = {
  done: "border-input",
  current: "border-foreground font-semibold",
  attention: "border-warning",
  planned: "border-dashed border-input",
};
const STATE_ICONS: Partial<Record<TreeDiagramState, ReactElement>> = {
  done: <CheckIcon aria-hidden className="size-3.5 text-success" />,
  attention: <TriangleAlertIcon aria-hidden className="size-3.5 text-warning" />,
};

function Node({ node, className }: { node: ITreeDiagramNode; className: string }): ReactElement {
  const { label, state, stateLabel, detail, note, action } = node;
  const actionId = useId();
  const content = (
    <>
      {STATE_ICONS[state] && <IconSlot>{STATE_ICONS[state]}</IconSlot>}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="break-words">{label}</span>
        <span className="line-clamp-3 text-xs font-normal break-words text-muted-foreground">
          {/* The check mark says "done" already; any other state is worth its words. */}
          <span className={cn(state === "done" && detail != null && "sr-only")}>{stateLabel}</span>
          {detail != null && (
            <>
              <span className={cn(state === "done" && "sr-only")}>: </span>
              {detail}
            </>
          )}
        </span>
        {note != null && <span className="text-xs font-normal break-words text-muted-foreground">{note}</span>}
      </span>
      {action && (
        <>
          <span id={actionId} hidden>
            {action.label}
          </span>
          <IconSlot className="text-muted-foreground [&_svg]:size-3.5">{action.icon}</IconSlot>
        </>
      )}
    </>
  );
  const classes = cn(
    "flex min-w-0 items-start gap-1.5 rounded-md border bg-background px-2 py-1.5 text-start text-sm",
    NODE_CLASSES[state],
    className,
  );
  if (!action)
    return (
      <div data-slot="tree-diagram-node" data-state={state} className={classes}>
        {content}
      </div>
    );
  return (
    <button
      type="button"
      data-slot="tree-diagram-node"
      data-state={state}
      aria-describedby={actionId}
      className={cn(classes, "hover:bg-accent hover:text-accent-foreground")}
      onClick={action.onSelect}
    >
      {content}
    </button>
  );
}

function Branch({ nodes, layout }: { nodes: readonly ITreeDiagramNode[]; layout: ILayout }): ReactElement[] {
  return nodes.map((node) => (
    <li key={node.id} data-slot="tree-diagram-item" className={layout.item}>
      <Node node={node} className={layout.node} />
      {node.children?.length ? (
        <ul className={layout.children}>
          <Branch nodes={node.children} layout={layout} />
        </ul>
      ) : null}
    </li>
  ));
}

/**
 * How things follow from each other, with where each one stands: boxes from left to right joined by lines, or an
 * indented list where the boxes do not fit side by side. For browsing files or expanding branches use `TreeView`.
 */
function TreeDiagram({ label, nodes }: ITreeDiagramProps): ReactElement {
  return (
    <div data-slot="tree-diagram" className="@container/tree min-w-0">
      <ul aria-label={label} className="flex min-w-0 flex-col gap-2">
        <Branch nodes={nodes} layout={getLayout(nodes)} />
      </ul>
    </div>
  );
}

export { TreeDiagram };
export type { ITreeDiagramProps, ITreeDiagramNode, ITreeDiagramAction, TreeDiagramState };
