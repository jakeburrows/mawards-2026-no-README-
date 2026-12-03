const BASE = import.meta.env.BASE_URL;

/** Japan-relevant team/event photos for hero + ballot rails (~50). */
const FILES = [
  "jp-0642.jpg",
  "jp-boun-68.jpg",
  "jp-crop-001.jpg",
  "jp-crop-002.jpg",
  "jp-crop-003.jpg",
  "jp-crop-004.jpg",
  "jp-crop-005.jpg",
  "jp-crop-006.jpg",
  "jp-crop-007.jpg",
  "jp-crop-008.jpg",
  "jp-crop-009.jpg",
  "jp-crop-010.jpg",
  "jp-crop-012.jpg",
  "jp-crop-013.jpg",
  "jp-crop-014.jpg",
  "jp-crop-015.jpg",
  "jp-crop-016.jpg",
  "jp-crop-017.jpg",
  "jp-crop-018.jpg",
  "jp-crop-019.jpg",
  "jp-crop-020.jpg",
  "jp-crop-021.jpg",
  "jp-crop-022.jpg",
  "jp-crop-023.jpg",
  "jp-crop-024.jpg",
  "jp-crop-025.jpg",
  "jp-crop-026.jpg",
  "jp-crop-027.jpg",
  "jp-crop-028.jpg",
  "jp-crop-029.jpg",
  "jp-crop-030.jpg",
  "jp-crop-031.jpg",
  "jp-crop-032.jpg",
  "jp-crop-033.jpg",
  "jp-crop-034.jpg",
  "jp-crop-035.jpg",
  "jp-crop-036.jpg",
  "jp-crop-037.jpg",
  "jp-crop-038.jpg",
  "jp-crop-039.jpg",
  "jp-crop-040.jpg",
  "jp-crop-041.jpg",
  "jp-di-award.jpg",
  "jp-dsc0067.jpg",
  "jp-dsc0204.jpg",
  "jp-dsc0399.jpg",
  "jp-dsc9818.jpg",
  "jp-dsc9855.jpg",
  "jp-eoy-staff.jpg",
  "mz-2026-crowd.jpg",
  "mz-2026-foyer.jpg",
  "mz-2026-hall.jpg",
  "mz-2026-queue.jpg",
] as const;

export const JAPAN_PHOTOS: string[] = FILES.map((name) => `${BASE}photos/${name}`);

export function photoChunk(offset: number, size: number): string[] {
  const out: string[] = [];
  const n = JAPAN_PHOTOS.length;
  if (n === 0) return out;
  for (let i = 0; i < size; i++) {
    out.push(JAPAN_PHOTOS[(offset + i * 7) % n]!);
  }
  return out;
}
