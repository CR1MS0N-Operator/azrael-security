import type { ReactNode } from "react";
import InteractiveGlobe from "./InteractiveGlobe";

interface PageIntroProps {
  number: string;
  label: string;
  title: ReactNode;
  children: ReactNode;
}

export default function PageIntro({
  number,
  label,
  title,
  children,
}: PageIntroProps) {
  return (
    <header className="page-intro container pt-[45px] pb-[34px] relative min-[641px]:pt-[70px] min-[641px]:pb-[50px] ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]">
      <div className="absolute right-0 top-2 z-0 hidden h-[190px] w-[190px] opacity-60 min-[1050px]:block">
        <InteractiveGlobe variant="page" />
      </div>
      <div className="relative z-[1] min-[1050px]:w-[calc(100%_-_220px)]">
        <div className="eyebrow font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]">
          <span className="accent text-[var(--crimson)]">{number} /</span> {label}
        </div>
        <h1>
          {title}
          <span className="accent text-[var(--crimson)]">.</span>
        </h1>
        <div className="page-intro-bottom flex gap-[48px] justify-between items-end mt-[24px] min-[641px]:mt-[30px]">
          <p>{children}</p>
          <span className="mono">
            AZRAEL SECURITY
            <br />
            <span className="muted text-[var(--muted)]">
              BELOW THE ABSTRACTION
            </span>
          </span>
        </div>
      </div>
    </header>
  );
}
