import type { PhotoAsset } from "@/lib/training-photos";

export function ResponsivePhoto({
  photo,
  alt,
  sizes,
  eager = false,
  className,
}: {
  photo: PhotoAsset;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${photo.src800} 800w, ${photo.src} ${photo.width}w`}
        sizes={sizes}
      />
      <img
        src={photo.fallbackSrc}
        alt={alt}
        width={photo.width}
        height={photo.height}
        loading={eager ? "eager" : "lazy"}
        decoding={eager ? "sync" : "async"}
        className={className}
      />
    </picture>
  );
}
