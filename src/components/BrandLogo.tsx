interface BrandLogoProps {
  compact?: boolean;
  showSubtitle?: boolean;
}

export function BrandLogo({
  compact = false,
  showSubtitle = true,
}: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Elegant inline SVG emblem: copper flame above charcoal grill grate */}
      <svg
        width={compact ? 32 : 38}
        height={compact ? 32 : 38}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id="mazaqFlameGrad"
            x1="20"
            y1="5"
            x2="20"
            y2="29"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="55%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
        <rect
          x="1.5"
          y="1.5"
          width="37"
          height="37"
          rx="10"
          fill="#261D1A"
          stroke="#D97706"
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />
        {/* Sculpted flame */}
        <path
          d="M20.3 6.5C20.3 6.5 25.4 11.1 25.4 16.1C25.4 19.6 23.2 22.3 20 22.3C16.8 22.3 14.6 19.6 14.6 16.1C14.6 14.1 15.5 12.2 16.7 10.8C16.6 12.6 17.5 13.7 18.6 13.9C17.8 11.3 18.6 8.3 20.3 6.5Z"
          fill="url(#mazaqFlameGrad)"
        />
        {/* Inner bright ember */}
        <path
          d="M20.1 14.2C20.1 14.2 22.2 16.2 22.2 18.4C22.2 19.9 21.2 21.1 20 21.1C18.8 21.1 17.8 19.9 17.8 18.4C17.8 17 18.7 15.5 20.1 14.2Z"
          fill="#FEF3C7"
          fillOpacity="0.88"
        />
        {/* Minimal grill bowl & grate lines */}
        <path
          d="M9.5 26H30.5"
          stroke="#D97706"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M12.5 29.5H27.5"
          stroke="#EA580C"
          strokeOpacity="0.85"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M16 33H24"
          stroke="#D97706"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold text-white tracking-tight whitespace-nowrap ${
            compact ? 'text-[17px]' : 'text-[19px]'
          }`}
        >
          شواية مذاق
        </span>
        {showSubtitle && (
          <span className="text-[11px] font-medium text-[#D97706] tracking-[0.06em] mt-1 whitespace-nowrap">
            Mazaq Grill
          </span>
        )}
      </span>
    </span>
  );
}
