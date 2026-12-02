interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  heading: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  id,
  eyebrow,
  heading,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left";

  return (
    <div className={alignment}>
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-2 font-heading text-2xl font-bold tracking-tight text-primary sm:text-3xl lg:text-4xl"
      >
        {heading}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-ink-muted">{subtitle}</p>
      )}
    </div>
  );
}
