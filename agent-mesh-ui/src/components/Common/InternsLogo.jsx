import { useId } from 'react';

export default function InternsLogo({ size = 24, className = '' }) {
  const clipId = useId();

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="13" y="12.5" width="22" height="14" rx="3" />
        </clipPath>
      </defs>
      {/* Top antenna */}
      <rect x="21.5" y="4.5" width="5" height="5" rx="1.5" fill="#8FA3C7" />
      {/* Head outline */}
      <rect x="9.5" y="9" width="29" height="21" rx="5.5" fill="#8FA3C7" />
      {/* Inner screen: Copper left/bottom accent + Ivory face */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="13" y="12.5" width="22" height="14" fill="#E8743B" />
        <rect x="17.2" y="10" width="20" height="13.2" rx="2.5" fill="#EDE6DA" />
      </g>
      {/* Eyes */}
      <rect x="20.8" y="14.5" width="3.2" height="6" rx="1.4" fill="#0A0F1E" />
      <rect x="27.2" y="14.5" width="3.2" height="6" rx="1.4" fill="#0A0F1E" />
      {/* Body & legs */}
      <path
        d="M18.5 29.5h11v10.2a1.3 1.3 0 0 1-1.3 1.3h-2.1a1.3 1.3 0 0 1-1.3-1.3V37h-1.6v2.7a1.3 1.3 0 0 1-1.3 1.3h-2.1a1.3 1.3 0 0 1-1.3-1.3V29.5Z"
        fill="#8FA3C7"
      />
      {/* Left limb */}
      <rect x="12.2" y="31.4" width="4.4" height="7.4" rx="1.4" fill="#8FA3C7" />
      {/* Right limb */}
      <rect x="31.4" y="31.4" width="7.1" height="4.5" rx="1.4" fill="#8FA3C7" />
    </svg>
  );
}
