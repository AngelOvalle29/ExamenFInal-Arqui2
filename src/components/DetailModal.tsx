import { useEffect, useState } from "react";
import type { EpisodeDetail, LocationDetail, ResourceRef } from "../types";
import { fetchEpisodesByUrls, fetchLocationByUrl } from "../api/rickAndMorty";

// Describe qué sub-objeto se va a mostrar dentro del modal.
export type ModalRequest =
  | { kind: "location"; title: string; subtitle: string; ref: ResourceRef }
  | { kind: "episodes"; title: string; subtitle: string; urls: string[] };

interface Props {
  request: ModalRequest;
  onClose: () => void;
}

export function DetailModal({ request, onClose }: Props) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<LocationDetail | null>(null);
  const [episodes, setEpisodes] = useState<EpisodeDetail[]>([]);

  // Cerrar con Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Cada vez que cambia el sub-objeto seleccionado, traemos su contenido.
  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        if (request.kind === "location") {
          // Cuando el origen/ubicación es "unknown" la API manda url vacío.
          if (!request.ref.url) {
            if (!cancelled) setLocation(null);
          } else {
            const data = await fetchLocationByUrl(request.ref.url);
            if (!cancelled) setLocation(data);
          }
        } else {
          const data = await fetchEpisodesByUrls(request.urls);
          if (!cancelled) setEpisodes(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "No se pudo cargar el detalle.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [request]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl border border-zinc-700 bg-zinc-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-4 border-b border-zinc-800 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-zinc-100">
              {request.title}
            </h2>
            <p className="text-xs text-zinc-500">{request.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-md px-2 py-1 text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-100"
            aria-label="Cerrar"
          >
            ✕
          </button>
        </header>

        <div className="px-6 py-5">
          {loading && <p className="text-sm text-zinc-400">Cargando…</p>}

          {!loading && error && (
            <p className="text-sm text-rose-400">{error}</p>
          )}

          {/* Detalle de origin / location */}
          {!loading && !error && request.kind === "location" && (
            location ? (
              <dl className="grid grid-cols-3 gap-y-3 text-sm">
                <Field label="Nombre" value={location.name} />
                <Field label="Tipo" value={location.type} />
                <Field label="Dimensión" value={location.dimension} />
                <Field
                  label="Residentes"
                  value={`${location.residents.length}`}
                />
              </dl>
            ) : (
              <p className="text-sm text-zinc-400">
                Este sub-objeto es <code>unknown</code>: la API no expone una
                ubicación con datos asociados.
              </p>
            )
          )}

          {/* Detalle del array de episodios */}
          {!loading && !error && request.kind === "episodes" && (
            <ul className="space-y-2">
              {episodes.map((ep) => (
                <li
                  key={ep.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-zinc-800 px-3 py-2 text-sm"
                >
                  <span className="font-medium text-zinc-100">{ep.name}</span>
                  <span className="shrink-0 text-xs text-zinc-400">
                    {ep.episode} · {ep.air_date}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <>
      <dt className="col-span-1 text-zinc-500">{label}</dt>
      <dd className="col-span-2 text-zinc-100">{value || "—"}</dd>
    </>
  );
}
