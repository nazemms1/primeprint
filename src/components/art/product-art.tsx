import type { ReactNode } from "react";
import type { ProductId } from "@/i18n/get-dictionary";

/** Placeholder mockups drawn in code. Swap for real product photos later. */
const art: Record<ProductId, ReactNode> = {
  businessCards: (
    <>
      <g transform="rotate(-12 100 75)">
        <rect x="46" y="40" width="108" height="64" rx="6" className="fill-ink" />
      </g>
      <g transform="rotate(5 100 80)">
        <rect x="48" y="46" width="108" height="64" rx="6" className="fill-card" />
        <circle cx="68" cy="66" r="8" className="fill-brand-cyan" />
        <circle cx="77" cy="66" r="8" className="fill-brand-magenta mix-blend-multiply" />
        <rect x="60" y="84" width="54" height="6" rx="3" className="fill-ink" />
        <rect x="60" y="95" width="36" height="4" rx="2" className="fill-ink/35" />
      </g>
    </>
  ),
  flyers: (
    <>
      <path d="M38 36l42 10v80l-42-10z" className="fill-brand-cyan" />
      <path d="M80 46l42-10v80l-42 10z" className="fill-card" />
      <path d="M122 36l42 10v80l-42-10z" className="fill-brand-yellow" />
      <path d="M88 58l26-6v28l-26 6z" className="fill-brand-magenta" />
      <path d="M88 94l26-6M88 104l26-6M88 114l18-4" className="stroke-ink/40" strokeWidth="3" />
      <circle cx="59" cy="76" r="12" className="fill-card" />
    </>
  ),
  packaging: (
    <>
      <path d="M52 56l48-22 52 21-48 25z" className="fill-brand-yellow" />
      <path d="M52 56l52 24v54l-52-25z" className="fill-ink" />
      <path d="M104 80l48-25v53l-48 26z" className="fill-brand-magenta" />
      <path d="M74 46l52 22v14l-9 5V72L65 50z" className="fill-card/80" />
      <circle cx="78" cy="95" r="9" className="fill-brand-cyan" />
    </>
  ),
  stickers: (
    <>
      <circle cx="74" cy="64" r="36" className="fill-card" />
      <circle cx="74" cy="64" r="29" className="fill-brand-magenta" />
      <path d="M74 47l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" className="fill-brand-yellow" />
      <g transform="rotate(8 132 98)">
        <rect x="94" y="78" width="76" height="40" rx="20" className="fill-brand-cyan" />
        <rect x="108" y="93" width="46" height="9" rx="4.5" className="fill-card" />
      </g>
      <path d="M44 100h30l-15 28z" className="fill-ink" />
    </>
  ),
  banners: (
    <>
      <rect x="70" y="18" width="60" height="108" rx="2" className="fill-card" />
      <rect x="70" y="18" width="60" height="44" className="fill-brand-cyan" />
      <circle cx="100" cy="62" r="19" className="fill-brand-yellow" />
      <rect x="80" y="90" width="40" height="7" rx="3.5" className="fill-ink" />
      <rect x="85" y="103" width="30" height="5" rx="2.5" className="fill-ink/35" />
      <rect x="62" y="126" width="76" height="8" rx="4" className="fill-ink" />
      <path d="M72 134l-6 8M128 134l6 8" className="stroke-ink" strokeWidth="3" />
    </>
  ),
  catalogs: (
    <>
      <rect x="66" y="32" width="82" height="104" rx="4" className="fill-card" />
      <path d="M144 40v92M140 40v92" className="stroke-ink/15" strokeWidth="1.5" />
      <rect x="56" y="24" width="82" height="104" rx="4" className="fill-ink" />
      <rect x="56" y="24" width="10" height="104" className="fill-brand-magenta" />
      <circle cx="102" cy="64" r="20" className="fill-brand-yellow" />
      <rect x="80" y="96" width="44" height="6" rx="3" className="fill-card" />
      <rect x="86" y="108" width="32" height="4" rx="2" className="fill-card/50" />
    </>
  ),
  invitations: (
    <>
      <rect x="62" y="22" width="76" height="90" rx="4" className="fill-card" />
      <circle cx="100" cy="46" r="11" fill="none" strokeWidth="2" className="stroke-brand-magenta" />
      <rect x="78" y="66" width="44" height="5" rx="2.5" className="fill-ink" />
      <rect x="84" y="77" width="32" height="4" rx="2" className="fill-ink/35" />
      <path d="M46 74l54 36 54-36v58H46z" className="fill-brand-yellow" />
      <path d="M46 132l42-32M154 132l-42-32" className="stroke-ink/25" strokeWidth="1.5" />
      <circle cx="100" cy="114" r="8" className="fill-brand-magenta" />
    </>
  ),
  merch: (
    <>
      <path d="M52 58h60v62a10 10 0 01-10 10H62a10 10 0 01-10-10z" className="fill-card" />
      <path d="M112 72h8a16 16 0 010 32h-8" fill="none" strokeWidth="8" className="stroke-card" />
      <circle cx="76" cy="92" r="12" className="fill-brand-cyan" />
      <circle cx="90" cy="92" r="12" className="fill-brand-magenta mix-blend-multiply" />
      <path d="M118 66h42l6 68h-54z" className="fill-ink" />
      <path d="M128 68V56a11 11 0 0122 0v12" fill="none" strokeWidth="4" className="stroke-ink" />
      <circle cx="139" cy="100" r="11" className="fill-brand-yellow" />
    </>
  ),
};

export function ProductArt({ id }: { id: ProductId }) {
  return (
    <svg viewBox="0 0 200 150" aria-hidden="true" direction="ltr" className="h-full w-full drop-shadow-md">
      {art[id]}
    </svg>
  );
}
