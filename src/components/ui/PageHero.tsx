import type { ReactNode } from "react";

/** `sizes` for a hero photo that spans the content container. Shared with RouteImagePrefetch. */
export const WIDE_IMAGE_SIZES = "(max-width: 1400px) 100vw, 1320px";

/**
 * One hero for every inner page: the headline gets the full container width (two lines, not four),
 * the lead and actions sit on one row beneath it, and an optional photo spans the container.
 */
export default function PageHero({
  eyebrow,
  title,
  lead,
  actions,
  media,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  media?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="pb-14 pt-12 sm:pb-20 sm:pt-16">
      <div className="container-site">
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h1 className="h-page max-w-6xl text-balance">{title}</h1>
        {(lead || actions) && (
          <div className="mt-7 flex flex-col gap-7 sm:mt-9 md:flex-row md:items-end md:justify-between md:gap-12">
            {lead && <p className="lead max-w-xl">{lead}</p>}
            {actions && <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>}
          </div>
        )}
        {media && (
          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-2xl sm:mt-14 sm:aspect-[16/9] lg:aspect-[2/1]">
            {media}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
