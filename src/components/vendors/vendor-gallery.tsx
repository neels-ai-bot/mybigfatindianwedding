"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import type { PortfolioImage } from "@/types/database";

interface VendorGalleryProps {
  images: Pick<PortfolioImage, "image_url" | "caption">[];
  className?: string;
}

export function VendorGallery({ images, className }: VendorGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const isOpen = selectedIndex !== null;
  const currentImage = selectedIndex !== null ? images[selectedIndex] : null;

  function openImage(index: number) {
    setSelectedIndex(index);
  }

  function closeDialog() {
    setSelectedIndex(null);
  }

  function goToPrevious() {
    if (selectedIndex === null) return;
    setSelectedIndex(selectedIndex <= 0 ? images.length - 1 : selectedIndex - 1);
  }

  function goToNext() {
    if (selectedIndex === null) return;
    setSelectedIndex(selectedIndex >= images.length - 1 ? 0 : selectedIndex + 1);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToPrevious();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goToNext();
    }
  }

  if (images.length === 0) return null;

  return (
    <>
      {/* Thumbnail grid */}
      <div
        className={cn(
          "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",
          className
        )}
      >
        {images.map((image, index) => (
          <button
            key={index}
            type="button"
            onClick={() => openImage(index)}
            className="group relative aspect-square overflow-hidden rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 outline-none"
            aria-label={image.caption || `Portfolio image ${index + 1}`}
          >
            <Image
              src={image.image_url}
              alt={image.caption || `Portfolio image ${index + 1}`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
            <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
          </button>
        ))}
      </div>

      {/* Lightbox dialog */}
      <Dialog open={isOpen} onOpenChange={(open) => !open && closeDialog()}>
        <DialogContent
          className="max-w-4xl w-full p-0 bg-black/95 border-none overflow-hidden"
          showCloseButton
          onKeyDown={handleKeyDown}
        >
          <DialogTitle className="sr-only">
            {currentImage?.caption || "Portfolio image"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Image {selectedIndex !== null ? selectedIndex + 1 : 0} of {images.length}
          </DialogDescription>

          <div className="relative flex items-center justify-center min-h-[50vh] max-h-[80vh]">
            {currentImage && (
              <Image
                src={currentImage.image_url}
                alt={currentImage.caption || "Portfolio image"}
                width={1200}
                height={800}
                className="max-h-[80vh] w-auto object-contain"
                priority
              />
            )}

            {/* Navigation arrows */}
            {images.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white"
                  onClick={goToPrevious}
                  aria-label="Previous image"
                >
                  <ChevronLeft className="size-6" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white"
                  onClick={goToNext}
                  aria-label="Next image"
                >
                  <ChevronRight className="size-6" />
                </Button>
              </>
            )}
          </div>

          {/* Caption and counter */}
          <div className="px-6 py-4 text-center">
            {currentImage?.caption && (
              <p className="text-sm text-white/80 mb-1">{currentImage.caption}</p>
            )}
            <p className="text-xs text-white/50">
              {selectedIndex !== null ? selectedIndex + 1 : 0} / {images.length}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
