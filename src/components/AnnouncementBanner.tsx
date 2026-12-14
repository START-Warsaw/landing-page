import Link from "next/link";

const message = "Applications are closed. Join the waitlist for the next batch";

export default function AnnouncementBanner() {
  const items = Array(10).fill(message);

  return (
    <Link
      href="/apply"
      aria-label={message}
      className="relative z-30 flex h-9 items-center overflow-hidden bg-pink transition-colors duration-200 hover:bg-pink-hover"
    >
      <div className="marquee-track" aria-hidden>
        {items.map((text, i) => (
          <span
            key={i}
            className="flex items-center whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.15em] text-white"
          >
            {text}
            <span className="mx-6 size-1 rounded-full bg-white/50" />
          </span>
        ))}
      </div>
    </Link>
  );
}
