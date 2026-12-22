import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/restaurantData';
import { buildWhatsAppUrl } from '../utils/orderUtils';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    RESTAURANT_CONFIG.whatsappPhone,
    `مرحباً ${RESTAURANT_CONFIG.brandNameAr}، أرغب في الاستفسار.`
  );

  return (
    <footer className="border-t border-[#D97706]/20 bg-[#140F0E]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:items-start">
          {/* Brand */}
          <div className="space-y-3">
            <BrandLogo showSubtitle />
            <p className="max-w-xs text-sm leading-relaxed text-[#A89E94]">
              مشويات على الفحم ومندي أصيل محضّر يومياً بعناية في حي الأميرية
              الأم بمدينة القضارف.
            </p>
          </div>

          {/* Address & Hours */}
          <div className="space-y-3 text-sm text-[#D6CFC7]">
            <h3 className="font-display text-sm font-bold text-white">
              العنوان وأوقات العمل
            </h3>
            <p className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]"
                aria-hidden="true"
              />
              <span>{RESTAURANT_CONFIG.address}</span>
            </p>
            <p className="flex items-start gap-2.5">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]"
                aria-hidden="true"
              />
              <span className="tabular-nums">{RESTAURANT_CONFIG.hoursFull}</span>
            </p>
          </div>

          {/* Direct Contact & Map Link */}
          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold text-white">
              تواصل معنا
            </h3>
            <div className="flex flex-col gap-2.5">
              <a
                href={`tel:${RESTAURANT_CONFIG.callPhone}`}
                dir="ltr"
                className="inline-flex h-10 w-fit items-center gap-2 text-sm text-[#D6CFC7] transition-colors hover:text-white"
              >
                <span className="font-bold tabular-nums">
                  {RESTAURANT_CONFIG.callPhone}
                </span>
                <Phone className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
              </a>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-4 text-sm font-bold text-white transition-colors hover:bg-[#C2410C] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>واتساب</span>
                </a>

                <a
                  href={RESTAURANT_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#D97706]/40 bg-[#261D1A] px-4 text-sm font-bold text-white transition-colors hover:border-[#D97706] hover:bg-[#2F2420] whitespace-nowrap"
                >
                  <MapPin
                    className="h-4 w-4 text-[#D97706]"
                    aria-hidden="true"
                  />
                  <span>موقعنا على خرائط جوجل</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/8 pt-6 text-xs text-[#A89E94] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_CONFIG.brandNameAr} (
            {RESTAURANT_CONFIG.brandNameEn}). جميع الحقوق محفوظة.
          </p>
          <p>{RESTAURANT_CONFIG.address}</p>
        </div>
      </div>
    </footer>
  );
}
