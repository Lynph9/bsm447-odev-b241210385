import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'polisflix_saved_shows';

function isValidShow(item) {
  return Boolean(item && item.id != null);
}

function sameId(a, b) {
  return String(a) === String(b);
}

export async function getSavedShows() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isValidShow) : [];
  } catch {
    return [];
  }
}

export async function isShowSaved(showId) {
  if (showId == null) {
    return false;
  }

  const list = await getSavedShows();
  return list.some((item) => sameId(item.id, showId));
}

export async function saveShow(show) {
  const list = await getSavedShows();
  if (!isValidShow(show)) {
    return list;
  }

  if (list.some((item) => sameId(item.id, show.id))) {
    return list;
  }

  const updated = [show, ...list];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export async function removeShow(showId) {
  const list = await getSavedShows();
  if (showId == null) {
    return list;
  }

  const updated = list.filter((item) => !sameId(item.id, showId));
  if (updated.length === list.length) {
    return list;
  }

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}
