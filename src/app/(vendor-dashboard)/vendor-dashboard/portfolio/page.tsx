"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ImagePlus, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";

interface PortfolioImage {
  id: string;
  url: string;
  caption: string;
}

export default function PortfolioPage() {
  const [images, setImages] = useState<PortfolioImage[]>([]);

  function handleUpload() {
    // TODO: Integrate Cloudinary upload widget
    toast.info(
      "Image upload will be available once Cloudinary is connected. Add your Cloudinary credentials to .env.local"
    );
  }

  function removeImage(id: string) {
    setImages(images.filter((img) => img.id !== id));
    toast.success("Image removed");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Portfolio</h1>
        <p className="text-muted-foreground">
          Showcase your best work to attract couples
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Your Images
            <Button onClick={handleUpload}>
              <Upload className="mr-2 h-4 w-4" /> Upload Images
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {images.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-lg border-2 border-dashed py-12 text-center">
              <ImagePlus className="h-12 w-12 text-muted-foreground" />
              <div>
                <h3 className="font-semibold">No portfolio images yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Upload your best photos to showcase your work. High-quality
                  images help you stand out.
                </p>
              </div>
              <Button variant="outline" onClick={handleUpload}>
                Upload Your First Image
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {images.map((img) => (
                <div key={img.id} className="group relative aspect-square">
                  <img
                    src={img.url}
                    alt={img.caption}
                    className="h-full w-full rounded-lg object-cover"
                  />
                  <button
                    onClick={() => removeImage(img.id)}
                    className="absolute right-2 top-2 rounded-full bg-black/50 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
