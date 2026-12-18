import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { PROJECT_IMAGES_MANIFEST } from "../src/lib/projects/images-manifest.ts";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const MANIFEST_OUT = path.resolve(
  process.cwd(),
  "src/lib/projects/images-manifest.ts"
);

function sha256Short(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex").slice(0, 8);
}

async function createThumbnail(asset) {
  const relPath = asset.src.replace(/^\/+/, "");
  const absPath = path.join(PUBLIC_DIR, relPath);
  const sourceBuf = fs.readFileSync(absPath);
  const sourceHash = sha256Short(sourceBuf);

  const dir = path.dirname(relPath);
  const ext = path.extname(relPath);
  const baseName = path.basename(relPath, ext);
  const thumbsRelDir = path.join(dir, "thumbs");
  const thumbsAbsDir = path.join(PUBLIC_DIR, thumbsRelDir);
  fs.mkdirSync(thumbsAbsDir, { recursive: true });

  const targetWidth = asset.orientation === "portrait" ? 720 : 900;
  const { data: thumbBuf, info } = await sharp(sourceBuf)
    .resize({
      width: targetWidth,
      withoutEnlargement: true,
    })
    .webp({ quality: 78, effort: 5 })
    .toBuffer({ resolveWithObject: true });

  const thumbHash = sha256Short(thumbBuf);
  const thumbFilename = `${baseName}.${thumbHash}.webp`;
  const thumbAbsPath = path.join(thumbsAbsDir, thumbFilename);

  // Remove stale versioned files for this baseName
  for (const existing of fs.readdirSync(thumbsAbsDir)) {
    if (
      existing.startsWith(`${baseName}.`) &&
      existing.endsWith(".webp") &&
      existing !== thumbFilename
    ) {
      fs.unlinkSync(path.join(thumbsAbsDir, existing));
    }
  }

  if (!fs.existsSync(thumbAbsPath)) {
    fs.writeFileSync(thumbAbsPath, thumbBuf);
  }

  return {
    src: asset.src,
    thumbnailSrc: `/${thumbsRelDir.split(path.sep).join("/")}/${thumbFilename}`,
    width: asset.width,
    height: asset.height,
    thumbnailWidth: info.width,
    thumbnailHeight: info.height,
    aspectRatio: asset.aspectRatio,
    orientation: asset.orientation,
    sourceHash,
  };
}

async function main() {
  const outputManifest = {};
  let totalSourceBytes = 0;
  let totalThumbBytes = 0;
  let count = 0;

  for (const [slug, project] of Object.entries(PROJECT_IMAGES_MANIFEST)) {
    const hero = await createThumbnail(project.hero);
    const gallery = [];
    for (const item of project.gallery) {
      gallery.push(await createThumbnail(item));
    }

    outputManifest[slug] = { hero, gallery };

    for (const entry of [hero, ...gallery]) {
      totalSourceBytes += fs.statSync(path.join(PUBLIC_DIR, entry.src.slice(1))).size;
      totalThumbBytes += fs.statSync(
        path.join(PUBLIC_DIR, entry.thumbnailSrc.slice(1))
      ).size;
      count += 1;
    }
  }

  const fileContent = `import type { ProjectImageAsset } from "./types";

export interface ManifestProjectAssets {
  hero: Omit<ProjectImageAsset, "alt">;
  gallery: Omit<ProjectImageAsset, "alt">[];
}

export const PROJECT_IMAGES_MANIFEST = ${JSON.stringify(outputManifest, null, 2)} satisfies Record<string, ManifestProjectAssets>;
`;

  fs.writeFileSync(MANIFEST_OUT, fileContent, "utf8");
  console.log(
    `Generated ${count} versioned thumbnails. Source total: ${(totalSourceBytes / 1024 / 1024).toFixed(2)} MB -> Thumbs total: ${(totalThumbBytes / 1024 / 1024).toFixed(2)} MB`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
