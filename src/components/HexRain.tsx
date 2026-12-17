import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/motion";

const HEX = "0123456789abcdef";

/**
 * Chuva de bytes em hexadecimal atrás do topo. Decorativa: fica fora da árvore de acessibilidade,
 * roda a ~24 fps, pausa fora da tela ou com a aba oculta e não roda com movimento reduzido.
 */
export function HexRain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || prefersReducedMotion()) return;

    const size = 15;
    let columns: number[] = [];
    let width = 0;
    let height = 0;
    let visible = true;
    let frame = 0;
    let last = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.font = `500 ${size - 2}px "Azeret Mono", monospace`;
      columns = Array.from({ length: Math.ceil(width / (size * 1.6)) }, () => Math.random() * -height / size);
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (!visible || now - last < 42) return;
      last = now;
      // Rastro: cada quadro escurece o anterior em vez de limpar.
      ctx.fillStyle = "rgba(5, 8, 7, 0.16)";
      ctx.fillRect(0, 0, width, height);
      columns.forEach((y, i) => {
        const x = i * size * 1.6;
        const byte = HEX[(Math.random() * 16) | 0] + HEX[(Math.random() * 16) | 0];
        ctx.fillStyle = Math.random() > 0.975 ? "rgba(255, 179, 71, 0.55)" : "rgba(57, 255, 138, 0.32)";
        ctx.fillText(byte, x, y * size);
        columns[i] = y * size > height && Math.random() > 0.97 ? 0 : y + 1;
      });
    };

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting && !document.hidden; });
    const onVisibility = () => { visible = !document.hidden; };
    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    frame = requestAnimationFrame(draw);
    canvas.classList.add("is-live");
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.classList.remove("is-live");
    };
  }, []);

  // biome-ignore lint/a11y/noAriaHiddenOnFocusable: canvas decorativo sem foco nem eventos.
  return <canvas ref={ref} className="hexrain" aria-hidden="true" />;
}
