"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { ProjectImageAsset } from "@/lib/projects/types";
import { GalleryLightbox } from "./gallery-lightbox";

interface LightboxContextValue {
  openLightbox: (index: number) => void;
  totalImages: number;
}

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function useProjectLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) {
    throw new Error(
      "useProjectLightbox must be used inside ProjectLightboxProvider"
    );
  }
  return ctx;
}

interface ProjectLightboxProviderProps {
  projectTitle: string;
  images: ProjectImageAsset[];
  children: ReactNode;
}

export function ProjectLightboxProvider({
  projectTitle,
  images,
  children,
}: ProjectLightboxProviderProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openLightbox = useCallback(
    (index: number) => {
      if (images.length === 0) return;
      const clamped = Math.max(0, Math.min(index, images.length - 1));
      setActiveIndex(clamped);
    },
    [images.length]
  );

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  return (
    <LightboxContext.Provider
      value={{ openLightbox, totalImages: images.length }}
    >
      {children}
      <GalleryLightbox
        projectTitle={projectTitle}
        images={images}
        activeIndex={activeIndex}
        onChangeIndex={setActiveIndex}
        onClose={closeLightbox}
      />
    </LightboxContext.Provider>
  );
}
