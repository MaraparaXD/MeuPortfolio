import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { CATEGORY_LABEL, CONTACT, FILTERS, HIGHLIGHTS, PROJECTS, WHATSAPP_URL, type Category } from "../data/content";
import { prefersReducedMotion } from "../lib/motion";

type Kind = "in" | "out" | "dim" | "ok" | "warn" | "find";
interface Line { id: number; kind: Kind; content: ReactNode }

const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;
const PS1 = "tiago@lat:~$";
const SECTIONS = ["metodologia", "sobre", "projetos", "experiencia", "habilidades", "formacao", "contato"] as const;
const PAGES: Record<string, string> = { seguranca: "/seguranca/", servicos: "/servicos/", blog: "/blog/" };
const FILTER_IDS = FILTERS.map((item) => item.id).filter((id) => id !== "all") as Category[];
const COMMANDS = ["help", "whoami", "servicos", "agora", "ls", "cd", "projetos", "contato", "curriculo", "clear", "history", "date", "echo"];
const pad = (text: string, size: number) => text.padEnd(size, " ");

/** Linhas do boot: vêm no HTML pré-renderizado e surgem uma a uma em CSS. */
function BootLines() {
  let n = 0;
  const line = (kind: Kind, content: ReactNode) => {
    const index = ++n;
    return <span key={index} className={`t-line t-line--${index} t-${kind}`}>{content}</span>;
  };
  const prompt = (cmd: string) => <><span className="t-ps1" aria-hidden="true">{PS1}</span> {cmd}</>;
  return (
    <>
      {line("in", prompt("whoami"))}
      {line("out", "tiago leão · pentest e segurança linux")}
      {line("in", prompt("cat servicos.txt"))}
      {line("out", <><span className="t-key">{pad("[web]", 8)}</span>pentest de aplicações e APIs</>)}
      {line("out", <><span className="t-key">{pad("[linux]", 8)}</span>auditoria e hardening de servidores</>)}
      {line("dim", "# demonstração ilustrativa, com alvo inventado")}
      {line("in", prompt("./scan --alvo app.local --demo"))}
      {line("find", "[!] Content-Security-Policy ausente")}
      {line("find", "[!] ssh aceita login por senha")}
      {line("ok", "[✓] exemplo salvo em report.json")}
      {line("dim", "digite help e tecle enter para explorar.")}
    </>
  );
}

