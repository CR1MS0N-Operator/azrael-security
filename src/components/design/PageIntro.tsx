import type { ReactNode } from "react";

export default function PageIntro({
  number,
  label,
  title,
  children,
}: {
  number: string;
  label: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <header className="page-intro container">
      <div className="eyebrow">
        <span className="accent">{number} /</span> {label}
      </div>
      <h1>
        {title}
        <span className="accent">.</span>
      </h1>
      <div className="page-intro-bottom">
        <p>{children}</p>
        <span className="mono">
          AZRAEL SECURITY
          <br />
          <span className="muted">BELOW THE ABSTRACTION</span>
        </span>
      </div>
    </header>
  );
}
