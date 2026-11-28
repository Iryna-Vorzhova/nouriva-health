// Saves a photo as black-and-white WebP (Figma uses a B&W "Saturation" overlay).
// Usage: node scripts/bw-image.mjs <in> <out.webp> [maxWidth] [quality]
import sharp from "sharp";

const [input, output, maxWidth = "1600", quality = "78"] = process.argv.slice(2);
const info = await sharp(input)
  .resize({ width: Number(maxWidth), withoutEnlargement: true })
  .grayscale()
  .webp({ quality: Number(quality) })
  .toFile(output);
console.log(`${output}: ${info.width}×${info.height}, ${(info.size / 1024).toFixed(0)} KB`);
