import { createInstrumenter } from "istanbul-lib-instrument";

const instrumenter = createInstrumenter({
  compact: false,
  esModules: true,
  produceSourceMap: true,
  autoWrap: true,
});

export default function istanbulLoader(source, sourceMap) {
  const callback = this.async();
  try {
    const code = instrumenter.instrumentSync(source, this.resourcePath, sourceMap ?? undefined);
    callback(null, code, instrumenter.lastSourceMap());
  } catch (error) {
    callback(error);
  }
}
