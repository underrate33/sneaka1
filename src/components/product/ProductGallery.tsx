"use client";

import { useState } from "react";
import Image from "next/image";
import { ZoomIn, ZoomOut } from "lucide-react";

export default function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  }

  return (
    <div className="flex gap-3">
      {images.length > 1 && (
        <div className="hidden sm:flex flex-col gap-3 shrink-0">
          {images.map((img, i) => (
            <button
              key={img + i}
              onClick={() => setActive(i)}
              className={`relative w-16 h-16 bg-white border ${
                i === active ? "border-ink" : "border-black/10 hover:border-black/30"
              }`}
            >
              <Image src={img} alt={`${alt} ${i + 1}`} fill className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="flex-1">
        <div
          className={`relative aspect-square bg-white overflow-hidden ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
          onClick={() => setZoomed((v) => !v)}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setOrigin("50% 50%")}
        >
          <Image
            src={images[active]}
            alt={alt}
            fill
            priority
            style={{ transformOrigin: origin }}
            className={`object-cover transition-transform duration-300 ease-out ${zoomed ? "scale-[2.2]" : "scale-100"}`}
          />
          <div className="absolute top-4 right-4 w-8 h-8 bg-paper/90 flex items-center justify-center pointer-events-none">
            {zoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
          </div>
        </div>

        {images.length > 1 && (
          <div className="flex justify-center gap-1.5 mt-4">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-1.5 h-1.5 rounded-full ${i === active ? "bg-ink" : "bg-black/20"}`}
                aria-label={`${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
