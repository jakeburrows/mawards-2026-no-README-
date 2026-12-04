const BASE = import.meta.env.BASE_URL;

export type JapanPhoto = {
  src: string;
  /** Prefer landscape framing when true */
  landscape: boolean;
};

/**
 * Tokyo office photos for hero + ballot rails.
 * Priority team/office shots — no conference-hall MarkeZine frames.
 */
const FILES: { name: string; landscape: boolean }[] = [
  // Priority uploads (user order)
  { name: "tk-prio-01.jpg", landscape: true },
  { name: "tk-prio-02.jpg", landscape: true },
  { name: "tk-prio-03.jpg", landscape: false },
  { name: "tk-prio-04.jpg", landscape: false },
  { name: "tk-prio-05.jpg", landscape: true },
  { name: "tk-prio-06.jpg", landscape: false },
  { name: "tk-prio-07.jpg", landscape: false },
  { name: "tk-prio-08.jpg", landscape: true },
  { name: "tk-prio-09.jpg", landscape: true },
  { name: "tk-prio-10.jpg", landscape: true },
  { name: "tk-prio-11.jpg", landscape: true },
  // Office / team moments
  { name: "tk-office-dessert-group.jpg", landscape: true },
  { name: "tk-office-snow-garden.jpg", landscape: true },
  { name: "tk-office-lobby-party.jpg", landscape: true },
  { name: "tk-office-hw-group-a.jpg", landscape: false },
  { name: "tk-office-hw-group-b.jpg", landscape: false },
  { name: "tk-office-hw-group-c.jpg", landscape: false },
  { name: "tk-office-hw-group-d.jpg", landscape: true },
  { name: "tk-office-hw-group-e.jpg", landscape: true },
  { name: "tk-office-hw-group-f.jpg", landscape: true },
  { name: "tk-office-hw-group-g.jpg", landscape: true },
  { name: "tk-office-hw-group-h.jpg", landscape: false },
  { name: "tk-office-hw-group-i.jpg", landscape: true },
  // Halloween / office culture
  { name: "tk-hw26-office-group.jpg", landscape: true },
  { name: "tk-hw26-costume-group-a.jpg", landscape: true },
  { name: "tk-hw26-costume-group-b.jpg", landscape: true },
  { name: "tk-hw26-costume-group-c.jpg", landscape: false },
  { name: "tk-hw26-costume-group-d.jpg", landscape: false },
  { name: "tk-hw26-apron-hall.jpg", landscape: true },
  { name: "tk-hw26-monsters-a.jpg", landscape: false },
  { name: "tk-hw26-monsters-b.jpg", landscape: false },
];

export const JAPAN_PHOTO_META: JapanPhoto[] = FILES.map(({ name, landscape }) => ({
  src: `${BASE}photos/${name}`,
  landscape,
}));

export const JAPAN_PHOTOS: string[] = JAPAN_PHOTO_META.map((p) => p.src);

export function photoChunk(offset: number, size: number): string[] {
  const out: string[] = [];
  const n = JAPAN_PHOTOS.length;
  if (n === 0) return out;
  for (let i = 0; i < size; i++) {
    out.push(JAPAN_PHOTOS[(offset + i * 7) % n]!);
  }
  return out;
}

/** Static rail photos: interleaved halves so left/right stay distinct down the form. */
export function railPhotos(side: "left" | "right"): JapanPhoto[] {
  return JAPAN_PHOTO_META.filter((_, i) =>
    side === "left" ? i % 2 === 0 : i % 2 === 1,
  );
}
