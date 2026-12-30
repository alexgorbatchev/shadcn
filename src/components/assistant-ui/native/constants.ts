import { cva } from "class-variance-authority";
export const toolGroupVariants = cva("aui-tool-group-root group/tool-group w-full", {
  variants: {
    variant: {
      outline: "rounded-md border",
      ghost: "",
      // Reads as a line of the text around it: no box, and its label starts where that text starts.
      line: "",
      muted: "border-muted-foreground/30 bg-muted/30 rounded-md border",
    },
  },
  defaultVariants: { variant: "outline" },
});
