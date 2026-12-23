export { NativeTree } from "./fixtures/NativeTree";
export { FormDialogFocusFixture } from "./fixtures/FormDialogFocusFixture";

/** A silent 8 kHz mono WAV file of the given length. */
export function factory_silentAudio(seconds: number): Blob {
  const sampleRate = 8_000;
  const dataLength = seconds * sampleRate;
  const header = new DataView(new ArrayBuffer(44));
  const writeText = (offset: number, text: string): void =>
    [...text].forEach((character, index) => header.setUint8(offset + index, character.charCodeAt(0)));
  writeText(0, "RIFF");
  header.setUint32(4, 36 + dataLength, true);
  writeText(8, "WAVEfmt ");
  header.setUint32(16, 16, true);
  header.setUint16(20, 1, true);
  header.setUint16(22, 1, true);
  header.setUint32(24, sampleRate, true);
  header.setUint32(28, sampleRate, true);
  header.setUint16(32, 1, true);
  header.setUint16(34, 8, true);
  writeText(36, "data");
  header.setUint32(40, dataLength, true);
  return new Blob([header.buffer, new Uint8Array(dataLength).fill(128)], { type: "audio/wav" });
}
