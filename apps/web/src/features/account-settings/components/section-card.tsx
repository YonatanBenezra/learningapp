import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  danger?: boolean;
  id?: string;
  /** PDF layout: label column + form panel */
  split?: boolean;
};

export function SectionCard({
  title,
  description,
  children,
  className,
  danger,
  id,
  split = true,
}: SectionCardProps) {
  const panel = (
    <section
      id={split ? undefined : id}
      className={cn(
        split ? "lp-stg-section--panel" : "lp-stg-section",
        danger && "lp-stg-section--danger",
        !split && className,
      )}
    >
      {!split ? (
        <header className="lp-stg-section-header">
          <h2 className="lp-stg-section-title">{title}</h2>
          {description ? <p className="lp-stg-section-desc">{description}</p> : null}
        </header>
      ) : null}
      {children}
    </section>
  );

  if (!split) {
    return panel;
  }

  return (
    <div id={id} className={cn("lp-hub-section scroll-mt-[calc(var(--height-platform-topbar,60px)+1rem)]", className)}>
      <aside className="lp-hub-section-aside">
        <h2 className="lp-hub-section-title">{title}</h2>
        {description ? <p className="lp-hub-section-desc">{description}</p> : null}
      </aside>
      {panel}
    </div>
  );
}