// Compiles src/content/research/*.md to static HTML at build time so research
// pages never compile Markdown per request. Regenerate with: npm run build:research
import { readFileSync, writeFileSync } from "fs";
import path from "path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";

const docs = [
  ["container-boundaries-paper.md", "container-boundaries-paper.html"],
  ["stacksmash-re-2-writeup.md", "stacksmash-re-2-writeup.html"],
  ["stacksmash-re-1-notes.md", "stacksmash-re-1-notes.html"],
];

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeStringify);

function postProcess(html) {
  // Lone image paragraphs become figures with visible captions (alt preserved).
  html = html.replace(
    /<p><img ([^>]*?)alt="([^"]*)"([^>]*?)><\/p>/g,
    (_m, before, alt, after) =>
      `<figure><img ${before}alt="${alt}"${after}><figcaption>${alt}</figcaption></figure>`
  );
  // Tables get a horizontal scroll wrapper for narrow viewports.
  html = html.replace(/<table>/g, '<div class="table-scroll" tabindex="0"><table>').replace(/<\/table>/g, "</table></div>");
  return html;
}

for (const [src, dest] of docs) {
  const input = readFileSync(path.join("src/content/research", src), "utf8");
  const html = postProcess(String(await processor.process(input)));
  writeFileSync(path.join("src/content/research", dest), html);
  console.log("compiled", src, "->", dest);
}
