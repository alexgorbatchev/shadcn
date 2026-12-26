import { Fragment, useEffect, useEffectEvent } from "react";
import type { IAnalyticsProps } from "../../analytics/types.js";
import { useAnalyticsEnabled } from "../../hooks/useAnalyticsEnabled.js";
import { useAnalytics } from "../../hooks/useAnalytics.js";
import { EditorContent, useEditorState, type Editor } from "@tiptap/react";
import { BoldIcon, ItalicIcon, ListIcon, ListOrderedIcon, Redo2Icon, Undo2Icon, type LucideIcon } from "lucide-react";
import type { ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
import { Skeleton } from "../Skeleton.js";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "../Toolbar.js";

interface IEditorTool {
  label: string;
  icon: LucideIcon;
  /** Whether the format is on at the selection; undefined for an action, such as Undo. */
  isPressed?: boolean;
  isDisabled: boolean;
  run: () => void;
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

  return (
    <div
      data-density={density}
      data-scroll="none"
      aria-busy={editor ? undefined : true}
      className="min-w-0 rounded-sm border border-input bg-field has-[.tiptap:focus-visible]:border-focus has-[.tiptap:focus-visible]:ring-(length:--focus-extra) has-[.tiptap:focus-visible]:ring-focus"
    >
      <Toolbar
        density={density}
        aria-label={`${label} formatting`}
        className="rounded-b-none border-0 border-b border-border"
        overflowLabel="More formatting"
        // A tool used from the menu returns to the text it changed.
        overflowFinalFocus={() => editor?.view.dom ?? null}
      >
        {groups.map((group, index) => (
          <Fragment key={group[0]?.label}>
            {index > 0 && <ToolbarSeparator />}
            <ToolbarGroup>
              {group.map((tool) => (
                <ToolbarButton
                  key={tool.label}
                  variant="ghost"
                  size="icon"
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
      </Toolbar>
      {editor ? (
        <EditorContent
          editor={editor}
          aria-label={label}
          // 4ch holds a two-digit list number inside the text's inset.
          className="max-h-96 overflow-auto p-3 [&_.tiptap]:min-h-32 [&_.tiptap]:outline-none [&_ul]:list-disc [&_ul]:ps-[4ch] [&_ol]:list-decimal [&_ol]:ps-[4ch] [&_blockquote]:border-s-2 [&_blockquote]:border-border [&_blockquote]:ps-3"
        />
      ) : (
        <div data-slot="rich-text-editor-placeholder" className="p-3">
          <div className="flex min-h-32 flex-col gap-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      )}
    </div>
  );
}
export { RichTextEditor };
export type { RichTextEditorProps };
export { useEditor, useEditorState, EditorContent } from "@tiptap/react";
export type { Editor, JSONContent, Content, Extensions } from "@tiptap/core";
export { default as StarterKit } from "@tiptap/starter-kit";
