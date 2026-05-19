/** Shared layout classes for premium CTA buttons (pairs with `.premium-button` in globals.css). */
export const premiumButtonLayout =
  "premium-button focus-ring inline-flex items-center justify-center gap-2 text-sm font-bold no-underline";

export const premiumButtonSizes = {
  md: "min-h-12 px-6 py-3 sm:min-h-[3.25rem] sm:px-7",
  sm: "min-h-11 px-5 py-2.5 text-sm",
  lg: "min-h-14 px-7 py-3.5 text-sm sm:px-8"
} as const;
