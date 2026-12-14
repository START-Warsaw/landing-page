import type { ReactNode } from "react";

/** The one heading block every section uses: label, title, optional lead, optional action on the right. */
export default function SectionHeader({
  eyebrow,
  title,
  lead,
  action,
  as: Tag = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={`mb-10 flex flex-col gap-6 sm:mb-14 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-3xl">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <Tag className={Tag === "h1" ? "h-page" : "h-section"}>{title}</Tag>
        {lead && <p className="lead mt-5 max-w-2xl">{lead}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
