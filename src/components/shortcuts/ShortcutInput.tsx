"use client";

import { useEffect, useRef, useState, type ComponentProps, type ReactElement } from "react";
import { formatShortcut } from "../command-core/formatShortcut.js";
import { recordShortcut } from "../command-core/recordShortcut.js";
import type { IShortcutRecorderOptions } from "../command-core/types.js";
import { Input } from "../Input.js";
import { useCommandRegistry } from "./hooks/useCommandRegistry.js";

type ShortcutInputProps = Omit<ComponentProps<typeof Input>, "value" | "defaultValue" | "onChange" | "readOnly"> &
  Pick<IShortcutRecorderOptions, "onReject" | "onCancel"> & {
    value: string;
    onValueChange: (shortcut: string) => void;
  };

/**
 * A field that takes the shortcut people press instead of text. While it has focus every key is recorded, except Tab,
 * which moves on, and Escape, which cancels.
 */
export function ShortcutInput({
  value,
  onValueChange,
  onReject,
  onCancel,
  onFocus,
  onBlur,
  ...props
}: ShortcutInputProps): ReactElement {
  const { platform } = useCommandRegistry();
  const [isRecording, setRecording] = useState(false);
  const handlers = useRef({ onValueChange, onReject, onCancel });
  useEffect(() => {
    handlers.current = { onValueChange, onReject, onCancel };
  });
  useEffect(() => {
    if (!isRecording) return;
    return recordShortcut({
      platform,
      onChange: (shortcut) => handlers.current.onValueChange(shortcut),
      onReject: () => handlers.current.onReject?.(),
      onCancel: () => handlers.current.onCancel?.(),
      onLeave: () => setRecording(false),
    });
  }, [isRecording, platform]);
  return (
    <Input
      placeholder="Press a shortcut"
      autoComplete="off"
      {...props}
      dir="ltr"
      readOnly
      value={value && formatShortcut(value, platform).text}
      onFocus={(event) => {
        onFocus?.(event);
        setRecording(true);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        setRecording(false);
      }}
    />
  );
}
