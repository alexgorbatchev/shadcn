import type { ByteOptions } from "./types.js";

const BYTE_SYSTEMS = {
  decimal: { base: 1000, units: ["B", "kB", "MB", "GB", "TB", "PB"] },
  binary: { base: 1024, units: ["B", "KiB", "MiB", "GiB", "TiB", "PiB"] },
};

const wholeNumber = new Intl.NumberFormat("en", { maximumFractionDigits: 0 });
const oneDecimal = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });

/**
 * A size in bytes with at most one decimal, such as "512 B" or "1.5 MB". Returns an empty string for a value that is
 * not a number, and treats a negative one as zero.
 */
export function formatBytes(bytes: number, { system = "decimal" }: ByteOptions = {}): string {
  if (!Number.isFinite(bytes)) return "";
  const { base, units } = BYTE_SYSTEMS[system];
  let value = Math.max(0, bytes);
  let unit = 0;
  // Compares the rounded value, so 999,960 bytes read "1 MB" rather than "1,000 kB".
  while (unit < units.length - 1 && Math.round(value * 10) / 10 >= base) {
    value /= base;
    unit += 1;
  }
  return `${(unit === 0 ? wholeNumber : oneDecimal).format(value)} ${units[unit]}`;
}
