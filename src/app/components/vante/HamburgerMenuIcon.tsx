import React from 'react';

interface HamburgerMenuIconProps {
  isOpen?: boolean;
  size?: number;
  strokeWidth?: number;
  strokeColor?: string;
  className?: string;
}

const TRANSITION = '600ms cubic-bezier(0.4, 0, 0.2, 1)';

export function HamburgerMenuIcon({
  isOpen = false,
  size = 18,
  strokeWidth = 2.5,
  strokeColor = 'currentColor',
  className = '',
}: HamburgerMenuIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      aria-hidden="true"
      className={`shrink-0 motion-reduce:!transition-none ${className}`}
      style={{
        transform: isOpen ? 'rotate(-45deg)' : 'rotate(0deg)',
        transition: `transform ${TRANSITION}`,
      }}
    >
      <path
        d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
        fill="none"
        stroke={strokeColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
        className="motion-reduce:!transition-none"
        style={{
          strokeDasharray: isOpen ? '20 300' : '12 63',
          strokeDashoffset: isOpen ? -32.42 : 0,
          transition: `stroke-dasharray ${TRANSITION}, stroke-dashoffset ${TRANSITION}`,
        }}
      />
      <path
        d="M7 16 27 16"
        fill="none"
        stroke={strokeColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
        className="motion-reduce:!transition-none"
        style={{
          transition: `stroke-dasharray ${TRANSITION}, stroke-dashoffset ${TRANSITION}`,
        }}
      />
    </svg>
  );
}
