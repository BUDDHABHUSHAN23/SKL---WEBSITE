/**
 * SKL — Shree Krishna Logistics wordmark
 *
 *   <Logo />              — mark only ("SKL" wordmark with highway swoosh)
 *   <Logo full />         — mark + "SHREE KRISHNA LOGISTICS" lockup underneath
 *   <Logo useImage />     — prefer /skl-logo.png (drop the real PNG in public/
 *                            and it renders that; falls back to SVG on error)
 */

import { useState } from 'react';

const BRAND_BLUE = '#1B5BC7';
const NAVY = '#1A1A2E';

export function Logo({
  full = false,
  useImage = false,
  height = 40,
  color = BRAND_BLUE,
  labelColor = NAVY,
}: {
  full?: boolean;
  useImage?: boolean;
  height?: number;
  color?: string;
  labelColor?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (useImage && !imgFailed) {
    return (
      <img
        src="/skl-logo.png"
        alt="Shree Krishna Logistics"
        onError={() => setImgFailed(true)}
        style={{
          height,
          width: 'auto',
          objectFit: 'contain',
          display: 'block',
          borderRadius: '10px',
        }}
      />
    );
  }

  /* SVG wordmark — 200 wide × (full? 60 : 44) tall */
  const vbH = full ? 60 : 44;

  return (
    <svg
      viewBox={`0 0 200 ${vbH}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ height, width: 'auto', display: 'block' }}
      aria-label="Shree Krishna Logistics"
      role="img"
    >
      <defs>
        <clipPath id="skl-letters">
          <text
            x="0"
            y="34"
            fontFamily="'Inter', 'Helvetica Neue', system-ui, sans-serif"
            fontWeight={900}
            fontSize="42"
            letterSpacing="-1"
          >
            SKL
          </text>
        </clipPath>
      </defs>

      {/* Solid letters */}
      <text
        x="0"
        y="34"
        fill={color}
        fontFamily="'Inter', 'Helvetica Neue', system-ui, sans-serif"
        fontWeight={900}
        fontSize="42"
        letterSpacing="-1"
      >
        SKL
      </text>

      {/* Highway sweep — two thin white curves cut through the letters */}
      <g clipPath="url(#skl-letters)" stroke="#FFFFFF" fill="none" strokeLinecap="round">
        <path d="M-6 30 C 30 24, 70 26, 105 22 C 135 20, 165 24, 210 20" strokeWidth="3.2" />
        <path d="M-6 37 C 30 32, 70 34, 105 30 C 135 28, 165 32, 210 28" strokeWidth="4.5" />
      </g>

      {full && (
        <text
          x="0"
          y="55"
          fill={labelColor}
          fontFamily="'Inter', system-ui, sans-serif"
          fontSize="7"
          fontWeight={700}
          letterSpacing="2"
        >
          SHREE KRISHNA LOGISTICS
        </text>
      )}
    </svg>
  );
}
