import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps) => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

export function LeafIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6" />
    </svg>
  );
}

export function SparkIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3v3m0 12v3m9-9h-3M6 12H3m13.5-6.5-2 2m-5 5-2 2m0-9 2 2m5 5 2 2" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 3.8 5.8 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.8-3.8-9S9.5 5.5 12 3Z" />
    </svg>
  );
}

export function GradeIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m12 2 2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 20.4 7.4 13l-5-4.3L9 8Z" />
    </svg>
  );
}

export function WheatIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 22V8" />
      <path d="M12 8c0-2 1-4 3-4 0 2-1 4-3 4Zm0 0c0-2-1-4-3-4 0 2 1 4 3 4Z" />
      <path d="M12 13c0-2 1-3.5 3-3.5 0 2-1 3.5-3 3.5Zm0 0c0-2-1-3.5-3-3.5 0 2 1 3.5 3 3.5Z" />
      <path d="M12 18c0-2 1-3.5 3-3.5 0 2-1 3.5-3 3.5Zm0 0c0-2-1-3.5-3-3.5 0 2 1 3.5 3 3.5Z" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function ArrowIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function QuoteIcon(props: IconProps) {
  return (
    <svg {...base({ strokeWidth: 0, fill: "currentColor", ...props })}>
      <path d="M9.5 8C7 8 5 10 5 12.7 5 15 6.7 16.7 9 16.7c.4 0 .8 0 1.1-.1-.5 1.4-1.8 2.6-3.6 3.1l.6 1.3c3.3-.9 5.6-3.7 5.6-7.6C12.7 10 11.3 8 9.5 8Zm9 0c-2.5 0-4.5 2-4.5 4.7 0 2.3 1.7 4 4 4 .4 0 .8 0 1.1-.1-.5 1.4-1.8 2.6-3.6 3.1l.6 1.3c3.3-.9 5.6-3.7 5.6-7.6C21.7 10 20.3 8 18.5 8Z" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export const iconMap = {
  leaf: LeafIcon,
  spark: SparkIcon,
  globe: GlobeIcon,
  grade: GradeIcon,
} as const;
