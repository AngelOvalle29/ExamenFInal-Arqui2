import type { Character } from "../types";
import type { ModalRequest } from "./DetailModal";
import { StatusBadge } from "./StatusBadge";

interface Props {
  characters: Character[];
  onOpenModal: (request: ModalRequest) => void;
}

// Botoncito reutilizable para los sub-objetos clicables.
const linkBtn =
  "rounded-md px-2 py-1 text-left text-sm text-emerald-400 underline-offset-2 " +
  "transition hover:bg-emerald-500/10 hover:underline";

export function CharacterTable({ characters, onOpenModal }: Props) {
  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-800">
      <table className="w-full border-collapse text-left">
        <thead className="bg-zinc-900/80 text-xs uppercase tracking-wide text-zinc-400">
          <tr>
            <th className="px-4 py-3">Imagen</th>
            <th className="px-4 py-3">ID</th>
            <th className="px-4 py-3">Nombre</th>
            <th className="px-4 py-3">Estado</th>
            <th className="px-4 py-3">Especie</th>
            <th className="px-4 py-3">Género</th>
            <th className="px-4 py-3">Origen</th>
            <th className="px-4 py-3">Ubicación</th>
            <th className="px-4 py-3">Episodios</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800 text-sm text-zinc-200">
          {characters.map((c) => (
            <tr key={c.id} className="transition hover:bg-zinc-900/50">
              <td className="px-4 py-3">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className="h-12 w-12 rounded-full object-cover ring-1 ring-zinc-700"
                />
              </td>
              <td className="px-4 py-3 text-zinc-500">{c.id}</td>
              <td className="px-4 py-3 font-medium text-zinc-100">{c.name}</td>
              <td className="px-4 py-3">
                <StatusBadge status={c.status} />
              </td>
              <td className="px-4 py-3">{c.species}</td>
              <td className="px-4 py-3">{c.gender}</td>

              {/* Sub-objeto "origin" → modal con el detalle de la ubicación */}
              <td className="px-4 py-3">
                <button
                  className={linkBtn}
                  onClick={() =>
                    onOpenModal({
                      kind: "location",
                      title: "Origen",
                      subtitle: `${c.name} · origin`,
                      ref: c.origin,
                    })
                  }
                >
                  {c.origin.name}
                </button>
              </td>

              {/* Sub-objeto "location" → modal con el detalle de la ubicación */}
              <td className="px-4 py-3">
                <button
                  className={linkBtn}
                  onClick={() =>
                    onOpenModal({
                      kind: "location",
                      title: "Ubicación actual",
                      subtitle: `${c.name} · location`,
                      ref: c.location,
                    })
                  }
                >
                  {c.location.name}
                </button>
              </td>

              {/* Sub-objeto "episode" (array) → modal con la lista de episodios */}
              <td className="px-4 py-3">
                <button
                  className={linkBtn}
                  onClick={() =>
                    onOpenModal({
                      kind: "episodes",
                      title: "Episodios",
                      subtitle: `${c.name} · ${c.episode.length} episodios`,
                      urls: c.episode,
                    })
                  }
                >
                  Ver {c.episode.length}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
