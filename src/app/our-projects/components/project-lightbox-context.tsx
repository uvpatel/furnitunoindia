"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";
import type { ProjectImageAsset } from "@/lib/projects/types";

const GalleryLightbox = dynamic(
  () => import("./gallery-lightbox").then((m) => m.GalleryLightbox),
  { ssr: false }
);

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
  const [hasOpened, setHasOpened] = useState(false);

  const openLightbox = useCallback(
    (index: number) => {
      if (images.length === 0) return;
      const clamped = Math.max(0, Math.min(index, images.length - 1));
      setHasOpened(true);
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
      {hasOpened && (
        <GalleryLightbox
          projectTitle={projectTitle}
          images={images}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          onClose={closeLightbox}
        />
      )}
    </LightboxContext.Provider>
  );
}
