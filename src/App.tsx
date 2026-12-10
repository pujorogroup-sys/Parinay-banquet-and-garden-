/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { GallerySection } from './components/GallerySection';
import { FaqSection } from './components/FaqSection';
import { ContactInquirySection } from './components/ContactInquirySection';
import { Footer } from './components/Footer';
import { VENUE_CONTACT, buildWhatsAppUrl } from './data/venueData';

export default function App() {
  const [preselectedDate, setPreselectedDate] = useState<string | undefined>(
    undefined
  );
  const [preselectedSpace, setPreselectedSpace] = useState<string | undefined>(
    undefined
  );
  const [selectionNonce, setSelectionNonce] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 560);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectDate = (dateIsoDay: string) => {
    setPreselectedDate(dateIsoDay);
    setSelectionNonce((prev) => prev + 1);
    scrollToContact();
  };

  const handleSelectSpace = (spacePreference: string) => {
    setPreselectedSpace(spacePreference);
    setSelectionNonce((prev) => prev + 1);
    scrollToContact();
  };

  const floatingWhatsAppUrl = buildWhatsAppUrl(
    `Namaste ${VENUE_CONTACT.brandName}, I would like to inquire about venue booking.`
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1B1814]">
      <Navbar />

      <main className="flex-1">
        <HeroSection onSelectDate={handleSelectDate} />
        <FeaturesSection onSelectSpace={handleSelectSpace} />
        <GallerySection />
        <FaqSection />
        <ContactInquirySection
          preselectedDate={preselectedDate}
          preselectedSpace={preselectedSpace}
          selectionNonce={selectionNonce}
        />
      </main>

      <Footer />

      {/* Direct Floating Actions */}
      <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2.5">
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-[#E7DFCE] text-[#1B1814] hover:border-[#C59B3B] hover:text-[#8F6A1E] shadow-md transition-colors duration-200 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        )}

        <a
          href={floatingWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Inquire directly on WhatsApp"
          className="inline-flex items-center justify-center gap-2 h-12 px-4 sm:px-5 rounded-full bg-[#8F6A1E] hover:bg-[#765514] text-white shadow-lg transition-transform duration-200 hover:scale-[1.03]"
        >
          <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">
            WhatsApp
          </span>
        </a>
      </div>
    </div>
  );
}
