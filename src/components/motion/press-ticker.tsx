import { RegistrationMark } from "@/components/brand/marks";

export function PressTicker({ items }: { items: string[] }) {
  return (
    <div
      aria-hidden="true"
      className="marquee-group relative overflow-hidden border-y border-border/80 bg-brand-teal py-3 text-white"
    >
      <div className="marquee-track flex w-max items-center gap-6">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-6">
            {items.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex shrink-0 items-center gap-6 font-heading text-sm font-semibold tracking-wide text-white/95"
              >
                <span>{item}</span>
                <RegistrationMark className="size-3.5 text-brand-coral" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
