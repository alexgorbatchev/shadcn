import"../../chunk-7ny0vyek.js";
import"../../chunk-8ssktt4b.js";
import {
  cn2
} from "../../chunk-sz57pn6b.js";
import"../../chunk-311evavt.js";
import"../../chunk-e6hk39ev.js";
import"../../chunk-x90xmrba.js";
import"../../chunk-jpvw9xqy.js";
import {
  Button2
} from "../../chunk-6w7x45f2.js";
import {
  useAnalyticsCallback
} from "../../chunk-5mydsjp3.js";

// src/components/file-upload/FileUpload.tsx
import { useId } from "react";
import { useDropzone } from "react-dropzone";
import { FolderOpenIcon, UploadIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function FileUpload({
  analytics,
  label,
  description,
  children,
  name,
  density,
  ...options
}) {
  const onDrop = useAnalyticsCallback("FileUpload", analytics, { name: "ui.commit" }, options.onDrop);
  const descriptionId = useId();
  const { getRootProps, getInputProps, open, isDragActive, isDragReject, isProcessing, fileRejections } = useDropzone({
    ...options,
    onDrop,
    noClick: true,
    noKeyboard: true
  });
  return /* @__PURE__ */ jsxs("div", {
    "data-density": density,
    className: "grid gap-3",
    children: [
      /* @__PURE__ */ jsxs("div", {
        ...getRootProps({
          role: "group",
          "aria-label": label,
          "aria-describedby": description ? descriptionId : undefined,
          "aria-busy": isProcessing,
          "data-scroll": "none",
          className: cn2("grid justify-items-center gap-3 rounded-sm border border-dashed border-input bg-card p-6 text-center", isDragActive && "border-primary bg-accent", isDragReject && "border-destructive", options.disabled && "border-muted-foreground bg-transparent text-muted-foreground")
        }),
        children: [
          /* @__PURE__ */ jsx("input", {
            ...getInputProps({ name, "aria-label": label })
          }),
          /* @__PURE__ */ jsx(UploadIcon, {
            "aria-hidden": "true",
            className: "size-6 text-muted-foreground"
          }),
          /* @__PURE__ */ jsx("p", {
            className: "text-sm font-medium",
            children: label
          }),
          description && /* @__PURE__ */ jsx("p", {
            id: descriptionId,
            className: "text-sm text-muted-foreground",
            children: description
          }),
          /* @__PURE__ */ jsxs(Button2, {
            type: "button",
            variant: "outline",
            onClick: open,
            disabled: options.disabled || isProcessing,
            children: [
              /* @__PURE__ */ jsx(FolderOpenIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }),
              "Choose files"
            ]
          }),
          isDragActive && /* @__PURE__ */ jsx("p", {
            role: "status",
            children: isDragReject ? "Some files cannot be accepted." : "Drop files here."
          })
        ]
      }),
      fileRejections.length > 0 && /* @__PURE__ */ jsx("ul", {
        role: "alert",
        className: "space-y-1 text-sm text-destructive",
        children: fileRejections.map(({ file, errors }, index) => /* @__PURE__ */ jsxs("li", {
          children: [
            file.name,
            ": ",
            errors.map((error) => error.message).join(" ")
          ]
        }, `${file.name}-${index}`))
      }),
      children
    ]
  });
}
export {
  FileUpload
};
