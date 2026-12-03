const BASE = import.meta.env.BASE_URL;

/**
 * 2026 Tokyo / Japan event photos for hero + ballot rails.
 * Sources: MarkeZine Day Autumn 2026 (Tokyo) + Tokyo office Halloween/MW25 album.
 * No pre-2026 archive shots, no tight collage crops.
 */
const FILES = [
  "mz-aut26-01.jpg",
  "mz-aut26-02.jpg",
  "mz-aut26-03.jpg",
  "mz-aut26-04.jpg",
  "mz-aut26-05.jpg",
  "mz-aut26-07.jpg",
  "mz-aut26-09.jpg",
  "mz-aut26-11.jpg",
  "mz-aut26-13.jpg",
  "mz-aut26-15.jpg",
  "mz-aut26-17.jpg",
  "mz-aut26-19.jpg",
  "mz-aut26-21.jpg",
  "mz-aut26-23.jpg",
  "mz-aut26-25.jpg",
  "mz-aut26-27.jpg",
  "mz-aut26-29.jpg",
  "tk-hw26-office-group.jpg",
  "tk-hw26-costume-group-a.jpg",
  "tk-hw26-costume-group-b.jpg",
  "tk-hw26-costume-group-c.jpg",
  "tk-hw26-costume-group-d.jpg",
  "tk-hw26-apron-hall.jpg",
  "tk-hw26-monsters-a.jpg",
  "tk-hw26-monsters-b.jpg",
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
