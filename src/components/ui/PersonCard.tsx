import Image from "next/image";
import { LinkedinLogo } from "@phosphor-icons/react/dist/ssr";

/** Portrait card used for the board and every member grid. Photos are pre-cropped 4:5 with the face at the same height. */
export default function PersonCard({
  name,
  role,
  photo,
  linkedin,
  sizes,
}: {
  name: string;
  role?: string;
  photo: string;
  linkedin: string;
  sizes: string;
}) {
  return (
    <a
      href={linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name}${role ? `, ${role}` : ""} on LinkedIn (opens in a new tab)`}
      className="card group block overflow-hidden transition-colors hover:border-white/25"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-white/5">
        <Image
          src={photo}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex items-start justify-between gap-2 px-3.5 py-3 sm:px-4 sm:py-4">
        <div className="min-w-0">
          <p className="text-[13px] font-bold leading-snug text-white sm:text-[15px]">{name}</p>
          {role && (
            <p className="mt-1 text-[10px] font-semibold uppercase leading-snug tracking-[0.14em] text-white/60 sm:text-[11px]">
              {role}
            </p>
          )}
        </div>
        <LinkedinLogo
          size={16}
          weight="fill"
          aria-hidden
          className="mt-0.5 shrink-0 text-white/35 transition-colors group-hover:text-white"
        />
      </div>
    </a>
  );
}
