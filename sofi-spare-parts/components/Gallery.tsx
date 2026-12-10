"use client";

import { useState, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

type Category = "All" | "Shop" | "Car Parts" | "Bajaj" | "Engine & Oil";
const FILTERS: Category[] = ["All", "Shop", "Car Parts", "Bajaj", "Engine & Oil"];

const GALLERY_ITEMS: {
  id: number; category: string; emoji: string;
  label: string; bg: string; isPhoto?: boolean; photoSrc?: string;
}[] = [
  { id: 1,  category: "Shop",        emoji: "🏪", label: "Shop Exterior",     bg: "from-gray-700 to-gray-900",    isPhoto: true, photoSrc: "/shop-exterior.jpg" },
  { id: 2,  category: "Shop",        emoji: "🛒", label: "Shop Interior",     bg: "from-gray-600 to-gray-800",    isPhoto: true, photoSrc: "/shop.jpg" },
  { id: 3,  category: "Car Parts",   emoji: "⚙️", label: "Engine Parts",      bg: "from-blue-700 to-blue-900",    isPhoto: true, photoSrc: "/car-3.jpg" },
  { id: 4,  category: "Car Parts",   emoji: "🛞", label: "Tires & Wheels",    bg: "from-gray-700 to-gray-900",    isPhoto: true, photoSrc: "/car-4.jpg" },
  { id: 5,  category: "Car Parts",   emoji: "🔋", label: "Batteries",         bg: "from-yellow-700 to-yellow-900",isPhoto: true, photoSrc: "/car-5.jpg" },
  { id: 6,  category: "Car Parts",   emoji: "🚘", label: "Body Parts",        bg: "from-purple-700 to-purple-900",isPhoto: true, photoSrc: "/car-6.jpg" },
  { id: 7,  category: "Bajaj",       emoji: "🛺", label: "Bajaj Parts",       bg: "from-orange-700 to-orange-900",isPhoto: true, photoSrc: "/bajaj-1.jpg" },
  { id: 8,  category: "Bajaj",       emoji: "🔩", label: "Motor Components",  bg: "from-amber-700 to-amber-900",  isPhoto: true, photoSrc: "/bajaj-2.jpg" },
  { id: 9,  category: "Bajaj",       emoji: "🔧", label: "Pistons & Rings",   bg: "from-red-700 to-red-900",      isPhoto: true, photoSrc: "/bajaj-3.jpg" },
  { id: 15, category: "Bajaj",       emoji: "🔩", label: "Bajaj Engine",      bg: "from-orange-800 to-orange-950",isPhoto: true, photoSrc: "/bajaj-4.jpg" },
  { id: 16, category: "Bajaj",       emoji: "⚙️", label: "Bajaj Parts 2",    bg: "from-red-800 to-red-950",      isPhoto: true, photoSrc: "/bajaj-5.jpg" },
  { id: 17, category: "Bajaj",       emoji: "🔧", label: "Bajaj Parts 3",    bg: "from-amber-800 to-amber-950",  isPhoto: true, photoSrc: "/bajaj-6.jpg" },
  { id: 18, category: "Bajaj",       emoji: "🛺", label: "Bajaj Parts 4",    bg: "from-orange-700 to-orange-900",isPhoto: true, photoSrc: "/bajaj-7.jpg" },
  { id: 19, category: "Bajaj",       emoji: "🔩", label: "Bajaj Parts 5",    bg: "from-red-700 to-red-900",      isPhoto: true, photoSrc: "/bajaj-8.jpg" },
  { id: 20, category: "Bajaj",       emoji: "⚙️", label: "Bajaj Parts 6",    bg: "from-amber-700 to-amber-900",  isPhoto: true, photoSrc: "/bajaj-9.jpg" },
  { id: 21, category: "Bajaj",       emoji: "🔧", label: "Bajaj Parts 7",    bg: "from-orange-800 to-orange-950",isPhoto: true, photoSrc: "/bajaj-10.jpg" },
  { id: 10, category: "Engine & Oil",emoji: "🛢️", label: "Engine Oil",        bg: "from-teal-700 to-teal-900",    isPhoto: true, photoSrc: "/oil-1.jpg" },
  { id: 11, category: "Engine & Oil",emoji: "🔄", label: "Filters",           bg: "from-green-700 to-green-900",  isPhoto: true, photoSrc: "/oil-2.jpg" },
];

function PhotoCard({
  item, position,
}: {
  item: (typeof GALLERY_ITEMS)[0];
  position: number; // -2 -1 0 1 2 (0 = center)
}) {
  // position: 0=center, ±1=adjacent, ±2=far
  const isCenter = position === 0;
  const isAdjacent = Math.abs(position) === 1;
  const isFar = Math.abs(position) === 2;
  const isLeft = position < 0;

  const styles: React.CSSProperties = {
    transform: isCenter
      ? "translateX(0) scale(1) rotateY(0deg)"
      : isAdjacent
      ? `translateX(${isLeft ? "-55%" : "55%"}) scale(0.78) rotateY(${isLeft ? "12deg" : "-12deg"})`
      : `translateX(${isLeft ? "-95%" : "95%"}) scale(0.6) rotateY(${isLeft ? "20deg" : "-20deg"})`,
    zIndex: isCenter ? 30 : isAdjacent ? 20 : 10,
    opacity: isCenter ? 1 : isAdjacent ? 0.7 : 0.4,
    transition: "all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
    position: "absolute",
    left: "50%",
    marginLeft: "-160px",
    width: "320px",
  };

  return (
    <div style={styles}>
      <div
        className={`rounded-3xl overflow-hidden shadow-2xl
                    ${isCenter ? "shadow-black/50 ring-2 ring-brand-500/50" : "shadow-black/30"}`}
        style={{ aspectRatio: "3/4" }}
      >
        {item.isPhoto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.photoSrc ?? "/shop.jpg"}
            alt={item.label}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${item.bg} flex flex-col items-center justify-center`}>
            <span className="text-6xl">{item.emoji}</span>
            <span className="text-white/70 text-sm mt-3 font-medium">{item.label}</span>
          </div>
        )}

        {/* Label overlay — only on center card */}
        {isCenter && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5">
            <p className="text-white font-black text-lg leading-tight">{item.label}</p>
            <p className="text-white/60 text-sm mt-0.5">{item.category}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Gallery() {
  const sectionRef = useReveal() as React.RefObject<HTMLElement>;
  const [activeFilter, setActiveFilter] = useState<Category>("All");
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState<(typeof GALLERY_ITEMS)[0] | null>(null);

  const filtered = activeFilter === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((i) => i.category === activeFilter);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + filtered.length) % filtered.length);
  }, [filtered.length]);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % filtered.length);
  }, [filtered.length]);

  // Auto-advance every 2 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % filtered.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [filtered.length]);

  const handleFilterChange = (f: Category) => {
    setActiveFilter(f);
    setCurrent(0);
  };

  // Get items for visible positions -2 to +2
  const getItemAt = (offset: number) => {
    const idx = (current + offset + filtered.length) % filtered.length;
    return filtered[idx];
  };

  const positions = [-2, -1, 0, 1, 2];

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="section-padding bg-white dark:bg-gray-950 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10 reveal">
          <span className="inline-block bg-brand-100 dark:bg-brand-500/20 border border-brand-200 dark:border-brand-500/30 text-brand-600 dark:text-brand-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Gallery
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-2">
            Our Shop &amp; Products
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-base max-w-xl mx-auto">
            Browse our shop photos and product images.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 reveal">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => handleFilterChange(f)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200
                ${activeFilter === f
                  ? "brand-gradient text-white shadow-md shadow-brand-500/30"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-brand-500 hover:text-brand-600 dark:hover:text-white"
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* 3D Carousel */}
        <div className="reveal relative" style={{ height: "460px" }}>
          {/* Perspective wrapper */}
          <div
            className="relative w-full h-full"
            style={{ perspective: "1200px" }}
          >
            {positions.map((pos) => {
              const item = getItemAt(pos);
              if (!item) return null;
              return (
                <div
                  key={`${item.id}-${pos}`}
                  onClick={() => pos === 0 ? setLightbox(item) : (pos < 0 ? prev() : next())}
                  className={pos === 0 ? "cursor-zoom-in" : "cursor-pointer"}
                >
                  <PhotoCard item={item} position={pos} />
                </div>
              );
            })}
          </div>

          {/* Nav buttons */}
          <button
            onClick={prev}
            aria-label="Previous"
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-40
                       w-11 h-11 bg-gray-200/80 dark:bg-white/10 hover:bg-brand-500 border border-gray-300 dark:border-white/20
                       hover:border-brand-500 rounded-full flex items-center justify-center
                       text-gray-700 dark:text-white hover:text-white transition-all duration-200 hover:scale-110"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next"
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-40
                       w-11 h-11 bg-gray-200/80 dark:bg-white/10 hover:bg-brand-500 border border-gray-300 dark:border-white/20
                       hover:border-brand-500 rounded-full flex items-center justify-center
                       text-gray-700 dark:text-white hover:text-white transition-all duration-200 hover:scale-110"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-8 reveal">
          {filtered.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to photo ${i + 1}`}
              className={`rounded-full transition-all duration-200
                ${i === current
                  ? "w-6 h-2 bg-brand-500"
                  : "w-2 h-2 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-400"
                }`}
            />
          ))}
        </div>

        {/* Counter */}
        <p className="text-center text-gray-400 dark:text-gray-500 text-sm mt-3">
          {current + 1} / {filtered.length}
        </p>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-2xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              {lightbox.isPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={lightbox.photoSrc ?? "/shop.jpg"}
                  alt={lightbox.label}
                  className="w-full h-auto max-h-[85vh] object-contain"
                />
              ) : (
                <div className={`bg-gradient-to-br ${lightbox.bg} aspect-square flex flex-col items-center justify-center`}>
                  <span className="text-9xl">{lightbox.emoji}</span>
                  <p className="text-white text-xl font-bold mt-4">{lightbox.label}</p>
                </div>
              )}
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-5 rounded-b-3xl">
              <p className="text-white font-bold">{lightbox.label}</p>
              <p className="text-white/60 text-sm">{lightbox.category}</p>
            </div>
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-full p-2.5
                         shadow-lg hover:scale-110 transition-transform z-10"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
