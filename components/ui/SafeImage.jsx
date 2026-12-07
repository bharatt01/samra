"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Image that falls back to a dark gold-tinted placeholder if the file
 * is missing. Lets the site look good before real photos are added.
 */
export default function SafeImage({ src, alt, className = "", ...props }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="absolute inset-0 bg-gradient-to-br from-ink-card via-ink-soft to-gold-dark/30">
      {!failed && (
        <Image
          src={src}
          alt={alt}
          fill
          className={`object-cover ${className}`}
          onError={() => setFailed(true)}
          {...props}
        />
      )}
    </div>
  );
}
