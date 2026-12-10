import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { VENUE_CONTACT, VENUE_FEATURES } from '../data/venueData';
import { VenueImage } from './VenueImage';

interface FeaturesSectionProps {
  onSelectSpace?: (spacePreference: string) => void;
}

const SPACE_OPTION_BY_NUMBER: Record<string, string> = {
  '01.': 'Banquet Hall (150 Guests Seating)',
  '02.': 'Garden Area (600+ Guests)',
};

export function FeaturesSection({ onSelectSpace }: FeaturesSectionProps) {
  const flagshipSpaces = VENUE_FEATURES.slice(0, 2);
  const additionalSpecs = VENUE_FEATURES.slice(2);

  return (
    <section
      id="features"
      className="py-20 lg:py-28 bg-white"
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span
                className="inline-block w-8 h-px bg-[#C59B3B]"
                aria-hidden="true"
              />
              <p className="text-sm font-medium text-[#8F6A1E]">
                Venue Highlights
              </p>
            </div>
            <h2
              id="features-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] font-semibold text-[#1B1814] mb-4"
            >
              Spaces, Capacity &amp; Guest Comfort
            </h2>
            <p className="text-base leading-relaxed text-[#5C5347]">
              Indoor banquet seating, open-air garden capacity, dedicated 100-car
              parking with guards, and well-maintained premises at{' '}
              {VENUE_CONTACT.brandName}, {VENUE_CONTACT.address}.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#8F6A1E] hover:text-[#765514] border-b border-[#C59B3B]/60 hover:border-[#765514] pb-1 transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
          >
            <span>Check Date Availability</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Flagship Visual Spaces: 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {flagshipSpaces.map((space, index) => {
            const mappedSpace = SPACE_OPTION_BY_NUMBER[space.number];
            return (
              <motion.article
                key={space.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#E7DFCE] bg-[#FAF8F4]"
              >
                {space.image && (
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E7DFCE] bg-[#F3EAD3]/40">
                    <VenueImage
                      src={space.image}
                      alt={space.imageAlt ?? space.title}
                      fallbackTitle={space.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="flex flex-col flex-1 p-6 sm:p-8">
                  <p className="text-xs sm:text-sm font-medium text-[#8F6A1E] mb-2">
                    {space.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#1B1814] mb-3">
                    <span className="text-[#9A7324] mr-2 tabular-nums">
                      {space.number}
                    </span>
                    {space.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#5C5347] mb-6 flex-1">
                    {space.description}
                  </p>
                  <div className="pt-4 border-t border-[#E7DFCE] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs sm:text-sm text-[#5C5347] tabular-nums">
                      {space.specs}
                    </span>
                    {onSelectSpace && mappedSpace ? (
                      <button
                        type="button"
                        onClick={() => onSelectSpace(mappedSpace)}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#8F6A1E] hover:text-[#765514] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>Inquire for this space</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    ) : (
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#8F6A1E] hover:text-[#765514] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Inquire for this space</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Asymmetric Editorial Spotlight: Architectural Visual + 4 Core Guarantees */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Visual Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative overflow-hidden rounded-xl border border-[#E7DFCE] bg-[#FAF8F4] min-h-[300px] lg:min-h-full"
          >
            <VenueImage
              src="/assets/aistudio/IMG-20260519-WA0022_0dc51e43.jpg"
              alt="Parinay Banquet & Garden grand illuminated entrance and architectural elevation at night"
              fallbackTitle="Parinay Grand Entrance"
              className="w-full h-full object-cover lg:h-full"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="text-xs font-medium text-[#F3D998] mb-1">
                Welcoming Arrival &amp; Organized Hosting
              </p>
              <p className="font-serif text-2xl font-semibold leading-snug">
                Grand Entrance, 100 Cars Parking &amp; On-Duty Guards
              </p>
            </div>
          </motion.div>

          {/* Right Clean 2x2 Architectural Spec Matrix (Hairline Dividers, Zero Nested Cards) */}
          <div className="lg:col-span-7 rounded-xl border border-[#E7DFCE] bg-white overflow-hidden grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0">
            {additionalSpecs.map((feature, index) => {
              const borderClasses = [
                index >= 2 ? 'sm:border-t sm:border-[#E7DFCE]' : '',
                index % 2 === 1 ? 'sm:border-l sm:border-[#E7DFCE]' : '',
              ].join(' ');

              return (
                <motion.article
                  key={feature.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`flex flex-col justify-between p-6 sm:p-7 hover:bg-[#FAF8F4]/80 transition-colors duration-200 ${borderClasses}`}
                >
                  <div>
                    <p className="text-xs font-medium text-[#8F6A1E] mb-1.5">
                      {feature.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#1B1814] mb-2.5">
                      <span className="text-[#9A7324] mr-2 tabular-nums">
                        {feature.number}
                      </span>
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#5C5347] mb-5">
                      {feature.description}
                    </p>
                  </div>
                  <div className="pt-3.5 border-t border-[#F0E9DA] text-xs font-medium text-[#5C5347] tabular-nums">
                    {feature.specs}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
