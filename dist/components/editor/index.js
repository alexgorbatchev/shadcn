import {
  useAnalytics2
} from "../../chunk-r4m2rwnx.js";
import {
  useAnalyticsEnabled
} from "../../chunk-sngtcwn2.js";
import"../../chunk-gthhk560.js";
import"../../chunk-wz4271k5.js";
import"../../chunk-311evavt.js";
import"../../chunk-e6hk39ev.js";
import"../../chunk-y27kesza.js";
import"../../chunk-jpvw9xqy.js";
import"../../chunk-4je1rgy2.js";
import {
  Toolbar2,
  ToolbarButton2,
  ToolbarGroup2,
  ToolbarSeparator2
} from "../../chunk-vptvzqfp.js";
import"../../chunk-7rgee5rs.js";

// src/components/editor/RichTextEditor.tsx
import { useEffect, useEffectEvent } from "react";
import { EditorContent, useEditorState } from "@tiptap/react";
import { BoldIcon, ItalicIcon, ListIcon, ListOrderedIcon, RedoIcon, UndoIcon } from "lucide-react";
import { useEditor, useEditorState as useEditorState2, EditorContent as EditorContent2 } from "@tiptap/react";
import { default as default2 } from "@tiptap/starter-kit";
import { jsx, jsxs } from "react/jsx-runtime";
function RichTextEditor({ editor, label, density, analytics }) {
  const enabled = useAnalyticsEnabled(analytics);
  const track = useAnalytics2("RichTextEditor", analytics);
  const report = useEffectEvent(() => track({ name: "ui.commit" }));
  useEffect(() => {
    if (!editor || !enabled)
      return;
    let dirty = false;
    const update = () => {
      if (editor.isFocused)
        dirty = true;
    };
    const blur = () => {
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
    selector: ({ editor: current }) => ({
      bold: current?.isActive("bold") ?? false,
      italic: current?.isActive("italic") ?? false,
      bulletList: current?.isActive("bulletList") ?? false,
      orderedList: current?.isActive("orderedList") ?? false,
      undo: current?.can().undo() ?? false,
      redo: current?.can().redo() ?? false,
      editable: current?.isEditable ?? false
    })
  });
  return /* @__PURE__ */ jsxs("div", {
    "data-density": density,
    "data-scroll": "none",
    className: "min-w-0 rounded-sm border border-input bg-background",
    children: [
      /* @__PURE__ */ jsxs(Toolbar2, {
        "aria-label": `${label} formatting`,
        className: "rounded-b-none border-0 border-b border-border",
        children: [
          /* @__PURE__ */ jsxs(ToolbarGroup2, {
            children: [
              /* @__PURE__ */ jsx(ToolbarButton2, {
                variant: "ghost",
                "aria-label": "Bold",
                "aria-pressed": state?.bold,
                disabled: !state?.editable,
                onClick: () => editor?.chain().focus().toggleBold().run(),
                children: /* @__PURE__ */ jsx(BoldIcon, {})
              }),
              /* @__PURE__ */ jsx(ToolbarButton2, {
                variant: "ghost",
                "aria-label": "Italic",
                "aria-pressed": state?.italic,
                disabled: !state?.editable,
                onClick: () => editor?.chain().focus().toggleItalic().run(),
                children: /* @__PURE__ */ jsx(ItalicIcon, {})
              })
            ]
          }),
          /* @__PURE__ */ jsx(ToolbarSeparator2, {}),
          /* @__PURE__ */ jsxs(ToolbarGroup2, {
            children: [
              /* @__PURE__ */ jsx(ToolbarButton2, {
                variant: "ghost",
                "aria-label": "Bullet list",
                "aria-pressed": state?.bulletList,
                disabled: !state?.editable,
                onClick: () => editor?.chain().focus().toggleBulletList().run(),
                children: /* @__PURE__ */ jsx(ListIcon, {})
              }),
              /* @__PURE__ */ jsx(ToolbarButton2, {
                variant: "ghost",
                "aria-label": "Numbered list",
                "aria-pressed": state?.orderedList,
                disabled: !state?.editable,
                onClick: () => editor?.chain().focus().toggleOrderedList().run(),
                children: /* @__PURE__ */ jsx(ListOrderedIcon, {})
              })
            ]
          }),
          /* @__PURE__ */ jsx(ToolbarSeparator2, {}),
          /* @__PURE__ */ jsxs(ToolbarGroup2, {
            children: [
              /* @__PURE__ */ jsx(ToolbarButton2, {
                variant: "ghost",
                "aria-label": "Undo",
                disabled: !state?.editable || !state.undo,
                onClick: () => editor?.chain().focus().undo().run(),
                children: /* @__PURE__ */ jsx(UndoIcon, {})
              }),
              /* @__PURE__ */ jsx(ToolbarButton2, {
                variant: "ghost",
                "aria-label": "Redo",
                disabled: !state?.editable || !state.redo,
                onClick: () => editor?.chain().focus().redo().run(),
                children: /* @__PURE__ */ jsx(RedoIcon, {})
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx(EditorContent, {
        editor,
        "aria-label": label,
        className: "max-h-96 overflow-auto p-3 [&_.tiptap]:min-h-32 [&_.tiptap]:outline-none [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-2 [&_blockquote]:border-border [&_blockquote]:pl-3"
      })
    ]
  });
}
export {
  EditorContent2 as EditorContent,
  RichTextEditor,
  default2 as StarterKit,
  useEditor,
  useEditorState2 as useEditorState
};
