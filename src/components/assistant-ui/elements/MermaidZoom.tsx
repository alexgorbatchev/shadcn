import type { JSX, ReactNode } from "react";
import { Maximize2Icon } from "lucide-react";
import { Button } from "../../Button.js";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "../../Dialog.js";
import { DiagramViewerFrame } from "../../image-viewer/DiagramViewer.js";
import { MermaidSvg } from "./MermaidSvg.js";

interface IMermaidZoomProps {
  svg: string;
  children: ReactNode;
}

export function MermaidZoom({ svg, children }: IMermaidZoomProps): JSX.Element {
  return (
    <div data-testid="MermaidZoom" className="relative">
      {children}
      <Dialog>
        <div className="absolute end-2 top-3 rounded-sm bg-card">
          <DialogTrigger
            render={<Button variant="secondary" size="icon" hitArea="large" aria-label="Expand diagram" />}
          >
            <Maximize2Icon aria-hidden="true" />
          </DialogTrigger>
        </div>
        <DialogContent size="fullscreen" aria-describedby={undefined}>
          <DialogTitle>Diagram</DialogTitle>
          <DiagramViewerFrame
            svg={svg}
            label="Diagram"
            defaultZoom="fit"
            showZoomControl
            surface={<MermaidSvg svg={svg} isExpanded />}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
