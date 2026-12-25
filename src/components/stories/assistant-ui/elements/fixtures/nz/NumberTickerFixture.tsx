import { useState, type ComponentProps, type JSX } from "react";
import { PlusIcon } from "lucide-react";
import { Button } from "../../../../../Button.js";
import { NumberTicker } from "../../../../../assistant-ui/elements/NumberTicker.js";
export function NumberTickerFixture({ value: initialValue, label }: ComponentProps<typeof NumberTicker>): JSX.Element {
  const [value, setValue] = useState(initialValue);
  return (
    <section aria-label="Live token counter" className="grid w-fit justify-items-center gap-3">
      <NumberTicker value={value} label={label} />
      <Button onClick={() => setValue((current) => current + 1)}>
        <PlusIcon data-icon="inline-start" />
        Add one token
      </Button>
    </section>
  );
}
