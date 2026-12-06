"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Brand from "./design/Brand";
import Arrow from "./design/Arrow";

const links = [
  {
    href: "/research",
    title: "Research",
    description: "Findings, analysis & attack paths",
  },
  {
    href: "/projects",
    title: "Projects",
    description: "Operator-built, open-source tools",
  },
  {
    href: "/about",
    title: "About",
    description: "The researcher behind the work",
  },
  { href: "/contact", title: "Contact", description: "Start a conversation" },
];

export default function SophisticatedNavigation() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const currentIndex = Math.max(
    0,
    links.findIndex((link) => pathname.startsWith(link.href)),
  );
  const [active, setActive] = useState(currentIndex);
  const close = () => dialog.current?.close();
  const open = () => {
    setActive(currentIndex);
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
  };
  return (
    <>
      <header className="site-header sticky top-[0] z-[40] h-[72px] min-[641px]:h-[88px]">
        <div className="container nav-inner ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] flex items-center justify-between h-[100%] gap-[30px]">
          <Link href="/" aria-label="Azrael Security home" data-intro-dock>
            <Brand />
          </Link>
          <nav
            className="desktop-nav items-center text-[length:12px] gap-[22px] hidden min-[641px]:flex min-[1051px]:gap-[30px]"
            aria-label="Main navigation"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={
                  pathname.startsWith(link.href) ? "page" : undefined
                }
              >
                {link.title}
              </Link>
            ))}
          </nav>
          <div className="nav-actions flex items-center text-[length:12px] gap-[20px] min-[1051px]:gap-[30px]">
            <a
              className="nav-github items-center gap-[8px] hidden min-[1051px]:flex"
              href="https://github.com/CR1MS0N-Operator"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <Arrow diagonal />
            </a>
            <button
              type="button"
              className="menu-toggle flex items-center text-[var(--paper)] min-h-[42px] py-[8px] px-[12px] gap-[22px] text-[length:10px] min-[641px]:min-h-[initial] min-[641px]:py-[9px] min-[641px]:px-[14px] min-[641px]:gap-[24px] min-[641px]:text-[length:11px]"
              onClick={open}
              aria-label="Open site index"
              aria-haspopup="dialog"
              aria-controls="site-index"
            >
              Index <span aria-hidden="true">+</span>
            </button>
          </div>
        </div>
      </header>
      <dialog
        id="site-index"
        className="site-index w-[100vw] max-w-[none] h-[100dvh] max-h-[none] m-[0] p-[0] text-[var(--paper)]"
        ref={dialog}
        onClose={() => {
          document.body.style.overflow = "";
        }}
        aria-labelledby="index-title"
      >
        <div className="container ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]">
          <div className="index-header flex items-center justify-between h-[85px] mb-[45px] min-[641px]:h-[110px] min-[641px]:mb-[50px]">
            <Link href="/" onClick={close} aria-label="Azrael Security home">
              <Brand />
            </Link>
            <button
              type="button"
              className="menu-toggle flex items-center text-[var(--paper)] min-h-[42px] py-[8px] px-[12px] gap-[22px] text-[length:10px] min-[641px]:min-h-[initial] min-[641px]:py-[9px] min-[641px]:px-[14px] min-[641px]:gap-[24px] min-[641px]:text-[length:11px]"
              onClick={close}
              autoFocus
              aria-label="Close site index"
            >
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
          <div
            className="eyebrow font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]"
            id="index-title"
          >
            EXPLORE AZRAEL / SITE INDEX
          </div>
          <nav aria-label="Site index">
            {links.map((link, i) => (
              <Link
                href={link.href}
                key={link.href}
                onClick={close}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                data-active={active === i}
                className="index-link grid items-center py-[20px] px-[0] grid-cols-[20px_1fr_20px] gap-[15px] pt-[24px] pb-[24px] min-[641px]:grid-cols-[65px_1fr_1fr_30px] min-[641px]:gap-[20px] min-[641px]:pt-[20px] min-[641px]:pb-[20px]"
                aria-current={
                  pathname.startsWith(link.href) ? "page" : undefined
                }
              >
                <span className="mono accent text-[var(--crimson)]">
                  0{i + 1}
                </span>
                <span className="index-link-title glitch-hover uppercase leading-[1.2] text-[length:52px] min-[641px]:text-[length:clamp(44px,_6vw,_80px)]">
                  {link.title}
                </span>
                <span className="index-link-description text-[var(--muted)] text-[length:13px] hidden min-[641px]:inline" data-active={active === i}>
                  {link.description}
                </span>
                <Arrow diagonal />
              </Link>
            ))}
          </nav>
          <div className="index-footer flex justify-between gap-[20px] my-[35px] mx-[0] text-[var(--muted)] flex-col text-[length:11px] min-[641px]:text-[length:12px] min-[641px]:flex-row">
            <span className="mono">BELOW THE ABSTRACTION.</span>
            <a
              href="https://github.com/CR1MS0N-Operator"
              target="_blank"
              rel="noopener noreferrer"
            >
              Source code & raw research ↗
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
