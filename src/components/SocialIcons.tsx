import React from 'react';

interface IconProps {
  className?: string;
}

export const MediumIcon: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
  </svg>
);

export const DuolingoIcon: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 4c3.9 0 7.2 2.4 8 6.1l1 4.4c.3 1.4-.6 2.8-2 3.1-1 .2-2.2.5-3.4 1.1-2.2 1.1-5 1.1-7.2 0-1.2-.6-2.4-.9-3.4-1.1-1.4-.3-2.3-1.7-2-3.1l1-4.4C4.8 6.4 8.1 4 12 4z" />
    <circle cx="9.2" cy="11.4" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="14.8" cy="11.4" r="1.4" fill="currentColor" stroke="none" />
    <path d="M10.5 14.3l1.5 1.2 1.5-1.2" />
  </svg>
);
