import { useState, type JSX } from "react";
import { StepForwardIcon } from "lucide-react";
import { Button } from "../../../../../Button.js";
import { GenerationLoader } from "../../../../../assistant-ui/elements/GenerationLoader.js";
export function GenerationLoaderFixture(): JSX.Element {
  const [tick, setTick] = useState(0);
  return (
    <div className="flex flex-col items-center gap-4">
      <GenerationLoader label="Generating response" tick={tick} />
      <Button variant="outline" onClick={() => setTick((current) => current + 9)}>
        <StepForwardIcon aria-hidden="true" data-icon="inline-start" />
        Advance generation frame
      </Button>
    </div>
  );
}
