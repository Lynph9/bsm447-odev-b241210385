export function cleanHtml(html) {
  if (!html || typeof html !== 'string') {
    return 'Özet bilgisi bulunmuyor.';
  }

  const text = html
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

  return text || 'Özet bilgisi bulunmuyor.';
}

export function formatRating(rating) {
  if (rating && typeof rating.average === 'number') {
    return `★ ${rating.average.toFixed(1).replace('.', ',')}`;
  }

  return '★ Puan yok';
}

export function formatGenres(genres) {
  if (Array.isArray(genres) && genres.length > 0) {
    return genres.join(', ');
  }

  return 'Belirtilmemiş';
}

export function formatPremiered(premiered) {
  if (!premiered || typeof premiered !== 'string') {
    return 'Tarih belirtilmemiş';
  }

  const parts = premiered.split('-');
  if (parts.length === 3) {
    return `${parts[2]}.${parts[1]}.${parts[0]}`;
  }

  return premiered;
}

export function normalizeSearchText(text) {
  if (!text || typeof text !== 'string') {
    return '';
  }

  return text.trim().replace(/İ/g, 'i').toLowerCase();
}
