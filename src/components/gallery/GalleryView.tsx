"use client";

import { Media, MasonryGrid, RevealFx } from "@once-ui-system/core";
import { gallery } from "@/resources";

export default function GalleryView() {
  return (
    <MasonryGrid columns={2} s={{ columns: 1 }}>
      {gallery.images.map((image, index) => (
        <RevealFx key={index} translateY="8" delay={Math.min(index * 0.05, 0.4)}>
          <Media
            enlarge
            priority={index < 10}
            sizes="(max-width: 560px) 100vw, 50vw"
            radius="m"
            aspectRatio={image.orientation === "horizontal" ? "16 / 9" : "3 / 4"}
            src={image.src}
            alt={image.alt}
          />
        </RevealFx>
      ))}
    </MasonryGrid>
  );
}
