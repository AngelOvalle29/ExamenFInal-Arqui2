// Tipos del contrato de la API pública de Rick and Morty.
// Solo modelamos lo que la UI realmente usa.

export interface ResourceRef {
  name: string;
  url: string; // puede venir vacío ("") cuando el origen/ubicación es "unknown"
}

export interface Character {
  id: number;
  name: string;
  status: "Alive" | "Dead" | "unknown";
  species: string;
  type: string;
  gender: string;
  origin: ResourceRef;
  location: ResourceRef;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

// El encabezado "info" que la consigna pide usar para paginar.
export interface PageInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface CharactersResponse {
  info: PageInfo;
  results: Character[];
}

// Detalle de una ubicación (origin / location) al abrir su modal.
export interface LocationDetail {
  id: number;
  name: string;
  type: string;
  dimension: string;
  residents: string[];
  created: string;
}

// Detalle de un episodio al abrir el modal de episodios.
export interface EpisodeDetail {
  id: number;
  name: string;
  air_date: string;
  episode: string; // ej. "S01E01"
  created: string;
}
