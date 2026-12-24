import fs from "node:fs";
import path from "node:path";
import { siteConfig } from "./site-config";

export type TrainingPhotoKey =
  | "caregiver-trainees-group"
  | "caregiver-bed-pan-practice"
  | "caregiver-blood-pressure-practice"
  | "caregiver-making-bed-practice"
  | "caregiver-crutch-assistance-practice"
  | "caregiver-wheelchair-practice"
  | "japanese-class"
  | "outdoor-training-walk"
  | "briefing-sukma-shirts"
  | "construction-trainees-briefing"
  | "electrical-installation-practice"
  | "plastering-practice";

export interface PhotoAsset {
  key: string;
  src: string;
  src800: string;
  fallbackSrc: string;
  width: number;
  height: number;
}

const TRAINING_PHOTO_DIMENSIONS: Record<
  TrainingPhotoKey,
  { width: number; height: number }
> = {
  "caregiver-trainees-group": { width: 1600, height: 1201 },
  "caregiver-bed-pan-practice": { width: 1600, height: 1201 },
  "caregiver-blood-pressure-practice": { width: 1600, height: 1201 },
  "caregiver-making-bed-practice": { width: 1600, height: 1201 },
  "caregiver-crutch-assistance-practice": { width: 1600, height: 1201 },
  "caregiver-wheelchair-practice": { width: 1201, height: 1600 },
  "japanese-class": { width: 1600, height: 1200 },
  "outdoor-training-walk": { width: 1600, height: 1200 },
  "briefing-sukma-shirts": { width: 1024, height: 768 },
  "construction-trainees-briefing": { width: 1600, height: 1200 },
  "electrical-installation-practice": { width: 1600, height: 1200 },
  "plastering-practice": { width: 1600, height: 1200 },
};

export const HEAD_OFFICE_PHOTO: PhotoAsset = {
  key: "head-office-building",
  src: "/images/photos/head-office-building.webp",
  src800: "/images/photos/head-office-building-800.webp",
  fallbackSrc: "/images/photos/head-office-building.jpg",
  width: 1120,
  height: 1600,
};

export const GALLERY_PHOTO_KEYS: readonly TrainingPhotoKey[] = [
  "caregiver-bed-pan-practice",
  "caregiver-blood-pressure-practice",
  "caregiver-making-bed-practice",
  "caregiver-crutch-assistance-practice",
  "caregiver-wheelchair-practice",
  "japanese-class",
  "construction-trainees-briefing",
  "electrical-installation-practice",
  "plastering-practice",
  "briefing-sukma-shirts",
  "outdoor-training-walk",
] as const;

export const HOME_SECTOR_DOMESTIC_KEYS: readonly TrainingPhotoKey[] = [
  "caregiver-blood-pressure-practice",
  "caregiver-making-bed-practice",
] as const;

export const HOME_SECTOR_CONSTRUCTION_KEYS: readonly TrainingPhotoKey[] = [
  "electrical-installation-practice",
  "plastering-practice",
] as const;

export const EMPLOYERS_PHOTO_KEYS: readonly TrainingPhotoKey[] = [
  "caregiver-blood-pressure-practice",
  "electrical-installation-practice",
  "plastering-practice",
] as const;

export const JOB_SEEKERS_PHOTO_KEYS: readonly TrainingPhotoKey[] = [
  "japanese-class",
  "caregiver-making-bed-practice",
  "construction-trainees-briefing",
] as const;

const PHOTOS_DIR = path.join(process.cwd(), "public", "images", "photos");

function trainingPhotoFilesExist(key: TrainingPhotoKey): boolean {
  const webp = path.join(PHOTOS_DIR, `${key}.webp`);
  const webp800 = path.join(PHOTOS_DIR, `${key}-800.webp`);
  const jpg = path.join(PHOTOS_DIR, `${key}.jpg`);
  return fs.existsSync(webp) && fs.existsSync(webp800) && fs.existsSync(jpg);
}

/**
 * Returns a training photo descriptor only when showTrainingPhotos is enabled
 * AND the underlying files exist on disk. Otherwise returns null so callers
 * cleanly fall back to the flag-off layout without emitting any photo path.
 */
export function getTrainingPhoto(key: TrainingPhotoKey): PhotoAsset | null {
  if (!siteConfig.showTrainingPhotos) {
    return null;
  }
  if (!trainingPhotoFilesExist(key)) {
    return null;
  }
  const { width, height } = TRAINING_PHOTO_DIMENSIONS[key];
  return {
    key,
    src: `/images/photos/${key}.webp`,
    src800: `/images/photos/${key}-800.webp`,
    fallbackSrc: `/images/photos/${key}.jpg`,
    width,
    height,
  };
}

export function getTrainingPhotos(
  keys: readonly TrainingPhotoKey[],
): PhotoAsset[] {
  if (!siteConfig.showTrainingPhotos) {
    return [];
  }
  const items: PhotoAsset[] = [];
  for (const key of keys) {
    const asset = getTrainingPhoto(key);
    if (asset) {
      items.push(asset);
    }
  }
  return items;
}
