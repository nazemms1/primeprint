import { RegistrationMark } from "@/components/brand/marks";
import { Reveal } from "@/components/motion/reveal";

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="max-w-2xl">
      <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/80 px-3.5 py-1.5 text-sm font-semibold text-primary shadow-2xs">
        <RegistrationMark className="size-4 text-brand-teal-mid" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl ltr:tracking-tight rtl:leading-snug"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </Reveal>
  );
}
