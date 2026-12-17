import { Info } from "lucide-react";
import type { Block, Post } from "../data/blog";
import { Inline } from "./Inline";

const ICON = { size: 18, strokeWidth: 1.75, "aria-hidden": true, className: "icon" } as const;
const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

/** "2026-12-13" → "13 de dezembro de 2026", sem fuso horário (igual no servidor e no navegador). */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} de ${MONTHS[month - 1]} de ${year}`;
}

/** Tempo de leitura estimado a ~200 palavras por minuto, calculado do próprio texto. */
export function readingMinutes(post: Post): number {
  const text = post.blocks.map((block) => {
    if ("text" in block) return block.text;
    if ("items" in block) return block.items.join(" ");
    if (block.t === "code") return block.code;
    return [block.caption, ...block.head, ...block.rows.flat()].join(" ");
  }).join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200));
}

export function toc(post: Post) {
  return post.blocks.filter((block): block is Extract<Block, { t: "h2" }> => block.t === "h2");
}

function BlockView({ block }: { block: Block }) {
  switch (block.t) {
    case "p":
      return <p><Inline text={block.text} /></p>;
    case "h2":
      return <h2 id={block.id}>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
      return <ul>{block.items.map((item) => <li key={item}><Inline text={item} /></li>)}</ul>;
    case "ol":
      return <ol>{block.items.map((item) => <li key={item}><Inline text={item} /></li>)}</ol>;
    case "code":
      return (
        <figure className="code">
          <figcaption className="code__label">{block.label}</figcaption>
          {/* biome-ignore lint/a11y/noNoninteractiveTabindex: rolagem horizontal com teclado. */}
          <pre tabIndex={0}><code>{block.code}</code></pre>
        </figure>
      );
    case "note":
      return <p className="prose__note"><Info {...ICON} /> <span><Inline text={block.text} /></span></p>;
    case "table":
      return (
        // biome-ignore lint/a11y/noNoninteractiveTabindex: tabela rolável com teclado.
        <section className="prose__table" tabIndex={0} aria-label={block.caption}>
          <table>
            <caption>{block.caption}</caption>
            <thead><tr>{block.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => index === 0
                    ? <th key={cell} scope="row"><Inline text={cell} /></th>
                    : <td key={block.head[index]}><Inline text={cell} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      );
  }
}

function blockKey(block: Block): string {
  if ("text" in block) return block.text;
  if ("items" in block) return block.items[0];
  return block.t === "code" ? block.label : block.caption;
}

export function ArticleBody({ post }: { post: Post }) {
  return (
    <div className="prose">
      {post.blocks.map(block => <BlockView key={blockKey(block)} block={block} />)}
    </div>
  );
}
