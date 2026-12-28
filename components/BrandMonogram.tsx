interface BrandMonogramProps {
  size?: number;
  className?: string;
  withSurface?: boolean;
}

export function BrandMonogram({
  size = 28,
  className = "",
  withSurface = true,
}: BrandMonogramProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
        withSurface
          ? "border border-[#E2E8F0] bg-[#F8FAFC] group-hover:border-[#CBD5E1] group-hover:bg-[#F1F5F9]"
          : ""
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={Math.round(size * 0.78)}
        height={Math.round(size * 0.78)}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="block"
      >
        {/* Architectural E */}
        <path
          d="M11.75 7.5H5.5V20.5H11.75M5.5 14H10.5"
          stroke="#0F172A"
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Architectural A */}
        <path
          d="M14.5 20.5L18.5 7.5L22.5 20.5M15.9 16.25H21.1"
          stroke="#0F172A"
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
    </span>
  );
}
