import { useState, type ReactElement } from "react";
import { ListPlusIcon, PlayIcon, SquareIcon } from "lucide-react";
import { Button } from "../../../../Button.js";
import { ReasoningRoot } from "../../../../assistant-ui/elements/ReasoningRoot.js";
import { ReasoningTrigger } from "../../../../assistant-ui/elements/ReasoningTrigger.js";
import { ReasoningContent } from "../../../../assistant-ui/elements/ReasoningContent.js";
import { ReasoningText } from "../../../../assistant-ui/elements/ReasoningText.js";

interface IReasoningPreviewFixtureProps {
  defaultOpen?: boolean;
  onAnimationStart?: () => void;
}
export function ReasoningPreviewFixture({
  defaultOpen,
  onAnimationStart,
}: IReasoningPreviewFixtureProps): ReactElement {
  const [streaming, setStreaming] = useState(false);
  const [count, setCount] = useState(30);
  return (
    <>
      <ReasoningRoot streaming={streaming} defaultOpen={defaultOpen} onAnimationStart={onAnimationStart}>
        <ReasoningTrigger active={streaming} />
        <ReasoningContent>
          <ReasoningText>
            {Array.from({ length: count }, (_, index) => (
              <p key={index}>Reasoning step {index + 1}</p>
            ))}
          </ReasoningText>
        </ReasoningContent>
      </ReasoningRoot>
      <div role="group" aria-label="Simulate reasoning" className="flex flex-wrap gap-2">
        <p className="basis-full text-sm text-muted-foreground">Simulate reasoning</p>
        <Button variant="outline" onClick={() => setStreaming(true)}>
          <PlayIcon aria-hidden="true" data-icon="inline-start" />
          Start reasoning
        </Button>
        <Button variant="outline" onClick={() => setStreaming(false)}>
          <SquareIcon aria-hidden="true" data-icon="inline-start" />
          Finish reasoning
        </Button>
        <Button variant="outline" onClick={() => setCount((current) => current + 10)}>
          <ListPlusIcon aria-hidden="true" data-icon="inline-start" />
          Append reasoning
        </Button>
      </div>
    </>
  );
}
