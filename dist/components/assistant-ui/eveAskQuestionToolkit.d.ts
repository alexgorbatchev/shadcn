import { EveAskQuestion } from "./elements/EveAskQuestion.js";
export declare const eveAskQuestionToolkit: import("@assistant-ui/react").Toolkit & {
    readonly ask_question: {
        readonly type: "backend";
        readonly display: "standalone";
        readonly render: typeof EveAskQuestion;
    };
};
