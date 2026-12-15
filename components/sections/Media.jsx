import Image from "next/image";

const PictureIcon = ({ className = "size-5" }) => (
  <svg viewBox="0 0 24 24" className={`${className} shrink-0 fill-none stroke-current stroke-[1.6]`} aria-hidden="true">
    <rect x="3" y="4" width="18" height="16" rx="3" />
    <path d="M3 16l5-5 4 4 3-3 6 6" />
    <circle cx="9" cy="9" r="1.4" />
  </svg>
);

/* Picture, video, or a placeholder when nothing is set yet.
   The parent must be `relative` and have a size.
   compact = a small corner tag, for backgrounds that sit behind text. */
export default function Media({
  media,
  sizes = "100vw",
  label = "Image or video goes here",
  compact = false,
  tagPosition = "right-5 top-5",
}) {
  if (media?.src && media.type === "video") {
    return (
      <video
        key={media.src}
        className="absolute inset-0 size-full object-cover"
        src={media.src}
        poster={media.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={media.alt}
      />
    );
  }
  if (media?.src) {
    return <Image src={media.src} alt={media.alt ?? ""} fill sizes={sizes} className="object-cover" />;
  }
  if (compact) {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(245,179,1,.22),transparent_55%),linear-gradient(135deg,#1c1c1c,#0f0f0f)]">
        <span className={`absolute ${tagPosition} inline-flex items-center gap-2 rounded-full border border-dashed border-[#F5B301]/50 px-3 py-1.5 text-xs text-[#F5B301]`}>
          <PictureIcon className="size-4" />
          {label}
        </span>
      </div>
    );
  }
  return (
    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,rgba(245,179,1,.18),transparent_55%),linear-gradient(135deg,#1c1c1c,#0f0f0f)]">
      <span className="m-4 inline-flex flex-col items-center gap-2 rounded-2xl border border-dashed border-[#F5B301]/45 px-6 py-5 text-center text-sm text-[#F5B301]">
        <PictureIcon className="size-7" />
        {label}
      </span>
    </div>
  );
}