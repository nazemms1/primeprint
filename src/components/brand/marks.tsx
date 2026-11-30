import { cn } from "@/lib/utils";

/**
 * The shop's logo mark, traced from its Instagram profile picture.
 * The main shape takes the text color so it works on light and teal surfaces.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="56 13 688 809"
      aria-hidden="true"
      className={cn("h-10 w-auto text-brand-teal", className)}
    >
      <path
        fill="currentColor"
        d="M68 215 400 25 732 215 732 485 405 668 405 590 655 445 655 260 400 110 68 298Z"
      />
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M400 215 632 345 400 480 240 390 140 448 68 405ZM400 300 482 347 400 398 318 347Z"
      />
      <path
        className="fill-brand-coral"
        d="M68 405 142 448 142 635 232 688 232 500 405 590 405 668 308 620 308 810 68 672Z"
      />
    </svg>
  );
}

/** The target printers use to align color plates. */
export function RegistrationMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className={cn("size-5", className)}
    >
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      <path d="M12 1v22M1 12h22" />
    </svg>
  );
}

/** A press control strip in the brand's own inks. */
export function ColorBar({ className }: { className?: string }) {
  const swatches = [
    "bg-brand-teal",
    "bg-brand-teal-mid",
    "bg-brand-teal-mid/60",
    "bg-brand-teal-mid/30",
    "bg-brand-coral",
    "bg-brand-coral/70",
    "bg-brand-coral/45",
    "bg-brand-coral/20",
  ];
  return (
    <div aria-hidden="true" className={cn("flex h-2 w-full", className)}>
      {swatches.map((swatch) => (
        <span key={swatch} className={cn("flex-1", swatch)} />
      ))}
    </div>
  );
}

/** Trim marks at the four corners of the parent, which must be positioned. */
export function CropMarks({ className }: { className?: string }) {
  const corners = [
    "-top-3 -left-3 border-r border-b",
    "-top-3 -right-3 border-l border-b",
    "-bottom-3 -left-3 border-r border-t",
    "-bottom-3 -right-3 border-l border-t",
  ];
  return (
    <div aria-hidden="true" className={cn("pointer-events-none text-ink/40 transition-colors duration-300", className)}>
      {corners.map((corner) => (
        <span key={corner} className={cn("absolute size-3 border-current transition-transform duration-300", corner)} />
      ))}
    </div>
  );
}
