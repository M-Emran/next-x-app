// components/Image.tsx
"use client";

import { IKImage } from "imagekitio-next";

type ImageType = {
  path: string;
  alt: string;
  className?: string;
  // Make width and height required for clarity and to prevent errors
  w: number;
  h: number;
  tr?: boolean;
};

const urlEndpoint = process.env.NEXT_PUBLIC_URL_ENDPOINT;

if (!urlEndpoint) {
  throw new Error('Error: Please add urlEndpoint to .env or .env.local');
}

const Image = ({ path, w, h, alt, className, tr }: ImageType) => {
  // Conditionally create the transformation object if tr is true
  const transformation = tr ? [{ width: w, height: h }] : [];

  return (
    <IKImage
      urlEndpoint={urlEndpoint}
      path={path}
      alt={alt}
      className={className}
      lqip={{ active: true, quality: 20 }}
      // --- THE FIX IS HERE ---
      // Always pass width and height for Next.js to reserve space.
      width={w}
      height={h}
      // Pass the transformation prop separately.
      transformation={transformation}
    />
  );
};

export default Image;