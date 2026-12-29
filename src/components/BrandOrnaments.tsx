import React from 'react';

interface OrbitalEmblemProps {
  className?: string;
  strokeColor?: string;
  strokeWidth?: number;
}

/**
 * Geometric triple-oval orbital emblem with left and right 4-point star accents.
 */
export const OrbitalEmblem: React.FC<OrbitalEmblemProps> = ({
  className = 'w-12 h-14',
  strokeColor = 'currentColor',
  strokeWidth = 1.15,
}) => (
  <svg
    viewBox="0 0 84 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <ellipse
      cx="34"
      cy="48"
      rx="20"
      ry="36"
      stroke={strokeColor}
      strokeWidth={strokeWidth}
      strokeDasharray="3.5 3.5"
    />
    <ellipse
      cx="42"
      cy="48"
      rx="20"
      ry="36"
      stroke={strokeColor}
      strokeWidth={strokeWidth}
    />
    <ellipse
      cx="50"
      cy="48"
      rx="20"
      ry="36"
      stroke={strokeColor}
      strokeWidth={strokeWidth}
      strokeDasharray="3.5 3.5"
    />
    <path
      d="M11 42 L12.4 46.6 L17 48 L12.4 49.4 L11 54 L9.6 49.4 L5 48 L9.6 46.6 Z"
      fill={strokeColor}
    />
    <path
      d="M73 42 L74.4 46.6 L79 48 L74.4 49.4 L73 54 L71.6 49.4 L67 48 L71.6 46.6 Z"
      fill={strokeColor}
    />
  </svg>
);

export const CurlyLoopArrow: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg
    viewBox="0 0 72 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 14 C18 6, 33 10, 31 23 C29 33, 17 32, 18 23 C19 15, 36 14, 44 26 C50 35, 50 47, 50 58"
      stroke="#0E0E0E"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M42 50 L50 59 L57 50"
      stroke="#0E0E0E"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface PinoyWordmarkProps {
  className?: string;
  scriptClassName?: string;
}

export const PinoyWordmark: React.FC<PinoyWordmarkProps> = ({
  className = '',
  scriptClassName = '',
}) => (
  <span className={`font-editorial inline-flex items-baseline leading-none select-none ${className}`}>
    <span>PINOY</span>
    <span className="inline-block w-[0.16em]" />
    <span className={`font-script-accent relative -mx-[0.06em] ${scriptClassName}`}>L</span>
    <span>OMIHAN</span>
  </span>
);

/**
 * Subtle organic cream line relief overlay for the Hero canvas.
 */
export const HeroOrganicTexture: React.FC = () => (
  <svg
    className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.22]"
    viewBox="0 0 1440 900"
    fill="none"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <g stroke="#CFC5B4" strokeWidth="1.2">
      <path d="M-80 180 C160 80, 320 260, 520 140 C720 20, 920 220, 1180 110 C1320 50, 1420 140, 1520 90" />
      <path d="M-40 360 C180 240, 360 440, 600 310 C840 180, 1020 390, 1280 260 C1390 210, 1460 280, 1540 240" />
      <path d="M-60 580 C140 460, 380 650, 640 520 C900 390, 1120 600, 1360 470 C1440 430, 1490 480, 1540 450" />
      <path d="M-50 780 C190 670, 410 830, 680 710 C950 590, 1180 790, 1480 670" />
      <ellipse cx="210" cy="240" rx="180" ry="70" transform="rotate(-18 210 240)" />
      <ellipse cx="1220" cy="290" rx="210" ry="82" transform="rotate(15 1220 290)" />
      <ellipse cx="260" cy="690" rx="220" ry="88" transform="rotate(12 260 690)" />
      <ellipse cx="1180" cy="680" rx="195" ry="76" transform="rotate(-14 1180 680)" />
    </g>
  </svg>
);
