import {
  VoiceStatusDot2
} from "./chunk-9e38v2c0.js";
import {
  VoiceConnectButton2
} from "./chunk-jqrf3y5k.js";
import {
  VoiceMuteButton2
} from "./chunk-ds4azwpr.js";
import {
  VoiceDisconnectButton2
} from "./chunk-bmrjz70w.js";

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
