"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";

export type CarouselImage = {
  src: string;
  alt: string;
};

type ImageCarouselProps = {
  images: CarouselImage[];
  label: string;
  variant: "facility" | "founder" | "photo-footer";
};

function subscribeToMotionPreference(onChange: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getMotionPreference() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function ImageCarousel({
  images,
  label,
  variant,
}: ImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    () => true,
  );
  const isPlaying = images.length > 1 && !prefersReducedMotion;

  useEffect(() => {
    if (!isPlaying || images.length < 2) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % images.length);
    }, 7000);

    return () => window.clearInterval(intervalId);
  }, [images.length, isPlaying]);

  const activeImage = images[activeIndex];

  if (!activeImage) {
    return null;
  }

  const goTo = (index: number) => {
    setActiveIndex((index + images.length) % images.length);
  };

  return (
    <section
      className={`image-carousel image-carousel-${variant}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div
        className="carousel-stage"
        role="group"
        aria-roledescription="slide"
        aria-label={`${activeIndex + 1} of ${images.length}`}
        aria-live="off"
      >
        <Image
          key={activeImage.src}
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          sizes={
            variant === "facility"
              ? "(max-width: 760px) 100vw, 52vw"
              : variant === "founder"
                ? "(max-width: 760px) 100vw, 46vw"
                : "100vw"
          }
          className="carousel-image"
        />
        <div className="carousel-controls">
          <div
            className="carousel-dots"
            role="group"
            aria-label="Choose an image"
          >
            {images.map((image, index) => (
              <button
                type="button"
                key={image.src}
                className={`carousel-dot${index === activeIndex ? " is-active" : ""}`}
                aria-label={`Show image ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
