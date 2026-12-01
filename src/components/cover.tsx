"use client";

import Image from "next/image";
import { assetPath } from "@/lib/asset";

export function Cover({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const frame = `${className.includes("absolute") ? "" : "relative "}overflow-hidden bg-muted ${className}`;
  const resolved = assetPath(src || "/templates/html-site.jpg");

  if (src.startsWith("http://") || src.startsWith("https://")) {
    return (
      <div className={frame}>
        {/* Admin URLs are arbitrary, so they cannot be allow-listed for next/image. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
    );
  }

  return (
    <div className={frame}>
      <Image
        src={resolved}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        sizes={sizes}
        className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
  );
}
