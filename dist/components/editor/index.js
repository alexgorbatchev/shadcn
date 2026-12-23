import {
  useAnalytics2
} from "../../chunk-r4m2rwnx.js";
import {
  useAnalyticsEnabled
} from "../../chunk-sngtcwn2.js";
import {
  cn2
} from "../../chunk-hfz4zr92.js";
import"../../chunk-311evavt.js";
import"../../chunk-e6hk39ev.js";
import"../../chunk-y27kesza.js";
import"../../chunk-jpvw9xqy.js";
import {
  buttonVariants2
} from "../../chunk-j96rq7kq.js";
import {
  MenuPopup,
  MenuItem2,
  MenuCheckboxItem2,
  MenuSeparator2
} from "../../chunk-51j8gzhe.js";
import {
  DropdownMenu2,
  DropdownMenuTrigger2
} from "../../chunk-v70wndn1.js";
import"../../chunk-gthhk560.js";
import {
  Toolbar2,
  ToolbarButton2,
  ToolbarGroup2,
  ToolbarSeparator2
} from "../../chunk-0q2mq8h7.js";
import"../../chunk-7rgee5rs.js";

// src/components/editor/RichTextEditor.tsx
import { Fragment, useEffect, useEffectEvent, useRef as useRef2 } from "react";
import { EditorContent, useEditorState } from "@tiptap/react";
import {
  BoldIcon,
  EllipsisIcon,
  ItalicIcon,
  ListIcon,
  ListOrderedIcon,
  Redo2Icon,
  Undo2Icon
} from "lucide-react";

// src/components/editor/hooks/useFittingToolCount.ts
import { useLayoutEffect, useRef, useState } from "react";

// src/components/editor/getFittingToolCount.ts
function getFittingToolCount(groupSizes, metrics) {
  const { available, tool, gap, separator } = metrics;
  const total = groupSizes.reduce((sum, size) => sum + size, 0);
  const divider = separator + 2 * gap;
  let width = 0;
  let count = 0;
  let fitting = 1;
  for (const [groupIndex, size] of groupSizes.entries()) {
    if (groupIndex > 0)
      width += divider;
    for (let index = 0;index < size; index += 1) {
      if (index > 0)
        width += gap;
      width += tool;
      count += 1;
      const needed = count === total ? width : width + divider + tool;
      if (needed <= available + 0.5)
        fitting = count;
    }
  }
  return fitting;
}

