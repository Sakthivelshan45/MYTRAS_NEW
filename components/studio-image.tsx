import { useEffect, useState } from "react";

interface StudioImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: "eager" | "lazy";
}

export function StudioImage({
  src,
  fallbackSrc = "/gallery/craft-04.jpg",
  alt,
  className = "",
  objectPosition = "object-center",
  loading = "lazy",
}: StudioImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failedAll, setFailedAll] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailedAll(false);
  }, [src]);

  if (failedAll) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-[#E9DFD1] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div>
          <span className="font-editorial block text-2xl text-[#292522]">MYTRAS</span>
          <span className="mt-1 block text-xs text-[#716A63]">Design Studio</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        } else {
          setFailedAll(true);
        }
      }}
      className={`h-full w-full object-cover ${objectPosition} ${className}`}
    />
  );
}
