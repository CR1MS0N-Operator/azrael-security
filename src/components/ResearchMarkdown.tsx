import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

const components = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1
      className="mb-8 font-display text-3xl font-bold uppercase leading-tight text-[var(--paper)] min-[641px]:text-4xl"
      {...props}
    />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className="mb-4 mt-12 font-display text-2xl font-bold uppercase text-[var(--paper)] first:mt-0 min-[641px]:text-3xl"
      {...props}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className="mb-3 mt-8 font-display text-lg font-bold uppercase text-[var(--paper)]"
      {...props}
    />
  ),
  h4: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4
      className="mb-2 mt-6 font-mono text-sm font-semibold uppercase tracking-wider text-[var(--crimson)]"
      {...props}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      className="mb-5 text-[15px] leading-[1.75] text-[var(--muted)]"
      {...props}
    />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      className="text-[var(--crimson)] underline underline-offset-4 hover:opacity-80"
      {...props}
    />
  ),
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    const { src, alt } = props;
    if (!src || typeof src !== "string") return null;
    return (
      <span className="my-8 block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt ?? ""}
          className="h-auto w-full rounded border border-[var(--line)] bg-[var(--panel)]"
        />
        {alt && (
          <span className="mt-3 block font-mono text-[11px] leading-relaxed text-[#7c727f]">
            {alt}
          </span>
        )}
      </span>
    );
  },
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="mb-5 list-disc space-y-2 pl-6 text-[15px] leading-[1.75] text-[var(--muted)]" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="mb-5 list-decimal space-y-2 pl-6 text-[15px] leading-[1.75] text-[var(--muted)]" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="pl-1" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="mb-5 border-l-2 border-[var(--crimson)] bg-[var(--panel)] px-5 py-4 text-[15px] leading-[1.75] text-[var(--muted)]"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-[var(--line)]" />,
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="mb-6 overflow-x-auto">
      <table className="w-full border-collapse text-sm text-[var(--muted)]" {...props} />
    </div>
  ),
  thead: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead className="border-b border-[var(--line)] text-left font-mono text-[11px] uppercase tracking-wider text-[var(--crimson)]" {...props} />
  ),
  th: (props: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th className="px-3 py-2 font-medium" {...props} />
  ),
  td: (props: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td className="border-b border-[var(--line)] px-3 py-2 align-top" {...props} />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre
      className="mb-6 overflow-x-auto rounded border border-[var(--line)] bg-[var(--panel)] p-5 font-mono text-[13px] leading-relaxed text-[#c9c2cf]"
      {...props}
    />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code className="rounded bg-[var(--panel)] px-1.5 py-0.5 font-mono text-[0.85em] text-[#e6e1ea]" {...props} />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-[var(--paper)]" {...props} />
  ),
};

export default async function ResearchMarkdown({ source }: { source: string }) {
  return (
    <div className="research-markdown">
      <MDXRemote
        source={source}
        components={components}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
      />
    </div>
  );
}
