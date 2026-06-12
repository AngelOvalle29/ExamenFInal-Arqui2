import type {
  CharactersResponse,
  EpisodeDetail,
  LocationDetail,
} from "../types";

const BASE_URL = "https://rickandmortyapi.com/api";

// Helper genérico: lanza si la respuesta no es 2xx para que el store
// pueda mostrar el estado de error.
async function getJSON<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`La API respondió ${res.status} en ${url}`);
  }
  return (await res.json()) as T;
}

// Trae una página concreta de personajes. La paginación se hace por
// número de página, tal como la consigna lo pide ("ir a una página nueva").
export function fetchCharacters(page: number): Promise<CharactersResponse> {
  return getJSON<CharactersResponse>(`${BASE_URL}/character?page=${page}`);
}

// origin / location vienen como { name, url }. Si hay url, pedimos el
// detalle completo de la ubicación para mostrarlo dentro del modal.
export function fetchLocationByUrl(url: string): Promise<LocationDetail> {
  return getJSON<LocationDetail>(url);
}

// El campo "episode" es un array de URLs. Extraemos los IDs y los pedimos
// en un solo request por lote (/episode/1,2,3) en lugar de N llamadas.
export function fetchEpisodesByUrls(urls: string[]): Promise<EpisodeDetail[]> {
  const ids = urls
    .map((u) => u.split("/").pop())
    .filter((id): id is string => Boolean(id));

  if (ids.length === 0) return Promise.resolve([]);

  // Cuando es un solo episodio la API devuelve un objeto; con varios, un array.
  return getJSON<EpisodeDetail | EpisodeDetail[]>(
    `${BASE_URL}/episode/${ids.join(",")}`,
  ).then((data) => (Array.isArray(data) ? data : [data]));
}
