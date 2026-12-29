import { BRAND_WORDMARK } from "../../config/brand";

type BrandWordmarkProps = {
  className?: string;
};

export function BrandWordmark({ className = "" }: BrandWordmarkProps) {
  return (
    <span
      className={`shrink-0 whitespace-nowrap text-[28px] font-medium leading-[normal] tracking-[0.12em] ${className}`.trim()}
      style={{
        fontFamily: '"Mona Sans:Medium", var(--font-sans)',
        fontVariationSettings: '"wdth" 100',
      }}
    >
      {BRAND_WORDMARK}
    </span>
  );
}
