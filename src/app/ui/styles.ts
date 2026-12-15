// Shared class names so buttons, links and fields look the same everywhere.

const buttonBase =
  "inline-flex min-h-12 items-center justify-center rounded-xl px-5 font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50";

export const primaryButton = `${buttonBase} bg-accent text-white hover:bg-accent-strong`;

export const secondaryButton = `${buttonBase} border border-line bg-paper text-foreground hover:border-muted`;

export const textLink =
  "inline-flex min-h-11 items-center text-muted hover:text-accent";

export const inputClass =
  "min-h-12 rounded-xl border border-line bg-paper px-4 text-base focus:border-accent aria-invalid:border-red-700";

export const errorText = "min-h-5 text-sm text-red-700";

export const pageClass = "mx-auto w-full max-w-2xl px-5 py-8 sm:py-12";

// Destructive actions, e.g. deleting a deck.
export const dangerButton = `${buttonBase} bg-red-700 text-white hover:bg-red-800`;

export const dangerTextLink =
  "inline-flex min-h-11 items-center text-muted hover:text-red-700";
