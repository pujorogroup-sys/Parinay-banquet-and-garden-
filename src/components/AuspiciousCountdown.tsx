import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  UPCOMING_WEDDING_DATES,
  VENUE_CONTACT,
  buildWhatsAppUrl,
  type AuspiciousDate,
} from '../data/venueData';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface AuspiciousCountdownProps {
  onSelectDate?: (dateIsoDay: string) => void;
}

function getTimeRemaining(targetIso: string, nowMs: number): TimeRemaining {
  const diff = Math.max(0, new Date(targetIso).getTime() - nowMs);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function AuspiciousCountdown({ onSelectDate }: AuspiciousCountdownProps) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  const upcomingDates = useMemo<AuspiciousDate[]>(() => {
    const future = UPCOMING_WEDDING_DATES.filter(
      (item) => new Date(item.isoDate).getTime() > nowMs
    );
    if (future.length > 0) return future;

    const nextYear = new Date(nowMs).getFullYear() + 1;
    return [
      {
        id: `${nextYear}-11-24`,
        label: `24 November ${nextYear}`,
        isoDate: `${nextYear}-11-24T19:00:00+05:30`,
        occasion: 'Vivah Muhurat',
      },
    ];
  }, [nowMs]);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const safeIndex = selectedIndex % upcomingDates.length;
  const activeDate = upcomingDates[safeIndex];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const remaining = getTimeRemaining(activeDate.isoDate, nowMs);

  const checkDateUrl = buildWhatsAppUrl(
    `Namaste ${VENUE_CONTACT.brandName}, is ${activeDate.label} (${activeDate.occasion}) available for venue booking?`
  );

  const units = [
    { label: 'Days', value: padTwo(remaining.days) },
    { label: 'Hrs', value: padTwo(remaining.hours) },
    { label: 'Mins', value: padTwo(remaining.minutes) },
    { label: 'Secs', value: padTwo(remaining.seconds) },
  ];

  const handlePrev = () => {
    setSelectedIndex(
      (prev) => (prev - 1 + upcomingDates.length) % upcomingDates.length
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % upcomingDates.length);
  };

  const handleBookDateClick = () => {
    if (onSelectDate) {
      onSelectDate(activeDate.id);
    }
  };

  return (
    <div
      aria-label="Countdown to upcoming auspicious wedding date"
      className="mt-4 rounded-xl border border-[#E7DFCE] bg-[#FAF8F4] px-4 py-3.5 sm:px-5 sm:py-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Left: Auspicious Date Label & Switcher */}
        <div className="flex items-center justify-between sm:justify-start gap-3 min-w-0">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#8F6A1E] tabular-nums">
              <span>Upcoming {activeDate.occasion}</span>
              {upcomingDates.length > 1 && (
                <>
                  <span className="mx-1.5 text-[#C59B3B]" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    {safeIndex + 1} / {upcomingDates.length}
                  </span>
                </>
              )}
            </p>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mt-0.5">
              <p className="font-serif text-xl sm:text-[1.35rem] font-semibold text-[#1B1814] tabular-nums truncate">
                {activeDate.label}
              </p>
              {onSelectDate ? (
                <button
                  type="button"
                  onClick={handleBookDateClick}
                  className="text-xs font-medium text-[#8F6A1E] hover:text-[#765514] underline decoration-[#C59B3B]/60 hover:decoration-[#765514] underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  Select Date
                </button>
              ) : (
                <a
                  href={checkDateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#8F6A1E] hover:text-[#765514] underline decoration-[#C59B3B]/60 hover:decoration-[#765514] underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
                >
                  Check Date
                </a>
              )}
            </div>
          </div>

          {upcomingDates.length > 1 && (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous auspicious wedding date"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E7DFCE] bg-white text-[#5C5347] hover:text-[#1B1814] hover:border-[#C59B3B] transition-colors duration-150 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next auspicious wedding date"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E7DFCE] bg-white text-[#5C5347] hover:text-[#1B1814] hover:border-[#C59B3B] transition-colors duration-150 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Right: Compact Tabular Countdown */}
        <div className="grid grid-cols-4 divide-x divide-[#E7DFCE] rounded-lg border border-[#E7DFCE] bg-white py-2 sm:py-2 sm:min-w-[244px] shrink-0">
          {units.map((unit) => (
            <div key={unit.label} className="px-2.5 text-center">
              <span className="block font-serif text-lg sm:text-xl font-semibold leading-none text-[#1B1814] tabular-nums">
                {unit.value}
              </span>
              <span className="block text-[11px] font-medium text-[#8F6A1E] mt-1">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
