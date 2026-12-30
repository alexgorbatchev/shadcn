import {
  useAnalytics2
} from "../../chunk-r4m2rwnx.js";
import {
  useAnalyticsEnabled
} from "../../chunk-sngtcwn2.js";
import"../../chunk-0crpymmr.js";
import {
  Skeleton2
} from "../../chunk-y6x1gerz.js";
import"../../chunk-gthhk560.js";
import {
  Toolbar2,
  ToolbarButton2,
  ToolbarGroup2,
  ToolbarSeparator2
} from "../../chunk-j3r860ab.js";
import"../../chunk-311evavt.js";
import"../../chunk-rjjwytbx.js";
import"../../chunk-y27kesza.js";
import"../../chunk-jpvw9xqy.js";
import"../../chunk-9b8pb1x0.js";
import"../../chunk-psyx0tcy.js";
import"../../chunk-c79b4tq0.js";
import"../../chunk-ejjzevht.js";
import"../../chunk-v52w9cpw.js";
import"../../chunk-7rgee5rs.js";

// src/components/editor/RichTextEditor.tsx
import { Fragment, useEffect, useEffectEvent } from "react";
import { EditorContent, useEditorState } from "@tiptap/react";
import { BoldIcon, ItalicIcon, ListIcon, ListOrderedIcon, Redo2Icon, Undo2Icon } from "lucide-react";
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
    selector: () => ({
      bold: editor?.isActive("bold") ?? false,
      italic: editor?.isActive("italic") ?? false,
      bulletList: editor?.isActive("bulletList") ?? false,
      orderedList: editor?.isActive("orderedList") ?? false,
      undo: editor?.can().undo() ?? false,
      redo: editor?.can().redo() ?? false,
      editable: editor?.isEditable ?? false
    })
  });
  const isLocked = !state?.editable;
  const groups = [
    [
      {
        label: "Bold",
        icon: BoldIcon,
        isPressed: state?.bold ?? false,
        isDisabled: isLocked,
        run: () => editor?.chain().focus().toggleBold().run()
      },
      {
        label: "Italic",
        icon: ItalicIcon,
        isPressed: state?.italic ?? false,
        isDisabled: isLocked,
        run: () => editor?.chain().focus().toggleItalic().run()
      }
    ],
    [
      {
        label: "Bullet list",
        icon: ListIcon,
        isPressed: state?.bulletList ?? false,
        isDisabled: isLocked,
        run: () => editor?.chain().focus().toggleBulletList().run()
      },
      {
        label: "Numbered list",
        icon: ListOrderedIcon,
        isPressed: state?.orderedList ?? false,
        isDisabled: isLocked,
        run: () => editor?.chain().focus().toggleOrderedList().run()
      }
    ],
    [
      {
        label: "Undo",
        icon: Undo2Icon,
        isDisabled: isLocked || !state?.undo,
        run: () => editor?.chain().focus().undo().run()
      },
      {
        label: "Redo",
        icon: Redo2Icon,
        isDisabled: isLocked || !state?.redo,
        run: () => editor?.chain().focus().redo().run()
      }
    ]
  ];
  return /* @__PURE__ */ jsxs("div", {
    "data-density": density,
    "data-scroll": "none",
    "aria-busy": editor ? undefined : true,
    className: "min-w-0 rounded-sm border border-input bg-field has-[.tiptap:focus-visible]:border-focus has-[.tiptap:focus-visible]:ring-(length:--focus-extra) has-[.tiptap:focus-visible]:ring-focus",
    children: [
      /* @__PURE__ */ jsx(Toolbar2, {
        density,
        "aria-label": `${label} formatting`,
        className: "rounded-b-none border-0 border-b border-border",
        overflowLabel: "More formatting",
        overflowFinalFocus: () => editor?.view.dom ?? null,
        children: groups.map((group, index) => /* @__PURE__ */ jsxs(Fragment, {
          children: [
            index > 0 && /* @__PURE__ */ jsx(ToolbarSeparator2, {}),
            /* @__PURE__ */ jsx(ToolbarGroup2, {
              children: group.map((tool) => /* @__PURE__ */ jsx(ToolbarButton2, {
                variant: "ghost",
                size: "icon",
                "aria-label": tool.label,
                "aria-pressed": tool.isPressed,
                disabled: tool.isDisabled,
                onClick: tool.run,
                children: /* @__PURE__ */ jsx(tool.icon, {})
              }, tool.label))
            })
          ]
        }, group[0]?.label))
      }),
      editor ? /* @__PURE__ */ jsx(EditorContent, {
        editor,
        "aria-label": label,
        className: "max-h-96 overflow-auto p-3 [&_.tiptap]:min-h-32 [&_.tiptap]:outline-none [&_ul]:list-disc [&_ul]:ps-[4ch] [&_ol]:list-decimal [&_ol]:ps-[4ch] [&_blockquote]:border-s-2 [&_blockquote]:border-border [&_blockquote]:ps-3"
      }) : /* @__PURE__ */ jsx("div", {
        "data-slot": "rich-text-editor-placeholder",
        className: "p-3",
        children: /* @__PURE__ */ jsxs("div", {
          className: "flex min-h-32 flex-col gap-2",
          children: [
            /* @__PURE__ */ jsx(Skeleton2, {
              className: "h-4 w-3/4"
            }),
            /* @__PURE__ */ jsx(Skeleton2, {
              className: "h-4 w-1/2"
            })
          ]
        })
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
