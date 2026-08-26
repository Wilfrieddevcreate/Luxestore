interface LogoProps {
  size?: number;
  className?: string;
}

export default function Logo({ size = 36, className = "" }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="120" height="120" rx="28" fill="var(--color-accent)" />
      <path
        d="M38 30 L38 78 L82 78"
        stroke="white"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <line
        x1="62" y1="30" x2="82" y2="58"
        stroke="white"
        strokeWidth="8"
        strokeLinecap="round"
        opacity="0.5"
      />
      <rect
        x="76" y="34" width="10" height="10" rx="2"
        transform="rotate(45 81 39)"
        fill="white"
        opacity="0.7"
      />
    </svg>
  );
}
