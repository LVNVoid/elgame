export interface CrocResponse<T> {
  info: Record<string, unknown>;
  data: T;
}

export interface Platform {
  brand: string;
  name: string;
}

export interface Region {
  [key: string]: string;
}

export interface Link {
  name: string;
  type: string;
  format: string;
  url: string;
  filename: string;
  host: string;
  size: number;
  size_str: string;
  source_url: string;
}

export interface Game {
  slug: string;
  rom_id: string | null;
  title: string;
  platform: string;
  boxart_url: string;
  regions: string[];
  links: Link[];
}

export interface SearchResults {
  results: Game[];
  current_results: number;
  total_results: number;
  current_page: number;
  total_pages: number;
}

export interface DatabaseInfo {
  total_entries: number;
}

export interface PlatformsResponse {
  platforms: Record<string, Platform>;
}

export interface RegionsResponse {
  regions: Record<string, string>;
}

export interface GameDetailResponse {
  entry: Game;
}

export interface SearchParams {
  search_key?: string;
  platforms?: string[];
  regions?: string[];
  rom_id?: string;
  max_results?: number;
  page?: number;
}
