import { createInstrumenter } from "istanbul-lib-instrument";

const instrumenter = createInstrumenter({
  compact: false,
  esModules: true,
  autoWrap: true,
  parserPlugins: ["typescript", "jsx", "decorators-legacy"],
});

export default function istanbulLoader(source) {
  const callback = this.async();
  try {
    const code = instrumenter.instrumentSync(source, this.resourcePath);
    callback(null, code);
  } catch (error) {
    callback(error);
  }
}
