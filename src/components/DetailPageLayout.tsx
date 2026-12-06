import Link from "next/link";
import type { ReactNode } from "react";

interface DetailPageLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  breadcrumb?: Breadcrumb;
}

interface Breadcrumb {
  label: string;
  href: string;
}

export default function DetailPageLayout({
  children,
  title,
  subtitle,
  breadcrumb,
}: DetailPageLayoutProps) {
  return (
    <article className="detail-page legacy-content text-[var(--paper)]">
      {breadcrumb && (
        <div className="container detail-breadcrumb ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] flex items-center justify-between gap-[16px] text-[var(--platinum-muted)] text-[length:11px] pt-[25px] pb-[18px] min-[641px]:pt-[30px] min-[641px]:pb-[22px]">
          <Link href={breadcrumb.href}>
            <span aria-hidden="true">←</span> {breadcrumb.label}
          </Link>
          <span className="mono">
            AZRAEL / FIELD NOTES
          </span>
        </div>
      )}
      {(title || subtitle) && (
        <header className="container detail-header ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] text-left pt-[36px] pb-[36px]">
          {title && (
            <h1>
              {title}
              <span className="accent text-[var(--crimson)]">.</span>
            </h1>
          )}
          {subtitle && <p>{subtitle}</p>}
        </header>
      )}
      <div className="detail-body">{children}</div>
    </article>
  );
}