export function Shell() {
  const [ready, setReady] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [cleared, setCleared] = useState(false);
  const [value, setValue] = useState("");
  const history = useRef<string[]>([]);
  const cursor = useRef(-1);
  const nextId = useRef(1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sem JavaScript o prompt fica oculto: o boot pré-renderizado já mostra o resumo do perfil.
  useEffect(() => setReady(true), []);
  useEffect(() => {
    const body = bodyRef.current;
    if (body && lines.length) body.scrollTop = body.scrollHeight;
  }, [lines]);

  const go = (target: string) => {
    const el = document.getElementById(target);
    if (!el) return false;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    history_replace(`#${target}`);
    return true;
  };

  const run = (raw: string): { kind: Kind; content: ReactNode }[] => {
    const [command = "", ...args] = raw.trim().split(/\s+/);
    const arg = (args[0] ?? "").toLowerCase().replace(/^\.?\/?|\/$/g, "");
    switch (command.toLowerCase()) {
      case "":
        return [];
      case "help":
        return [
          { kind: "out", content: "comandos disponíveis:" },
          ...([
            ["whoami", "quem sou eu"],
            ["servicos", "os dois serviços que ofereço"],
            ["agora", "o que estou fazendo agora"],
            ["ls", "seções e páginas do site"],
            ["cd <seção>", "ir para uma seção ou página (ex.: cd seguranca)"],
            ["projetos [filtro]", `filtrar projetos: ${FILTER_IDS.join(", ")}`],
            ["contato", "e-mail, WhatsApp e perfis"],
            ["curriculo", "baixar o currículo em PDF"],
            ["clear", "limpar a tela"],
          ] as const).map(([name, text]) => ({ kind: "out" as Kind, content: <><span className="t-key">{pad(name, 19)}</span>{text}</> })),
          { kind: "dim", content: "tab completa, ↑ e ↓ navegam no histórico." },
        ];
      case "whoami":
        return [
          { kind: "out", content: "Tiago Leão — Consultoria em Pentest e Segurança Linux." },
          { kind: "out", content: "Santarém/PA, remoto. Consultor independente, engenheiro DevSecOps e estudante de Sistemas de Informação (UFOPA)." },
        ];
      case "servicos": case "frentes":
        return [
          { kind: "out", content: <><span className="t-key">{pad("[web]", 8)}</span><a href="/seguranca/#pentest">pentest de aplicações web e APIs, com reteste</a></> },
          { kind: "out", content: <><span className="t-key">{pad("[linux]", 8)}</span><a href="/seguranca/#linux">auditoria, hardening, serviços e containers</a></> },
          { kind: "out", content: <><span className="t-key">{pad("[+]", 8)}</span><a href="/seguranca/remediacao-e-reteste/">gestão de vulnerabilidades, remediação e reteste</a></> },
          { kind: "dim", content: "apoio: desenvolvimento seguro, devsecops, automação e pesquisa em ia." },
        ];
      case "agora":
        return HIGHLIGHTS.map((job) => ({
          kind: "out" as Kind,
          content: <><span className="t-key">{pad(job.when.slice(0, 7), 9)}</span>{job.role} · {job.org}</>,
        }));
      case "ls":
        return [{
          kind: "out",
          content: <>{SECTIONS.map((name) => <span key={name} className="t-dir">{name}/ </span>)}{Object.keys(PAGES).map(name => <span key={name} className="t-dir">{name}/ </span>)}</>,
        }];
      case "cd": {
        if (!arg || arg === "~" || arg === "..") {
          go("topo");
          return [{ kind: "dim", content: "→ topo" }];
        }
        if (Object.hasOwn(PAGES, arg)) {
          window.location.assign(PAGES[arg]);
          return [{ kind: "dim", content: `→ abrindo ${PAGES[arg]}` }];
        }
        const match = SECTIONS.find((name) => name.startsWith(arg));
        if (match && go(match)) return [{ kind: "dim", content: `→ ${match}` }];
        return [{ kind: "warn", content: `cd: ${args[0]}: seção não encontrada. use ls.` }];
      }
      case "projetos": {
        const filter = (FILTER_IDS as string[]).includes(arg) ? (arg as Category) : arg ? null : "all";
        if (!filter) return [{ kind: "warn", content: `projetos: filtro inválido. use: ${FILTER_IDS.join(", ")}` }];
        window.dispatchEvent(new CustomEvent("portfolio:filter", { detail: filter }));
        go("projetos");
        const count = filter === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(filter)).length;
        return [{ kind: "ok", content: `${count} projeto(s) ${filter === "all" ? "no total" : `em ${CATEGORY_LABEL[filter]}`} → #projetos` }];
      }
      case "contato":
        return [
          { kind: "out", content: <><span className="t-key">{pad("e-mail", 10)}</span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></> },
          { kind: "out", content: <><span className="t-key">{pad("whatsapp", 10)}</span><a href={WHATSAPP_URL} {...EXT}>{CONTACT.whatsappDisplay}</a></> },
          { kind: "out", content: <><span className="t-key">{pad("linkedin", 10)}</span><a href={CONTACT.linkedin} {...EXT}>/in/tiagomaraparaleao</a></> },
          { kind: "out", content: <><span className="t-key">{pad("github", 10)}</span><a href={CONTACT.github} {...EXT}>MaraparaXD</a></> },
        ];
      case "curriculo":
        return [{ kind: "ok", content: <>pronto: <a href={CONTACT.resume} download={CONTACT.resumeName}>{CONTACT.resumeName}</a></> }];
      case "history":
        return history.current.map((item, i) => ({ kind: "dim" as Kind, content: `${String(i + 1).padStart(3, " ")}  ${item}` }));
      case "date":
        return [{ kind: "out", content: new Date().toLocaleString("pt-BR") }];
      case "echo":
        return [{ kind: "out", content: args.join(" ") }];
      case "sudo":
        return [{ kind: "warn", content: "tiago não está no arquivo sudoers. Este incidente será registrado." }];
      case "nmap": case "sqlmap": case "hydra": case "nikto": case "msfconsole": case "hack": case "exploit":
        return [
          { kind: "warn", content: `${command}: bloqueado. Teste de segurança só com autorização por escrito.` },
          { kind: "dim", content: <>regras em <a href="/seguranca/#autorizacao">/seguranca/#autorizacao</a></> },
        ];
      case "rm":
        return [{ kind: "warn", content: "rm: boa tentativa. Este sistema é somente leitura." }];
      case "exit": case "logout":
        return [{ kind: "dim", content: "sessão mantida. Para sair, feche a aba." }];
      default:
        return [{ kind: "warn", content: `${command}: comando não encontrado. digite help.` }];
    }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = value;
    setValue("");
    cursor.current = -1;
    if (raw.trim()) history.current = [...history.current, raw.trim()].slice(-50);
    if (raw.trim().toLowerCase() === "clear") {
      setLines([]);
      setCleared(true);
      return;
    }
    const output = run(raw);
    setLines((current) => [
      ...current,
      { id: nextId.current++, kind: "in" as Kind, content: <><span className="t-ps1" aria-hidden="true">{PS1}</span> {raw}</> },
      ...output.map((line) => ({ ...line, id: nextId.current++ })),
    ].slice(-200));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const items = history.current;
    if (event.key === "ArrowUp" && items.length) {
      event.preventDefault();
      cursor.current = cursor.current < 0 ? items.length - 1 : Math.max(0, cursor.current - 1);
      setValue(items[cursor.current]);
    } else if (event.key === "ArrowDown" && cursor.current >= 0) {
      event.preventDefault();
      cursor.current = cursor.current + 1 >= items.length ? -1 : cursor.current + 1;
      setValue(cursor.current < 0 ? "" : items[cursor.current]);
    } else if (event.key === "Tab" && value.trim()) {
      // Completa o comando ou o argumento; sem candidato, o Tab segue o foco normalmente.
      const parts = value.trimStart().split(/\s+/);
      const pool = parts.length === 1 ? COMMANDS
        : parts[0] === "cd" ? [...SECTIONS, ...Object.keys(PAGES)]
        : parts[0] === "projetos" ? FILTER_IDS : [];
      const last = parts[parts.length - 1];
      const found = pool.filter((item) => item.startsWith(last));
      if (found.length === 1) {
        event.preventDefault();
        parts[parts.length - 1] = found[0];
        setValue(parts.join(" ") + (parts.length === 1 ? " " : ""));
      }
    }
  };

  return (
    <figure className="shell pane" aria-labelledby="shell-title">
      <figcaption className="pane__bar">
        <span id="shell-title">tiago@lat: ~</span>
        <span className="pane__meta">demonstração</span>
      </figcaption>
      <div className="shell__body" ref={bodyRef} onPointerUp={event => {
        if (!(event.target as HTMLElement).closest("a, input, button") && !window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
      }}>
        <div className="shell__log" role="log" aria-label="Saída do terminal">
          {!cleared && <BootLines />}
          {lines.map((line) => <span key={line.id} className={`t-row t-${line.kind}`}>{line.content}</span>)}
        </div>
        <form className="shell__prompt" hidden={!ready} onSubmit={submit}>
          <label htmlFor="shell-input"><span className="t-ps1" aria-hidden="true">{PS1}</span><span className="sr-only">Comando do terminal (digite help)</span></label>
          <input
            type="text" id="shell-input" ref={inputRef} value={value} maxLength={120}
            autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go"
            placeholder="help"
            onChange={(event) => setValue(event.target.value)} onKeyDown={onKeyDown}
          />
          <button className="shell__run" type="submit" aria-label="Executar comando">↵</button>
        </form>
      </div>
    </figure>
  );
}

function history_replace(hash: string) {
  try {
    window.history.replaceState(null, "", hash);
  } catch {
    // Sem History API, a rolagem já basta.
  }
}
