import { inView, scroll } from "motion";
import { useEffect, type RefObject } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const GLYPHS = "01ABCDEF#$%&*+<>/\\|{}[]=-_";

/**
 * Decifra o texto de um elemento: cada caractere passa por glifos aleatórios até assentar,
 * da esquerda para a direita. Só mexe nos nós de texto e restaura o original no fim,
 * então o HTML servido e o que leitores de tela recebem continuam sendo o texto real.
 */
export function decrypt(el: Element, duration = 700): () => void {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: { node: Text; text: string }[] = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    nodes.push({ node: node as Text, text: node.textContent ?? "" });
  }
  const total = nodes.reduce((sum, item) => sum + item.text.length, 0);
  if (!total) return () => undefined;
  const start = performance.now();
  let frame = 0;
  const restore = () => nodes.forEach(({ node, text }) => { node.textContent = text; });
  const step = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    const settled = Math.floor(progress * total);
    let offset = 0;
    for (const { node, text } of nodes) {
      let out = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        out += offset + i < settled || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      node.textContent = out;
      offset += text.length;
    }
    if (progress < 1) frame = requestAnimationFrame(step);
    else restore();
  };
  frame = requestAnimationFrame(step);
  return () => {
    cancelAnimationFrame(frame);
    restore();
  };
}

/**
 * Elementos [data-plot] abaixo da dobra recebem `plot-armed` (regra recolhida) e, ao entrar
 * na tela, a regra se desenha e os títulos [data-decrypt] se decifram. Sem JavaScript ou com
 * movimento reduzido, tudo já aparece pronto; nada é escondido por opacidade.
 */
export function usePlotIn(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-plot]"));
    const stops: (() => void)[] = [];
    for (const el of items) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) continue;
      el.classList.add("plot-armed");
      stops.push(inView(el, () => {
        el.classList.remove("plot-armed");
        el.querySelectorAll("[data-decrypt]").forEach((title) => { stops.push(decrypt(title)); });
      }, { margin: "0px 0px -10% 0px" }));
    }
    return () => {
      stops.forEach((stop) => { stop(); });
      items.forEach((el) => { el.classList.remove("plot-armed"); });
    };
  }, [ref]);
}

export function useGrowLine(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const grow = (progress: number) => el.style.setProperty("--grow", progress.toFixed(4));
    if (prefersReducedMotion()) {
      grow(1);
      return;
    }
    return scroll(grow, { target: el, offset: ["start 85%", "end 60%"] });
  }, [ref]);
}
