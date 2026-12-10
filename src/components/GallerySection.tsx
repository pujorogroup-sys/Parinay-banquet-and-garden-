import { type TouchEvent, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory } from '../data/venueData';
import { VenueImage } from './VenueImage';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Banquet Hall',
  'Garden Area',
  'Veranda & Entrance',
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<GalleryCategory, number> = {
      All: GALLERY_ITEMS.length,
      'Banquet Hall': 0,
      'Garden Area': 0,
      'Veranda & Entrance': 0,
    };
    for (const item of GALLERY_ITEMS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Promote the lead photo to span 2 columns on desktop when count % 3 === 2
  // so 3-column desktop rows stay mathematically full with zero trailing orphans.
  const leadSpansTwoCols = filteredItems.length % 3 === 2;

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || filteredItems.length <= 1) return;
    const endX = event.changedTouches[0]?.clientX;
    if (typeof endX !== 'number') return;

    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) < 45) return;
    if (deltaX < 0) {
      setLightboxIndex((prev) =>
        prev === null ? null : (prev + 1) % filteredItems.length
      );
    } else {
      setLightboxIndex((prev) =>
        prev === null
          ? null
          : (prev - 1 + filteredItems.length) % filteredItems.length
      );
    }
  };

  return (
    <section
      id="gallery"
      className="py-20 lg:py-28 bg-[#FAF8F4] border-y border-[#E7DFCE]"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-3">
              <span
                className="inline-block w-8 h-px bg-[#C59B3B]"
                aria-hidden="true"
              />
              <p className="text-sm font-medium text-[#8F6A1E]">
                Real Venue Photography
              </p>
            </div>
            <h2
              id="gallery-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] font-semibold text-[#1B1814] mb-3"
            >
              Banquet &amp; Garden Gallery
            </h2>
            <p className="text-base leading-relaxed text-[#5C5347]">
              Explore authentic views of Parinay Banquet &amp; Garden — Banquet
              Hall (150 seating), Garden Area (600+ guests), and illuminated
              verandas.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by venue space"
            className="flex items-center gap-1 p-1 bg-white border border-[#E7DFCE] rounded-lg overflow-x-auto no-scrollbar max-w-full"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    isActive
                      ? 'bg-[#8F6A1E] text-white'
                      : 'text-[#5C5347] hover:text-[#1B1814] hover:bg-[#FAF8F4]'
                  }`}
                >
                  {category} ({categoryCounts[category]})
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item, idx) => {
            const isLeadWide = leadSpansTwoCols && idx === 0;
            return (
              <figure
                key={item.id}
                className={`group relative overflow-hidden rounded-xl border border-[#E7DFCE] bg-white ${
                  isLeadWide ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View full photo: ${item.title}`}
                  className="block w-full h-full text-left cursor-pointer focus-visible:outline-offset-[-2px]"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#F3EAD3]/40 ${
                      isLeadWide
                        ? 'aspect-[16/10] lg:h-full lg:aspect-auto lg:min-h-[320px]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <VenueImage
                      src={item.src}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-90 transition-opacity duration-200"
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/90 text-[#1B1814] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200"
                    >
                      <Expand className="w-4 h-4" />
                    </span>

                    <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                      <p className="text-xs text-[#F3D998] font-medium mb-1">
                        {item.meta}
                      </p>
                      <h3
                        className={`font-serif font-semibold leading-snug text-white ${
                          isLeadWide
                            ? 'text-2xl sm:text-3xl'
                            : 'text-xl sm:text-2xl'
                        }`}
                      >
                        {item.title}
                      </h3>
                    </figcaption>
                  </div>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal with Swipe & Thumbnail Strip */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-xl overflow-hidden bg-white border border-[#E7DFCE]"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#E7DFCE] bg-white">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#8F6A1E]">
                  {activeLightboxItem.meta}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1B1814] truncate">
                  {activeLightboxItem.title}
                </h3>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-medium text-[#8F6A1E] tabular-nums whitespace-nowrap">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photo preview"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#E7DFCE] text-[#1B1814] hover:bg-[#FAF8F4] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative bg-[#14110E] flex items-center justify-center h-[56vh] sm:h-[64vh] overflow-hidden select-none"
            >
              <VenueImage
                key={activeLightboxItem.id}
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt}
                priority
                fallbackTitle={activeLightboxItem.title}
                className="max-h-full max-w-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 sm:left-4 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/90 text-[#1B1814] hover:bg-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label="Next photo"
                    className="absolute right-3 sm:right-4 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/90 text-[#1B1814] hover:bg-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Interactive Thumbnail Strip */}
            {filteredItems.length > 1 && (
              <div className="px-4 py-3 bg-[#FAF8F4] border-t border-[#E7DFCE] overflow-x-auto no-scrollbar">
                <div className="flex items-center gap-2 min-w-max">
                  {filteredItems.map((thumb, idx) => {
                    const isCurrent = idx === lightboxIndex;
                    return (
                      <button
                        key={thumb.id}
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={`Jump to photo: ${thumb.title}`}
                        aria-current={isCurrent ? 'true' : undefined}
                        className={`relative w-16 h-11 rounded-md overflow-hidden border transition-all duration-150 cursor-pointer shrink-0 ${
                          isCurrent
                            ? 'border-[#8F6A1E] ring-2 ring-[#8F6A1E]/40 opacity-100'
                            : 'border-[#E7DFCE] opacity-60 hover:opacity-100'
                        }`}
                      >
                        <VenueImage
                          src={thumb.src}
                          alt={thumb.title}
                          fallbackTitle={thumb.title}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
