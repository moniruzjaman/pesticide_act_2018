import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(root, "public/og-image.svg");
const target = resolve(root, "public/og-image.png");

await sharp(source, { density: 144 })
  .resize(1200, 630, { fit: "cover" })
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toFile(target);

console.log("Generated public/og-image.png (1200×630).");
