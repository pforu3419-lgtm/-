export default function LineIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      role="img"
      aria-label="LINE"
      focusable="false"
    >
      {/* Speech bubble */}
      <path
        d="M12 3.25c-5.1 0-9.25 3.24-9.25 7.23 0 2.6 1.78 4.9 4.54 6.22l-1.03 3.34c-.1.31.24.58.53.42l3.86-2.1c.44.05.89.07 1.35.07 5.1 0 9.25-3.24 9.25-7.23S17.1 3.25 12 3.25Z"
        fill="#ffffff"
        stroke="#06C755"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Text */}
      <text
        x="12"
        y="13.3"
        textAnchor="middle"
        fontSize="6.6"
        fontFamily="Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
        fontWeight="800"
        fill="#06C755"
      >
        LINE
      </text>
    </svg>
  );
}

