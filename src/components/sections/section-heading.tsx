import { RegistrationMark } from "@/components/brand/marks";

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
    <div className="max-w-2xl">
      <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-primary">
        <RegistrationMark className="size-4" />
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
    </div>
  );
}
