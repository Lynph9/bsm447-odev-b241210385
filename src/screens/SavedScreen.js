import { useCallback, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { getSavedShows, removeShow } from '../storage';
import { formatPremiered, formatRating } from '../utils';

export default function SavedScreen({ navigation }) {
  const [savedShows, setSavedShows] = useState([]);
  const [removingId, setRemovingId] = useState(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      getSavedShows().then((list) => {
        if (active) {
          setSavedShows(list);
        }
      });

      return () => {
        active = false;
      };
    }, [])
  );

  async function handleRemove(showId) {
    if (removingId === showId) {
      return;
    }

    setRemovingId(showId);
    try {
      const updated = await removeShow(showId);
      setSavedShows(updated);
    } catch {
      Alert.alert('Hata', 'Kayıt silinirken bir sorun oluştu.');
    } finally {
      setRemovingId(null);
    }
  }

  function renderSavedItem({ item }) {
    const posterUrl = item.image?.medium || item.image?.original || null;

    return (
      <View style={styles.card}>
        <TouchableOpacity
          style={styles.cardMain}
          activeOpacity={0.78}
          accessibilityRole="button"
          accessibilityLabel={`${item.name} detayını aç`}
          onPress={() => navigation.navigate('Detail', { show: item })}
        >
          {posterUrl ? (
            <Image source={{ uri: posterUrl }} style={styles.poster} resizeMode="cover" />
          ) : (
            <View style={styles.posterPlaceholder}>
              <Ionicons name="film-outline" size={20} color="#64748B" />
              <Text style={styles.placeholderText}>Görsel Yok</Text>
            </View>
          )}

          <View style={styles.cardBody}>
            <Text style={styles.title} numberOfLines={2}>
              {item.name}
            </Text>
            <Text style={styles.meta}>Yayın: {formatPremiered(item.premiered)}</Text>
            <Text style={styles.ratingText}>{formatRating(item.rating)}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.removeButton}
          activeOpacity={0.75}
          disabled={removingId === item.id}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          accessibilityRole="button"
          accessibilityLabel={`${item.name} dizisini kaydedilenlerden çıkar`}
          onPress={() => handleRemove(item.id)}
        >
          <Text style={styles.removeButtonText}>Çıkar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={savedShows}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderSavedItem}
        contentContainerStyle={
          savedShows.length === 0 ? styles.emptyListContent : styles.listContent
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="bookmark-outline" size={44} color="#94A3B8" />
            <Text style={styles.emptyTitle}>Henüz kaydedilmiş dizi yok.</Text>
            <Text style={styles.emptySubtext}>
              Diziler sekmesinden bir dizi seçip kaydedebilirsiniz.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  listContent: {
    padding: 14,
    gap: 10,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 10,
    gap: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  poster: {
    width: 58,
    height: 84,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
  },
  posterPlaceholder: {
    width: 58,
    height: 84,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
    gap: 4,
  },
  placeholderText: {
    fontSize: 10,
    color: '#64748B',
    textAlign: 'center',
  },
  cardBody: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  meta: {
    fontSize: 13,
    color: '#475569',
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#B45309',
  },
  removeButton: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  removeButtonText: {
    color: '#B91C1C',
    fontSize: 13,
    fontWeight: '600',
  },
  emptyBox: {
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },
});
