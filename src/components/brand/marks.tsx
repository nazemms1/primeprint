import { cn } from "@/lib/utils";

/** Temporary logo: overlapping process inks. Replace with the official logo. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("size-9", className)}>
      <g className="[&>circle]:mix-blend-multiply">
        <circle cx="15" cy="15" r="11" className="fill-brand-cyan" />
        <circle cx="25" cy="15" r="11" className="fill-brand-magenta" />
        <circle cx="20" cy="24" r="11" className="fill-brand-yellow" />
      </g>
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

/** The control strip along the edge of a press sheet. */
export function ColorBar({ className }: { className?: string }) {
  const swatches = [
    "bg-brand-cyan",
    "bg-brand-magenta",
    "bg-brand-yellow",
    "bg-ink",
    "bg-brand-cyan/60",
    "bg-brand-magenta/60",
    "bg-brand-yellow/60",
    "bg-ink/60",
    "bg-brand-cyan/30",
    "bg-brand-magenta/30",
    "bg-brand-yellow/30",
    "bg-ink/30",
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
    <div aria-hidden="true" className={cn("pointer-events-none text-ink/40", className)}>
      {corners.map((corner) => (
        <span key={corner} className={cn("absolute size-3 border-current", corner)} />
      ))}
    </div>
  );
}
