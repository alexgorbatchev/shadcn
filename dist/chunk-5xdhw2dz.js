import {
  EveAskQuestion2
} from "./chunk-yrp4e4bs.js";

// src/components/assistant-ui/eveAskQuestionToolkit.ts
import { defineToolkit } from "@assistant-ui/react";
var eveAskQuestionToolkit2 = defineToolkit({
  ask_question: {
    type: "backend",
    display: "standalone",
    render: EveAskQuestion2
  }
});

export { eveAskQuestionToolkit2 };
