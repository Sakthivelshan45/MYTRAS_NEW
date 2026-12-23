"use client";

import Image from "next/image";
import { useState } from "react";
import type { UnsplashPhoto } from "@/lib/unsplash";

type UnsplashImageProps = {
  photo: UnsplashPhoto;
  sizes: string;
  className?: string;
  decorative?: boolean;
  loading?: "eager" | "lazy";
};

export function UnsplashImage({
  photo,
  sizes,
  className,
  decorative = false,
  loading = "lazy",
}: UnsplashImageProps) {
  const [hasFailed, setHasFailed] = useState(false);

  return (
    <Image
      alt={decorative ? "" : hasFailed ? photo.fallbackAlt : photo.alt}
      aria-hidden={decorative || undefined}
      className={className}
      fill
      loading={loading}
      onError={() => setHasFailed(true)}
      sizes={sizes}
      src={hasFailed ? photo.fallbackSrc : photo.src}
    />
  );
}
