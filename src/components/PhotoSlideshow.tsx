import { useEffect, useState } from "react";

type Props = {
  photos: readonly string[];
  intervalMs?: number;
  className?: string;
  imgClassName?: string;
  alt?: string;
};

export function PhotoSlideshow({
  photos,
  intervalMs = 4200,
  className,
  imgClassName,
  alt = "",
}: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (photos.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % photos.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [photos, intervalMs]);

  if (photos.length === 0) return null;

  return (
    <div className={className}>
      {photos.map((src, i) => (
        <img
          key={src}
          className={`${imgClassName ?? ""} ${i === index ? "is-active" : ""}`.trim()}
          src={src}
          alt={alt}
          aria-hidden={i !== index}
        />
      ))}
    </div>
  );
}
