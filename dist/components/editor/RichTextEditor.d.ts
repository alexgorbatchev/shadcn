import type { IAnalyticsProps } from "../../analytics/types.js";
import { type Editor } from "@tiptap/react";
import type { ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
type RichTextEditorProps = IAnalyticsProps & IDensityProps & {
    editor: Editor | null;
    label: string;
};
/** The caller owns a native Tiptap editor and its extensions, content, and persistence. */
declare function RichTextEditor({ editor, label, density, analytics }: RichTextEditorProps): ReactElement;
export { RichTextEditor };
export type { RichTextEditorProps };
export { useEditor, useEditorState, EditorContent } from "@tiptap/react";
export type { Editor, JSONContent, Content, Extensions } from "@tiptap/core";
export { default as StarterKit } from "@tiptap/starter-kit";