// src/components/editor/hooks/useFittingToolCount.ts
function useFittingToolCount(groupSizes) {
  const toolbarRef = useRef(null);
  const [count, setCount] = useState(() => groupSizes.reduce((sum, size) => sum + size, 0));
  const sizesKey = groupSizes.join(" ");
  useLayoutEffect(() => {
    const toolbar = toolbarRef.current;
    const tool = toolbar?.querySelector("button");
    if (!toolbar || !tool)
      return;
    const sizes = sizesKey.split(" ").map(Number);
    const measure = () => {
      const style = getComputedStyle(toolbar);
      const rem = parseFloat(getComputedStyle(toolbar.ownerDocument.documentElement).fontSize);
      setCount(getFittingToolCount(sizes, {
        available: toolbar.clientWidth - parseFloat(style.paddingInlineStart) - parseFloat(style.paddingInlineEnd),
        tool: tool.getBoundingClientRect().width,
        gap: parseFloat(style.columnGap),
        separator: 1 + rem / 2
      }));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(toolbar);
    observer.observe(tool);
    return () => observer.disconnect();
  }, [sizesKey]);
  return { toolbarRef, count };
}

// src/components/editor/RichTextEditor.tsx
import { useEditor, useEditorState as useEditorState2, EditorContent as EditorContent2 } from "@tiptap/react";
import { default as default2 } from "@tiptap/starter-kit";
import { jsx, jsxs, Fragment as Fragment2 } from "react/jsx-runtime";
var toolButtonClasses = cn2(buttonVariants2({ variant: "ghost", size: "icon" }), "px-0");
function sliceToolGroups(groups, start, end) {
  let offset = 0;
  return groups.map((group) => {
    const tools = group.slice(Math.max(0, start - offset), Math.max(0, end - offset));
    offset += group.length;
    return tools;
  }).filter((group) => group.length > 0);
}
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
  const { toolbarRef, count } = useFittingToolCount(groups.map((group) => group.length));
  const shownGroups = sliceToolGroups(groups, 0, count);
  const overflowGroups = sliceToolGroups(groups, count, Infinity);
  const isToolChosenRef = useRef2(false);
  return /* @__PURE__ */ jsxs("div", {
    "data-density": density,
    "data-scroll": "none",
    className: "min-w-0 rounded-sm border border-input bg-background",
    children: [
      /* @__PURE__ */ jsxs(Toolbar2, {
        ref: toolbarRef,
        "aria-label": `${label} formatting`,
        className: "rounded-b-none border-0 border-b border-border",
        children: [
          shownGroups.map((group, index) => /* @__PURE__ */ jsxs(Fragment, {
            children: [
              index > 0 && /* @__PURE__ */ jsx(ToolbarSeparator2, {}),
              /* @__PURE__ */ jsx(ToolbarGroup2, {
                children: group.map((tool) => /* @__PURE__ */ jsx(ToolbarButton2, {
                  variant: "ghost",
                  className: toolButtonClasses,
                  "aria-label": tool.label,
                  "aria-pressed": tool.isPressed,
                  disabled: tool.isDisabled,
                  onClick: tool.run,
                  children: /* @__PURE__ */ jsx(tool.icon, {})
                }, tool.label))
              })
            ]
          }, group[0]?.label)),
          overflowGroups.length > 0 && /* @__PURE__ */ jsxs(Fragment2, {
            children: [
              /* @__PURE__ */ jsx(ToolbarSeparator2, {}),
              /* @__PURE__ */ jsxs(DropdownMenu2, {
                onOpenChange: (open) => {
                  if (open)
                    isToolChosenRef.current = false;
                },
                children: [
                  /* @__PURE__ */ jsx(DropdownMenuTrigger2, {
                    render: /* @__PURE__ */ jsx(ToolbarButton2, {
                      variant: "ghost",
                      className: toolButtonClasses,
                      "aria-label": "More formatting"
                    }),
                    children: /* @__PURE__ */ jsx(EllipsisIcon, {})
                  }),
                  /* @__PURE__ */ jsx(MenuPopup, {
                    density,
                    align: "end",
                    finalFocus: () => isToolChosenRef.current && editor ? editor.view.dom : true,
                    children: overflowGroups.map((group, index) => /* @__PURE__ */ jsxs(Fragment, {
                      children: [
                        index > 0 && /* @__PURE__ */ jsx(MenuSeparator2, {}),
                        group.map((tool) => {
                          const choose = () => {
                            isToolChosenRef.current = true;
                            tool.run();
                          };
                          return tool.isPressed === undefined ? /* @__PURE__ */ jsxs(MenuItem2, {
                            disabled: tool.isDisabled,
                            onClick: choose,
                            children: [
                              /* @__PURE__ */ jsx(tool.icon, {}),
                              tool.label
                            ]
                          }, tool.label) : /* @__PURE__ */ jsxs(MenuCheckboxItem2, {
                            closeOnClick: true,
                            checked: tool.isPressed,
                            disabled: tool.isDisabled,
                            onCheckedChange: choose,
                            children: [
                              /* @__PURE__ */ jsx(tool.icon, {}),
                              tool.label
                            ]
                          }, tool.label);
                        })
                      ]
                    }, group[0]?.label))
                  })
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx(EditorContent, {
        editor,
        "aria-label": label,
        className: "max-h-96 overflow-auto p-3 [&_.tiptap]:min-h-32 [&_.tiptap]:outline-none [&_ul]:list-disc [&_ul]:ps-6 [&_ol]:list-decimal [&_ol]:ps-6 [&_blockquote]:border-s-2 [&_blockquote]:border-border [&_blockquote]:ps-3"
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
