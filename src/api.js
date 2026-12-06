export const API_URL = 'https://api.tvmaze.com/search/shows?q=police';

export async function fetchPoliceShows() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Sunucu hatası (${response.status})`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    return [];
  }

  return data.map((item) => item.show).filter(Boolean);
}
