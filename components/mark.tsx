"use client";

import { useId } from "react";

export function Mark({ size = 30 }: { size?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8F74FF" />
          <stop offset="1" stopColor="#5B3DF5" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill={`url(#${id})`} />
      <rect x="11" y="11" width="5.5" height="26" rx="2.75" fill="#fff" />
      <rect x="11" y="11" width="25.5" height="5.5" rx="2.75" fill="#fff" />
      <rect x="11" y="21.25" width="14" height="5.5" rx="2.75" fill="#fff" fillOpacity=".72" />
      <rect x="34.5" y="8" width="3.5" height="32" rx="1.75" fill="#FFC53D" />
    </svg>
  );
}

export function Brand({ href = "/", size = 30 }: { href?: string; size?: number }) {
  return (
    <a className="brand" href={href}>
      <Mark size={size} />
      FinishLine
    </a>
  );
}
