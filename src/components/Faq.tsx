import { useRef } from "react";
import type { Faq as FaqItem } from "../data/security-pages";
import { usePlotIn } from "../lib/motion";
import { SheetHead } from "./Chrome";
import { Inline } from "./Inline";

/**
 * Perguntas frequentes visíveis, com <details>: funcionam sem JavaScript e com teclado.
 */
export function Faq({ id = "faq", title = "Perguntas frequentes.", intro, items, deep = false }: {
  id?: string;
  title?: string;
  intro?: string;
  items: FaqItem[];
  deep?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id={id} ref={ref} className={`sheet${deep ? " sheet--deep" : ""}`} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <SheetHead id={`${id}-title`} title={title} intro={intro} />
        <div className="faq">
          {items.map((item) => (
            <details key={item.q} className="faq__item">
              <summary><span className="faq__q">{item.q}</span></summary>
              <p className="faq__a"><Inline text={item.a} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
