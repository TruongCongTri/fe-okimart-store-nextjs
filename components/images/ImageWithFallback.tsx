"use client";
import { useState } from "react";
import Image, { ImageProps } from "next/image";

const FALLBACK_IMG = "/images/not-found.jpg"; // put this in public/images/

export default function ImageWithFallback(props: ImageProps) {
  const { src, alt, onError, ...rest } = props;
  const [failed, setFailed] = useState(false);

  return (
    <Image
      {...rest}
      alt={alt}
      src={failed ? FALLBACK_IMG : src}
      onError={(e) => {
        setFailed(true);
        onError?.(e);
      }}
    />
  );
}
