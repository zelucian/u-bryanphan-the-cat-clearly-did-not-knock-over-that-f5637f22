// The Cat Clearly Did Not Knock Over That Mug
// Copies the bundled entry.png to /output/entry.png and verifies the gate:
// whole PNG, at most 1024x1024, at most 1 MiB. Node stdlib only, deterministic.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = "/output/entry.png";
const MAX_BYTES = 1024 * 1024;
const MAX_DIM = 1024;

function verifyPng(path: string): { width: number; height: number; bytes: number } {
  const buf = readFileSync(path);
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (buf.length < 33 || signature.some((b, i) => buf[i] !== b)) {
    throw new Error("entry.png is not a PNG (bad signature)");
  }
  // IHDR is the first chunk: width/height are big-endian uint32 at bytes 16/20.
  if (buf.toString("ascii", 12, 16) !== "IHDR") {
    throw new Error("entry.png is missing its IHDR chunk");
  }
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (width === 0 || height === 0 || width > MAX_DIM || height > MAX_DIM) {
    throw new Error(`entry.png dimensions ${width}x${height} exceed ${MAX_DIM}x${MAX_DIM}`);
  }
  if (buf.length > MAX_BYTES) {
    throw new Error(`entry.png is ${buf.length} bytes, over the 1 MiB gate`);
  }
  // A whole PNG ends with the 12-byte IEND chunk; a truncated copy must fail
  // here rather than at the gate.
  const iend = Buffer.from([0, 0, 0, 0, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
  if (!buf.subarray(buf.length - iend.length).equals(iend)) {
    throw new Error("entry.png is truncated (missing IEND chunk)");
  }
  return { width, height, bytes: buf.length };
}

const info = verifyPng(source);
mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
const written = verifyPng(target);
if (written.bytes !== statSync(source).size) {
  throw new Error("copied entry.png does not match the source size");
}
console.log(`wrote ${target}: ${info.width}x${info.height}, ${info.bytes} bytes`);
