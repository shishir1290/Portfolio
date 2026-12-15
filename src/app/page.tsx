import fs from "node:fs";
import path from "node:path";
import React from "react";
import { PortfolioExperience } from "@/components/PortfolioExperience";

export const dynamic = "force-dynamic";

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif"]);

function getWallFrameImages(): string[] {
  const framesDir = path.join(process.cwd(), "public", "images", "frames");
  try {
    return fs
      .readdirSync(framesDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b))
      .map((fileName) => `/images/frames/${encodeURIComponent(fileName)}`);
  } catch {
    return [];
  }
}

export default function HomePage() {
  const frameImages = getWallFrameImages();

  return (
    <main>
      <PortfolioExperience frameImages={frameImages} />
    </main>
  );
}
