import Link from "next/link";
import type { ReactNode } from "react";

interface DetailPageLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  breadcrumb?: { label: string; href: string };
}

export default function DetailPageLayout({
  children,
  title,
  subtitle,
  breadcrumb,
}: DetailPageLayoutProps) {
  return (
    <article className="detail-page legacy-content">
      <div className="container detail-breadcrumb">
        <Link href={breadcrumb?.href || "/research"}>
          <span aria-hidden="true">←</span>{" "}
          {breadcrumb?.label || "All research"}
        </Link>
        <span className="mono">AZRAEL / FIELD NOTES</span>
      </div>
      {title && (
        <header className="container detail-header">
          <h1>
            {title}
            <span className="accent">.</span>
          </h1>
          {subtitle && <p>{subtitle}</p>}
        </header>
      )}
      <div className="detail-body">{children}</div>
    </article>
  );
}
