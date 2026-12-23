import {
  VoiceStatusDot2
} from "./chunk-xg439a2k.js";
import {
  VoiceConnectButton2
} from "./chunk-2e0zmdg0.js";
import {
  VoiceMuteButton2
} from "./chunk-7kvv5zdb.js";
import {
  VoiceDisconnectButton2
} from "./chunk-g10grgw4.js";

// src/components/assistant-ui/native/VoiceControl.tsx
import { AuiIf } from "@assistant-ui/react";
import { jsx, jsxs } from "react/jsx-runtime";
function VoiceControl2() {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "VoiceControl",
    className: "flex items-center gap-2 border-b border-border px-2 py-1",
    children: [
      /* @__PURE__ */ jsx(VoiceStatusDot2, {}),
      /* @__PURE__ */ jsx(AuiIf, {
        condition: (s) => s.thread.voice === undefined || s.thread.voice.status.type === "ended",
        children: /* @__PURE__ */ jsx(VoiceConnectButton2, {})
      }),
      /* @__PURE__ */ jsx(AuiIf, {
        condition: (s) => s.thread.voice?.status.type === "starting",
        children: /* @__PURE__ */ jsx("span", {
          className: "aui-voice-status text-muted-foreground text-sm",
          children: "Connecting..."
        })
      }),
      /* @__PURE__ */ jsxs(AuiIf, {
        condition: (s) => s.thread.voice?.status.type === "running",
        children: [
          /* @__PURE__ */ jsx(VoiceMuteButton2, {}),
          /* @__PURE__ */ jsx(VoiceDisconnectButton2, {})
        ]
      })
    ]
  });
}

export { VoiceControl2 };
