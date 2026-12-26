import {
  EveAskQuestion2
} from "./chunk-th2b21h9.js";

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
