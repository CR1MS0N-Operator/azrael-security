import Link from "next/link";
import Arrow from "@/components/design/Arrow";
import { homepageCertificates } from "@/lib/certificates";

export default function CertificateCards() {
  return (
    <section
      className="container section ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] pt-[64px] pb-[64px] min-[641px]:pt-[100px] min-[641px]:pb-[100px]"
      aria-labelledby="certificates-title"
    >
      <div className="section-heading items-end justify-between gap-[32px] block mb-[28px] min-[641px]:flex min-[641px]:mb-[42px]">
        <div>
          <span className="eyebrow font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]">
            <span className="accent text-[var(--crimson)]">04 /</span> PRACTICE,
            VALIDATED
          </span>
          <h2 id="certificates-title">
            Built on the fundamentals
            <span className="accent text-[var(--crimson)]">.</span>
          </h2>
        </div>
        <Link
          href="/about#certifications"
          className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[10px] min-[641px]:text-[length:12px] min-[641px]:gap-[18px]"
        >
          Full credentials <Arrow diagonal />
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {homepageCertificates.map((certificate) => (
          <a
            key={certificate.short}
            href={certificate.verification || certificate.image}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-start border border-[var(--line)] bg-[var(--panel)] p-6 transition-colors hover:border-brand-purple-500"
          >
            <div className="mb-6 flex w-full items-center justify-between">
              <span className="border border-brand-crimson-500/40 px-3 py-2 font-mono text-xs tracking-wider text-[var(--crimson)]">
                {certificate.short}
              </span>
              <Arrow diagonal />
            </div>
            <h3 className="mb-3 text-base font-medium leading-snug group-hover:text-[var(--crimson)]">
              {certificate.title}
            </h3>
            <p className="mb-6 text-xs text-[var(--muted)]">
              {certificate.issuer}
            </p>
            <span className="mt-auto font-mono text-[9px] uppercase tracking-wider">
              {certificate.verificationNote
                ? "Issuer verification ↗"
                : certificate.verification
                ? "Verify credential ↗"
                : "View certificate ↗"}
            </span>
          </a>
        ))}
      </div>
      {homepageCertificates.filter((certificate) => certificate.verificationNote).map((certificate) => (
        <p key={certificate.short} className="mt-4 text-xs leading-relaxed text-[var(--muted)]">
          {certificate.short}: {certificate.verificationNote}{" "}
          <a href={certificate.image} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            View certificate image ↗
          </a>
        </p>
      ))}
    </section>
  );
}
