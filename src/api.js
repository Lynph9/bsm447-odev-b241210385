export const API_URL = 'https://api.tvmaze.com/search/shows?q=police';
const REQUEST_TIMEOUT_MS = 10000;

export async function fetchPoliceShows() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(API_URL, { signal: controller.signal });

    if (!response.ok) {
      throw new Error(`Sunucu hatası (${response.status})`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      return [];
    }

    return data.map((item) => item.show).filter(Boolean);
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new Error('İstek zaman aşımına uğradı. Lütfen tekrar deneyin.');
    }
    if (err instanceof Error && err.message.startsWith('Sunucu hatası')) {
      throw err;
    }
    throw new Error('İnternet bağlantısı kurulamadı. Bağlantınızı kontrol edin.');
  } finally {
    clearTimeout(timeoutId);
  }
}
