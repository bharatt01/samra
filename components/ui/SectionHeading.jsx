export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
}) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <div
        className={`mt-5 h-0.5 w-16 bg-gold-gradient ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
      {text && <p className="mt-5 text-base leading-relaxed text-cream/70">{text}</p>}
    </div>
  );
}
