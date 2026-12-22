import fs from "node:fs";
import path from "node:path";

const showTrainingPhotos = process.env.NEXT_PUBLIC_SHOW_TRAINING_PHOTOS === "true";

if (!showTrainingPhotos) {
  const outPhotosDir = path.join(process.cwd(), "out", "images", "photos");
  if (fs.existsSync(outPhotosDir)) {
    for (const entry of fs.readdirSync(outPhotosDir, { withFileTypes: true })) {
      if (entry.isFile() && !entry.name.startsWith("head-office-building")) {
        fs.rmSync(path.join(outPhotosDir, entry.name), { force: true });
      }
    }
  }
}
