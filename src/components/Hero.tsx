import { useState } from 'react';
import { ArrowDown, Clock, MapPin, MessageCircle, Star } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/restaurantData';
import { buildWhatsAppUrl } from '../utils/orderUtils';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  const directWhatsAppUrl = buildWhatsAppUrl(
    RESTAURANT_CONFIG.whatsappPhone,
    `مرحباً ${RESTAURANT_CONFIG.brandNameAr}، أرغب في الاستفسار أو تقديم طلب.`
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#D97706]/15 bg-[#140F0E]"
    >
      {/* Background photograph with fallback gradient */}
      <div className="absolute inset-0">
        {!imageError ? (
          <img
            src={RESTAURANT_CONFIG.heroImageUrl}
            alt="صينية مندي ومشويات على الفحم من شواية مذاق في القضارف"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-left sm:object-center"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_25%_50%,rgba(234,88,12,0.28),transparent_55%),radial-gradient(circle_at_75%_30%,rgba(217,119,6,0.16),transparent_50%),linear-gradient(180deg,#1A1412_0%,#140F0E_100%)]" />
        )}

        {/* Measured RTL vignette scrim for strong contrast on the text column */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#140F0E]/96 via-[#1A1412]/82 to-[#140F0E]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1A1412] via-transparent to-[#140F0E]/45"
        />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-[430px] max-w-6xl items-center px-4 py-14 sm:min-h-[520px] sm:px-6 sm:py-20 lg:min-h-[580px] lg:px-8">
        <div className="max-w-xl">
          {/* Quiet unboxed location line */}
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#D97706] mb-4">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{RESTAURANT_CONFIG.address}</span>
          </p>

          <h1 className="font-display text-[clamp(2rem,4.6vw,3.4rem)] font-extrabold leading-[1.24] text-white text-balance">
            {RESTAURANT_CONFIG.tagline}
          </h1>

          <p className="mt-4 max-w-lg text-base sm:text-lg leading-relaxed text-[#D6CFC7]">
            {RESTAURANT_CONFIG.heroSubtitle}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href="#menu"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-7 text-[15px] font-bold text-white transition-colors duration-150 hover:bg-[#C2410C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1412] whitespace-nowrap shrink-0"
            >
              <span>تصفح قائمة الطعام</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#D97706]/45 bg-[#261D1A]/85 px-6 text-[15px] font-bold text-white backdrop-blur-sm transition-colors duration-150 hover:border-[#D97706] hover:bg-[#2F2420] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] whitespace-nowrap shrink-0"
            >
              <MessageCircle
                className="h-4 w-4 text-[#D97706]"
                aria-hidden="true"
              />
              <span>اطلب عبر واتساب</span>
            </a>
          </div>

          {/* Mobile-friendly metadata strip */}
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-5 text-xs sm:text-[13px] text-[#D6CFC7]">
            <span className="inline-flex items-center gap-1.5">
              <Clock
                className="h-3.5 w-3.5 text-[#D97706]"
                aria-hidden="true"
              />
              <span className="tabular-nums">{RESTAURANT_CONFIG.hoursFull}</span>
            </span>
            <span aria-hidden="true" className="text-[#D97706]/50">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star
                className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]"
                aria-hidden="true"
              />
              <span className="tabular-nums">
                تقييم {RESTAURANT_CONFIG.googleRating} على خرائط جوجل
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
