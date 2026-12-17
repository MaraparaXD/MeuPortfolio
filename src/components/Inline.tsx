import { Fragment, type ReactNode } from "react";

// Marcação mínima dos textos de src/data: [rótulo](/caminho), **negrito** e `código`.
// Tudo vira elementos React (texto escapado); não existe caminho para HTML cru.
// Links aceitos: caminhos do próprio site ("/...", nunca "//...") e https:// externos.
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

export function safeHref(href: string): string | null {
  if (/[\\\s]/.test(href)) return null;
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  if (href.startsWith("#")) return href;
  if (/^https:\/\/[a-z0-9.-]+(?:[/?#]|$)/i.test(href)) return href;
  return null;
}

export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of text.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) out.push(text.slice(last, index));
    const [whole, label, href, bold, code] = match;
    if (label !== undefined && href !== undefined) {
      const safe = safeHref(href);
      if (!safe) out.push(label);
      else if (safe.startsWith("https://")) out.push(<a key={key++} href={safe} {...EXT}>{label}<span className="sr-only"> (abre em nova aba)</span></a>);
      else out.push(<a key={key++} href={safe}>{label}</a>);
    } else if (bold !== undefined) {
      out.push(<strong key={key++}>{bold}</strong>);
    } else if (code !== undefined) {
      out.push(<code key={key++}>{code}</code>);
    } else {
      out.push(whole);
    }
    last = index + whole.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <Fragment>{out}</Fragment>;
}
