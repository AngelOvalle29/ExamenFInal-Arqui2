import { useEffect, useState } from "react";
import { useCharactersStore } from "./store/useCharactersStore";
import { CharacterTable } from "./components/CharacterTable";
import { PaginationBar } from "./components/PaginationBar";
import { DetailModal, type ModalRequest } from "./components/DetailModal";

export default function App() {
  const { characters, info, page, loading, error, loadPage } =
    useCharactersStore();
  const [modal, setModal] = useState<ModalRequest | null>(null);

  // Consumo inicial de la página 1, como pide la consigna.
  useEffect(() => {
    loadPage(1);
  }, [loadPage]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <header className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Mesoquick · UI Clientes
          </p>
          <h1 className="mt-1 text-3xl font-bold">Personajes · Rick and Morty</h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            Consumo de la API pública con paginación basada en el encabezado{" "}
            <code className="rounded bg-zinc-800 px-1.5 py-0.5">info</code>.
            Cada sub-objeto (origen, ubicación y episodios) abre un modal con su
            detalle.
          </p>
        </header>

        {error && (
          <div className="mb-6 rounded-lg border border-rose-800 bg-rose-950/40 px-4 py-3 text-sm text-rose-300">
            {error}{" "}
            <button
              className="ml-2 underline"
              onClick={() => loadPage(page)}
            >
              Reintentar
            </button>
          </div>
        )}

        {loading && (
          <p className="py-16 text-center text-zinc-400">
            Cargando personajes…
          </p>
        )}

        {!loading && !error && (
          <>
            <CharacterTable characters={characters} onOpenModal={setModal} />
            {info && (
              <div className="mt-6">
                <PaginationBar
                  info={info}
                  page={page}
                  onChange={(p) => {
                    loadPage(p);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                />
              </div>
            )}
          </>
        )}
      </div>

      {modal && (
        <DetailModal request={modal} onClose={() => setModal(null)} />
      )}
    </div>
  );
}
