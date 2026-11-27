export function IconCaret({
  open,
  className = "size-[18px]",
}: {
  open?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden>
      {open ? (
        <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

export function IconFlag({
  filled,
  className = "size-[18px]",
}: {
  filled?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.75"
      className={className}
      aria-hidden
    >
      <path
        d="M5 21V4.5S6.5 3 9.5 3 15 5 18 5s3.5-1.5 3.5-1.5V14s-1.5 1.5-4.5 1.5S9 13 6 13s-1 .5-1 .5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
