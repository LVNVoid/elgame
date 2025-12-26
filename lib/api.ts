import { API_BASE_URL } from './constants';
import { 
  CrocResponse, 
  DatabaseInfo, 
  GameDetailResponse, 
  PlatformsResponse, 
  RegionsResponse, 
  SearchParams, 
  SearchResults 
} from './types';

async function fetchCrocApi<T>(endpoint: string, method: 'GET' | 'POST' = 'GET', body?: unknown): Promise<CrocResponse<T>> {
  const headers = {
    'Content-Type': 'application/json',
  };

  const config: RequestInit = {
    method,
    headers,
    cache: 'no-store',
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, config);

    if (!res.ok) {
      throw new Error(`API Error: ${res.statusText}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error(`Failed to fetch ${endpoint}:`, error);
    throw error;
  }
}

export const api = {
  getInfo: () => fetchCrocApi<DatabaseInfo>('/info'),
  
  getPlatforms: () => fetchCrocApi<PlatformsResponse>('/platforms'),
  
  getRegions: () => fetchCrocApi<RegionsResponse>('/regions'),
  
  searchGames: (params: SearchParams) => 
    fetchCrocApi<SearchResults>('/search', 'POST', params),
    
  getGameBySlug: (slug: string) => 
    fetchCrocApi<GameDetailResponse>('/entry', 'POST', { slug }),
    
  getRandomGame: () => fetchCrocApi<GameDetailResponse>('/entry/random'),
};
