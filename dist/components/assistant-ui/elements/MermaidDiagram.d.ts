import { type JSX } from "react";
export interface IMermaidDiagramProps {
    code: string;
    streaming?: boolean;
}
export declare function MermaidDiagram({ code, streaming }: IMermaidDiagramProps): JSX.Element;
