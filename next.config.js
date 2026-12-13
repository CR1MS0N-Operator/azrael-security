// Copy Glassen's WASM optics core while the Next.js config loads. Vercel
// invokes `next build` directly, so npm lifecycle hooks cannot be relied on
// to prepare public assets.
{
  const { copyFileSync, mkdirSync } = require('fs');
  const path = require('path');

  const outputDirectory = path.join(__dirname, 'public', 'glassen');
  mkdirSync(outputDirectory, { recursive: true });
  copyFileSync(
    require.resolve('glassen/wasm/goo_core_bg.wasm'),
    path.join(outputDirectory, 'goo_core_bg.wasm')
  );
}

// Compile the research Markdown documents to static HTML while the Next.js
// config loads, so research pages serve precompiled markup and never compile
// Markdown per request. Runs on every Next command; it is idempotent and fast.
// A failure here throws and fails the build: serving stale checked-in HTML
// alongside freshly read Markdown sources would publish two editions.
{
  const { readFileSync, writeFileSync } = require('fs');
  const path = require('path');
  const { unified } = require('unified');
  const remarkParse = require('remark-parse');
  const remarkGfm = require('remark-gfm');
  const remarkRehype = require('remark-rehype');
  const rehypeSanitize = require('rehype-sanitize');
  const rehypeStringify = require('rehype-stringify');

  const researchDocs = [
    ['container-boundaries-paper', 'container-boundaries-paper'],
    ['stacksmash-re-2-writeup', 'stacksmash-re-2-writeup'],
    ['stacksmash-re-1-notes', 'stacksmash-re-1-notes'],
  ];
  const processor = unified()
    .use(remarkParse.default || remarkParse)
    .use(remarkGfm.default || remarkGfm)
    .use(remarkRehype.default || remarkRehype)
    .use(rehypeSanitize.default || rehypeSanitize)
    .use(rehypeStringify.default || rehypeStringify);

  for (const [name] of researchDocs) {
    const input = readFileSync(
      path.join(__dirname, 'src/content/research', `${name}.md`),
      'utf8'
    );
    let html = String(processor.processSync(input));
    // Lone image paragraphs become figures with visible captions (alt preserved).
    html = html.replace(
      /<p><img ([^>]*?)alt="([^"]*)"([^>]*?)><\/p>/g,
      (_m, before, alt, after) =>
        `<figure><img ${before}alt="${alt}"${after}><figcaption>${alt}</figcaption></figure>`
    );
    // Tables get a focusable horizontal scroll wrapper for narrow viewports.
    html = html
      .replace(/<table>/g, '<div class="table-scroll" tabindex="0"><table>')
      .replace(/<th>/g, '<th scope="col">')
      .replace(/<\/table>/g, '</table></div>');
    writeFileSync(path.join(__dirname, 'src/content/research', `${name}.html`), html);
  }
}

/** @type {import('next').NextConfig} */
const withMDX = require('@next/mdx')({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})

const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
  async redirects() {
    return [
      {
        source: '/projects/aclguard',
        destination: '/projects/lant3rn',
        permanent: true,
      },
      {
        source: '/research/evasive-c2-implants',
        destination: '/research/stacksmash-re-2',
        permanent: true,
      },
    ];
  },
  experimental: {
    mdxRs: true,
  },
  async headers() {
    return [
      {
        // Apply security headers to all routes
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          // Content-Security-Policy is set per-request in src/middleware.ts
          // so script-src can carry a fresh nonce.
        ],
      },
    ];
  },
}

module.exports = withMDX(nextConfig)

