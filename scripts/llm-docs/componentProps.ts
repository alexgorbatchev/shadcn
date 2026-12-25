import ts from "typescript";
import type { ComponentProp } from "./types";

// Keep package-defined props, including inferred variant choices. A React control also inherits
// hundreds of DOM attributes, and its overloads can have different sets of valid props.
export function componentProps(
  symbol: ts.Symbol | undefined,
  checker: ts.TypeChecker,
  sourceRoot: string,
): ComponentProp[] {
  const declaration = symbol?.valueDeclaration;
  if (!declaration) return [];
  const component = checker.getTypeOfSymbolAtLocation(symbol, declaration);
  const parameter = component.getCallSignatures()[0]?.getParameters()[0];
  if (!parameter) return [];
  const props = checker.getTypeOfSymbolAtLocation(parameter, declaration);
  const entries = props.getProperties().flatMap((property): ComponentProp[] => {
    const node = property.declarations?.find((item) => item.getSourceFile().fileName.startsWith(sourceRoot));
    if (!node) return [];
    const optional = Boolean(property.flags & ts.SymbolFlags.Optional);
    const resolved = checker.typeToString(
      checker.getTypeOfSymbolAtLocation(property, declaration),
      declaration,
      ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope,
    );
    // Preserve the author's concise type alias when inference expands it to a large anonymous type.
    const type =
      (resolved.length > 240 || resolved.includes("import(")) && ts.isPropertySignature(node) && node.type
        ? node.type.getText()
        : resolved;
    return [
      {
        name: property.name,
        type: optional ? type.replace(/ \| undefined$/, "") : type,
        optional,
        description: ts.displayPartsToString(property.getDocumentationComment(checker)).trim(),
      },
    ];
  });
  return entries.sort((a, b) => Number(a.optional) - Number(b.optional) || a.name.localeCompare(b.name, "en"));
}
