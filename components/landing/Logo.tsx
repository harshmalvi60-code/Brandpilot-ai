// Custom brandmark — a stylized compass/north-star representing "pilot/navigator"
// in the multi-color gradient. Simple, recognizable, scales to favicon.

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="BrandPilot AI logo"
    >
      <defs>
        <linearGradient id="bp-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="40%" stopColor="#8B5CF6" />
          <stop offset="75%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="32" height="32" rx="8" fill="url(#bp-grad)" />
      {/* North-star / compass shape */}
      <path
        d="M16 7 L18 14 L25 16 L18 18 L16 25 L14 18 L7 16 L14 14 Z"
        fill="white"
        opacity="0.95"
      />
      <circle cx="16" cy="16" r="1.6" fill="url(#bp-grad)" />
    </svg>
  );
}
