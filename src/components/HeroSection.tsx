import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  GALLERY_ITEMS,
  HERO_SLIDES,
  VENUE_CONTACT,
  VENUE_HIGHLIGHTS,
} from '../data/venueData';
import { VenueImage } from './VenueImage';
import { AuspiciousCountdown } from './AuspiciousCountdown';

interface HeroSectionProps {
  onSelectDate?: (dateIsoDay: string) => void;
}

export function HeroSection({ onSelectDate }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeSlide];

  const handlePrevSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section id="top" className="bg-white">
      {/* Main Hero Canvas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-5">
              <span
                className="inline-block w-8 h-px bg-[#C59B3B]"
                aria-hidden="true"
              />
              <p className="text-sm text-[#8F6A1E] font-medium">
                {VENUE_CONTACT.address}
              </p>
            </div>

            <h1 className="font-serif text-[clamp(2.5rem,4.5vw,4.1rem)] leading-[1.05] font-semibold tracking-tight text-[#1B1814] mb-5">
              Parinay Banquet{' '}
              <span className="italic font-medium text-[#8F6A1E]">
                &amp; Garden
              </span>
            </h1>

            <p className="text-base sm:text-[17px] leading-relaxed text-[#5C5347] mb-6 max-w-xl">
              An expansive wedding and celebration venue in Agra combining a
              150-guest indoor banquet hall and a 600+ guest open-air garden
              lawn, supported by 100-car parking and dedicated security.
            </p>

            {/* Unboxed Key Venue Assurances */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#5C5347] py-4 mb-7 border-y border-[#E7DFCE]">
              <span className="text-[#1B1814] font-medium">
                Gate &amp; Parking Guards
              </span>
              <span className="text-[#C59B3B]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#1B1814] font-medium">
                Clean Environment
              </span>
              <span className="text-[#C59B3B]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#1B1814] font-medium">
                Smooth Decoration
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white bg-[#8F6A1E] hover:bg-[#765514] rounded-md transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>Inquire on WhatsApp</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#gallery"
                className="inline-flex items-center gap-1.5 py-2.5 text-sm font-medium text-[#1B1814] hover:text-[#8F6A1E] border-b border-[#C59B3B]/60 hover:border-[#8F6A1E] transition-colors duration-200 whitespace-nowrap shrink-0 tabular-nums"
              >
                Explore {GALLERY_ITEMS.length} Venue Photos
              </a>
            </div>
          </div>

          {/* Dominant 16:9 Interactive Venue Showcase */}
          <div className="lg:col-span-7">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              className="group relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E7DFCE] bg-[#FAF8F4]"
            >
              {HERO_SLIDES.map((slide, index) => (
                <div
                  key={slide.src}
                  aria-hidden={index !== activeSlide}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                    index === activeSlide
                      ? 'opacity-100 z-10'
                      : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <VenueImage
                    src={slide.src}
                    alt={slide.alt}
                    priority={index === 0}
                    fallbackTitle={slide.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

              {/* Measured Scrim for Crisp Readability */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                aria-hidden="true"
              />

              {/* Bottom Caption & Slide Controls */}
              <div className="absolute bottom-3.5 left-4 right-4 sm:bottom-4 sm:left-5 sm:right-5 z-30 flex items-end justify-between gap-4">
                <div className="min-w-0 text-white">
                  <p className="font-serif text-lg sm:text-xl font-semibold leading-tight truncate">
                    {currentSlide.title}
                  </p>
                  <p className="text-xs sm:text-sm text-white/85 mt-0.5 tabular-nums truncate">
                    {currentSlide.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-medium text-white/90 tabular-nums mr-1">
                    {String(activeSlide + 1).padStart(2, '0')} /{' '}
                    {String(HERO_SLIDES.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous venue highlight photo"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-black/45 hover:bg-black/70 border border-white/25 text-white transition-colors duration-150 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next venue highlight photo"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-black/45 hover:bg-black/70 border border-white/25 text-white transition-colors duration-150 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <AuspiciousCountdown onSelectDate={onSelectDate} />
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Venue Highlights Strip */}
      <div className="border-y border-[#E7DFCE] bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E7DFCE]">
            {VENUE_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="py-6 sm:py-7 px-3 sm:px-6 first:pl-0 last:pr-0"
              >
                <dt className="text-xs sm:text-sm font-medium text-[#8F6A1E] mb-1">
                  {item.label}
                </dt>
                <dd className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1814] tabular-nums tracking-tight">
                  {item.value}
                </dd>
                <p className="text-xs sm:text-sm text-[#5C5347] mt-1">
                  {item.detail}
                </p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
