import { Fragment, useEffect, useEffectEvent, useRef } from "react";
import type { IAnalyticsProps } from "../../analytics/types.js";
import { useAnalyticsEnabled } from "../../hooks/useAnalyticsEnabled.js";
import { useAnalytics } from "../../hooks/useAnalytics.js";
import { EditorContent, useEditorState, type Editor } from "@tiptap/react";
import {
  BoldIcon,
  EllipsisIcon,
  ItalicIcon,
  ListIcon,
  ListOrderedIcon,
  Redo2Icon,
  Undo2Icon,
  type LucideIcon,
} from "lucide-react";
import type { ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
import { cn } from "../../utils/cn.js";
import { buttonVariants } from "../Button.js";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../DropdownMenu.js";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "../Toolbar.js";
import { useFittingToolCount } from "./hooks/useFittingToolCount.js";

interface IEditorTool {
  label: string;
  icon: LucideIcon;
  /** Whether the format is on at the selection; undefined for an action, such as Undo. */
  isPressed?: boolean;
  isDisabled: boolean;
  run: () => void;
}

// Square like every icon button; ToolbarButton itself is sized for text.
const toolButtonClasses = cn(buttonVariants({ variant: "ghost", size: "icon" }), "px-0");

/** The groups' tools from `start` up to `end`, counted across groups, without the groups that end up empty. */
function sliceToolGroups(groups: readonly IEditorTool[][], start: number, end: number): IEditorTool[][] {
  let offset = 0;
  return groups
    .map((group) => {
      const tools = group.slice(Math.max(0, start - offset), Math.max(0, end - offset));
      offset += group.length;
      return tools;
    })
    .filter((group) => group.length > 0);
}

type RichTextEditorProps = IAnalyticsProps &
  IDensityProps & {
    editor: Editor | null;
    label: string;
  };
/**
 * The caller owns a native Tiptap editor and its extensions, content, and persistence. Tools that do not fit the
 * toolbar's width move into a "More formatting" menu.
 */
function RichTextEditor({ editor, label, density, analytics }: RichTextEditorProps): ReactElement {
  const enabled = useAnalyticsEnabled(analytics);
  const track = useAnalytics("RichTextEditor", analytics);
  const report = useEffectEvent(() => track({ name: "ui.commit" }));
  useEffect(() => {
    if (!editor || !enabled) return;
    let dirty = false;
    const update = (): void => {
      if (editor.isFocused) dirty = true;
    };
    const blur = (): void => {
      if (dirty) {
        dirty = false;
        report();
      }
    };
    editor.on("update", update);
    editor.on("blur", blur);
    return () => {
      editor.off("update", update);
      editor.off("blur", blur);
    };
  }, [editor, enabled]);
  const state = useEditorState({
    editor,
    // The snapshot passed here keeps the previous editor until the first transaction, so a new editor would show its
    // tools disabled until someone types.
    selector: () => ({
      bold: editor?.isActive("bold") ?? false,
      italic: editor?.isActive("italic") ?? false,
      bulletList: editor?.isActive("bulletList") ?? false,
      orderedList: editor?.isActive("orderedList") ?? false,
      undo: editor?.can().undo() ?? false,
      redo: editor?.can().redo() ?? false,
      editable: editor?.isEditable ?? false,
    }),
  });
  const isLocked = !state?.editable;
  const groups: IEditorTool[][] = [
    [
      {
        label: "Bold",
        icon: BoldIcon,
        isPressed: state?.bold ?? false,
        isDisabled: isLocked,
        run: () => editor?.chain().focus().toggleBold().run(),
      },
      {
        label: "Italic",
        icon: ItalicIcon,
        isPressed: state?.italic ?? false,
        isDisabled: isLocked,
        run: () => editor?.chain().focus().toggleItalic().run(),
      },
    ],
    [
      {
        label: "Bullet list",
        icon: ListIcon,
        isPressed: state?.bulletList ?? false,
        isDisabled: isLocked,
        run: () => editor?.chain().focus().toggleBulletList().run(),
      },
      {
        label: "Numbered list",
        icon: ListOrderedIcon,
        isPressed: state?.orderedList ?? false,
        isDisabled: isLocked,
        run: () => editor?.chain().focus().toggleOrderedList().run(),
      },
    ],
    [
      {
        label: "Undo",
        icon: Undo2Icon,
        isDisabled: isLocked || !state?.undo,
        run: () => editor?.chain().focus().undo().run(),
      },
      {
        label: "Redo",
        icon: Redo2Icon,
        isDisabled: isLocked || !state?.redo,
        run: () => editor?.chain().focus().redo().run(),
      },
    ],
  ];
  const { toolbarRef, count } = useFittingToolCount(groups.map((group) => group.length));
  const shownGroups = sliceToolGroups(groups, 0, count);
  const overflowGroups = sliceToolGroups(groups, count, Infinity);
  // A tool used from the menu returns to the text it changed; Escape returns to the menu's button.
  const isToolChosenRef = useRef(false);

  return (
    <div data-density={density} data-scroll="none" className="min-w-0 rounded-sm border border-input bg-background">
      <Toolbar
        ref={toolbarRef}
        aria-label={`${label} formatting`}
        className="rounded-b-none border-0 border-b border-border"
      >
        {shownGroups.map((group, index) => (
          <Fragment key={group[0]?.label}>
            {index > 0 && <ToolbarSeparator />}
            <ToolbarGroup>
              {group.map((tool) => (
                <ToolbarButton
                  key={tool.label}
                  variant="ghost"
                  className={toolButtonClasses}
                  aria-label={tool.label}
                  aria-pressed={tool.isPressed}
                  disabled={tool.isDisabled}
                  onClick={tool.run}
                >
                  <tool.icon />
                </ToolbarButton>
              ))}
            </ToolbarGroup>
          </Fragment>
        ))}
        {overflowGroups.length > 0 && (
          <>
            <ToolbarSeparator />
            <DropdownMenu
              onOpenChange={(open) => {
                if (open) isToolChosenRef.current = false;
              }}
            >
              <DropdownMenuTrigger
                render={<ToolbarButton variant="ghost" className={toolButtonClasses} aria-label="More formatting" />}
              >
                <EllipsisIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                density={density}
                align="end"
                finalFocus={() => (isToolChosenRef.current && editor ? editor.view.dom : true)}
              >
                {overflowGroups.map((group, index) => (
                  <Fragment key={group[0]?.label}>
                    {index > 0 && <DropdownMenuSeparator />}
                    {group.map((tool) => {
                      const choose = (): void => {
                        isToolChosenRef.current = true;
                        tool.run();
                      };
                      return tool.isPressed === undefined ? (
                        <DropdownMenuItem key={tool.label} disabled={tool.isDisabled} onClick={choose}>
                          <tool.icon />
                          {tool.label}
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuCheckboxItem
                          key={tool.label}
                          closeOnClick
                          checked={tool.isPressed}
                          disabled={tool.isDisabled}
                          onCheckedChange={choose}
                        >
                          <tool.icon />
                          {tool.label}
                        </DropdownMenuCheckboxItem>
                      );
                    })}
                  </Fragment>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        )}
      </Toolbar>
      <EditorContent
        editor={editor}
        aria-label={label}
        className="max-h-96 overflow-auto p-3 [&_.tiptap]:min-h-32 [&_.tiptap]:outline-none [&_ul]:list-disc [&_ul]:ps-6 [&_ol]:list-decimal [&_ol]:ps-6 [&_blockquote]:border-s-2 [&_blockquote]:border-border [&_blockquote]:ps-3"
      />
    </div>
  );
}
export { RichTextEditor };
export type { RichTextEditorProps };
export { useEditor, useEditorState, EditorContent } from "@tiptap/react";
export type { Editor, JSONContent, Content, Extensions } from "@tiptap/core";
export { default as StarterKit } from "@tiptap/starter-kit";
