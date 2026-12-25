import type { JSX, ReactNode } from "react";
interface IFracProps {
  over: ReactNode;
  under: ReactNode;
  /** Use the smaller math fraction when it sits within a line of text. */
  inline?: boolean;
}
export function Frac({ over, under, inline = false }: IFracProps): JSX.Element {
  return (
    <math data-testid="Frac" data-slot="frac" displaystyle={inline ? "false" : "true"}>
      <mfrac>
        <mtext>{over}</mtext>
        <mtext>{under}</mtext>
      </mfrac>
    </math>
  );
}
