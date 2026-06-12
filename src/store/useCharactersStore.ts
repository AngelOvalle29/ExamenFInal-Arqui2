import { create } from "zustand";
import type { Character, PageInfo } from "../types";
import { fetchCharacters } from "../api/rickAndMorty";

interface CharactersState {
  characters: Character[];
  info: PageInfo | null;
  page: number;
  loading: boolean;
  error: string | null;
  loadPage: (page: number) => Promise<void>;
}

export const useCharactersStore = create<CharactersState>((set) => ({
  characters: [],
  info: null,
  page: 1,
  loading: false,
  error: null,

  // Carga la página indicada y guarda el header "info" para la paginación.
  // Por defecto la app arranca en la página 1 (ver App.tsx).
  loadPage: async (page) => {
    set({ loading: true, error: null });
    try {
      const data = await fetchCharacters(page);
      set({
        characters: data.results,
        info: data.info,
        page,
        loading: false,
      });
    } catch (err) {
      set({
        loading: false,
        error:
          err instanceof Error
            ? err.message
            : "No se pudieron cargar los personajes.",
      });
    }
  },
}));
