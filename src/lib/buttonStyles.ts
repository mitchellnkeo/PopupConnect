/** Shared primary button interaction — teal 700 hover per design system. */
export const primaryInteraction =
  "transition hover:bg-primary-hover active:bg-primary-hover/90";

export const btnPrimary = `rounded px-5 py-2.5 font-normal text-lg text-white ${primaryInteraction} bg-primary min-h-10`;

export const btnPrimaryFull = `w-full ${btnPrimary}`;

export const btnPrimarySm = `rounded bg-primary px-5 py-2.5 font-normal text-sm text-white ${primaryInteraction}`;

export const btnPrimaryPill = `rounded bg-primary px-5 py-2 text-sm font-medium text-white shadow-sm ${primaryInteraction}`;

export const btnSecondaryOutline =
  "rounded border-2 border-primary bg-white px-5 py-2.5 font-semibold text-primary transition hover:border-primary-hover hover:text-primary-hover";

export const btnTertiary =
  "inline-flex min-h-10 items-center gap-2.5 rounded px-3 py-[5.5px] text-lg text-primary transition hover:bg-primary/10 hover:text-primary-hover";
