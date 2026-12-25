import { MousePointerClickIcon } from "lucide-react";
import { useState, type ReactElement } from "react";
import { Button } from "../../../../Button.js";

export function SidebarPage(): ReactElement {
  const [clicks, setClicks] = useState(0);
  return (
    <main aria-label="Project page" className="flex flex-wrap items-center gap-4 p-4">
      <Button onClick={() => setClicks(clicks + 1)}>
        <MousePointerClickIcon aria-hidden="true" data-icon="inline-start" />
        Use project page
      </Button>
      <output aria-label="Page interactions" className="text-sm text-muted-foreground">
        Page clicks {clicks}
      </output>
    </main>
  );
}
