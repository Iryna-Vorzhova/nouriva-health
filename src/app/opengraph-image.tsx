import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteName } from "@/lib/seo";

/**
 * Default Open Graph image (1200 × 630) for every page without its own image.
 * Articles set their photo in generateMetadata. Built at build time (static).
 * Brand colours from globals.css (bg-brand, accent, text-inverse): ImageResponse
 * cannot read CSS variables, so they are written here as values.
 * Font: the default ImageResponse font. Big Shoulders and Inter are not in
 * node_modules as files, and the build must not fetch fonts from the network.
 * The wordmark is the light footer logo (SVG), so the brand letters stay exact.
 */

export const alt = `${siteName} — dietetyka kliniczna i psychodietetyka`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colors = {
  bg: "#091E14",
  accent: "#E1FE61",
  text: "#FEFCFB",
};

async function svgDataUri(file: string) {
  // Reading a file is IO: cache it so the image is built at build time (cacheComponents).
  "use cache";
  const svg = await readFile(path.join(process.cwd(), "public/images/logo", file));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

export default async function OpengraphImage() {
  const [nouriva, health] = await Promise.all([
    svgDataUri("nouriva-footer.svg"),
    svgDataUri("health-footer.svg"),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 56,
        padding: 80,
        backgroundColor: colors.bg,
        color: colors.text,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs <img> */}
        <img src={nouriva} alt="" width={520} height={161} />
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs <img> */}
        <img src={health} alt="" width={420} height={157} />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ width: 64, height: 6, backgroundColor: colors.accent }} />
        <div style={{ fontSize: 44, color: colors.accent }}>
          Dietetyka kliniczna i psychodietetyka
        </div>
      </div>
    </div>,
    size,
  );
}
