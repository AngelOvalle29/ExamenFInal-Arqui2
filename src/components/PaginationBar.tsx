import type { PageInfo } from "../types";

interface Props {
  info: PageInfo;
  page: number;
  onChange: (page: number) => void;
}

// Construye una ventana corta de números alrededor de la página actual
// para no renderizar las 42 páginas de golpe.
function buildWindow(current: number, total: number): number[] {
  const span = 2;
  const start = Math.max(1, current - span);
  const end = Math.min(total, current + span);
  const pages: number[] = [];
  for (let p = start; p <= end; p++) pages.push(p);
  return pages;
}

export function PaginationBar({ info, page, onChange }: Props) {
  // prev / next salen directamente del header "info" de la API.
  const hasPrev = info.prev !== null;
  const hasNext = info.next !== null;
  const windowPages = buildWindow(page, info.pages);

  const btn =
    "min-w-9 rounded-md border border-zinc-700 px-3 py-1.5 text-sm " +
    "transition hover:border-emerald-500 hover:text-emerald-400 " +
    "disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-zinc-700 " +
    "disabled:hover:text-current";

  return (
    <nav className="flex flex-wrap items-center justify-center gap-2">
      <button className={btn} onClick={() => onChange(1)} disabled={!hasPrev}>
        « Primera
      </button>
      <button
        className={btn}
        onClick={() => onChange(page - 1)}
        disabled={!hasPrev}
      >
        Anterior
      </button>

      {windowPages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          aria-current={p === page ? "page" : undefined}
          className={
            p === page
              ? "min-w-9 rounded-md bg-emerald-500 px-3 py-1.5 text-sm font-semibold text-zinc-950"
              : btn
          }
        >
          {p}
        </button>
      ))}

      <button
        className={btn}
        onClick={() => onChange(page + 1)}
        disabled={!hasNext}
      >
        Siguiente
      </button>
      <button
        className={btn}
        onClick={() => onChange(info.pages)}
        disabled={!hasNext}
      >
        Última »
      </button>

      <span className="ml-2 w-full text-center text-xs text-zinc-500 sm:w-auto">
        Página {page} de {info.pages} · {info.count} personajes
      </span>
    </nav>
  );
}
