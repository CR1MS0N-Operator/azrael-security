"use client";

import { useRef } from "react";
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
  const close = () => dialog.current?.close();
  return (
    <>
      <header className="site-header">
        <div className="container nav-inner">
          <Link href="/" aria-label="Azrael Security home">
            <Brand />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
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
          <div className="nav-actions">
            <a
              className="nav-github"
              href="https://github.com/CR1MS0N-Operator"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <Arrow diagonal />
            </a>
            <button
              type="button"
              className="menu-toggle"
              onClick={() => {
                dialog.current?.showModal();
                document.body.style.overflow = "hidden";
              }}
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
        className="site-index"
        ref={dialog}
        onClose={() => {
          document.body.style.overflow = "";
        }}
        aria-labelledby="index-title"
      >
        <div className="container">
          <div className="index-header">
            <Link href="/" onClick={close} aria-label="Azrael Security home">
              <Brand />
            </Link>
            <button
              type="button"
              className="menu-toggle"
              onClick={close}
              autoFocus
              aria-label="Close site index"
            >
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="eyebrow" id="index-title">
            EXPLORE AZRAEL / SITE INDEX
          </div>
          <nav aria-label="Site index">
            {links.map((link, i) => (
              <Link
                href={link.href}
                key={link.href}
                onClick={close}
                className="index-link"
                aria-current={
                  pathname.startsWith(link.href) ? "page" : undefined
                }
              >
                <span className="mono accent">0{i + 1}</span>
                <span className="index-link-title">{link.title}</span>
                <span className="index-link-description">
                  {link.description}
                </span>
                <Arrow diagonal />
              </Link>
            ))}
          </nav>
          <div className="index-footer">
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
