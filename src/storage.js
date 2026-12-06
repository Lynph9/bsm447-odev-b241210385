import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'polisflix_saved_shows';

export async function getSavedShows() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function isShowSaved(showId) {
  const list = await getSavedShows();
  return list.some((item) => item.id === showId);
}

export async function saveShow(show) {
  if (!show || show.id == null) {
    return [];
  }

  const list = await getSavedShows();
  if (list.some((item) => item.id === show.id)) {
    return list;
  }

  const updated = [show, ...list];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export async function removeShow(showId) {
  const list = await getSavedShows();
  const updated = list.filter((item) => item.id !== showId);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}
