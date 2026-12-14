import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fetchPoliceShows } from '../api';
import { formatPremiered, formatRating, normalizeSearchText } from '../utils';

const PAGE_SIZE = 10;

export default function ListScreen({ navigation }) {
  const [shows, setShows] = useState([]);
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const isMountedRef = useRef(true);

  async function loadShows() {
    setLoading(true);
    setError(null);

    try {
      const result = await fetchPoliceShows();
      if (isMountedRef.current) {
        setShows(result);
      }
    } catch (err) {
      if (isMountedRef.current) {
        setError(err?.message || 'Diziler yüklenirken bir hata oluştu.');
      }
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    isMountedRef.current = true;
    loadShows();

    return () => {
      isMountedRef.current = false;
    };
  }, []);

  function handleSearchChange(text) {
    setQuery(text);
    setVisibleCount(PAGE_SIZE);
  }

  function handleLoadMore() {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  }

  const normalizedQuery = normalizeSearchText(query);
  const filteredShows = shows.filter((item) =>
    normalizeSearchText(item.name).includes(normalizedQuery)
  );

  const visibleShows = filteredShows.slice(0, visibleCount);
  const hasMore = visibleCount < filteredShows.length;

  function renderShowItem({ item }) {
    const posterUrl = item.image?.medium || item.image?.original || null;

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.78}
        accessibilityRole="button"
        accessibilityLabel={`${item.name} detayını aç`}
        onPress={() => navigation.navigate('Detail', { show: item })}
      >
        {posterUrl ? (
          <Image source={{ uri: posterUrl }} style={styles.poster} resizeMode="cover" />
        ) : (
          <View style={styles.posterPlaceholder}>
            <Ionicons name="film-outline" size={22} color="#64748B" />
            <Text style={styles.placeholderText}>Görsel Yok</Text>
          </View>
        )}

        <View style={styles.cardBody}>
          <Text style={styles.title} numberOfLines={2}>
            {item.name}
          </Text>
          <Text style={styles.meta}>Yayın: {formatPremiered(item.premiered)}</Text>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>{formatRating(item.rating)}</Text>
          </View>
        </View>

        <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
      </TouchableOpacity>
    );
  }

  function renderFooter() {
    if (filteredShows.length === 0) {
      return null;
    }

    if (hasMore) {
      return (
        <TouchableOpacity
          style={styles.moreButton}
          onPress={handleLoadMore}
          activeOpacity={0.8}
          accessibilityRole="button"
        >
          <Text style={styles.moreButtonText}>Daha fazla göster (+{PAGE_SIZE})</Text>
        </TouchableOpacity>
      );
    }

    return (
      <Text style={styles.footerInfo}>
        Gösterilen: {visibleShows.length} / {filteredShows.length} dizi
      </Text>
    );
  }

  if (loading) {
    return (
      <View style={styles.centerBox}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.statusText}>Diziler yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerBox}>
        <Ionicons name="cloud-offline-outline" size={40} color="#DC2626" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={loadShows}
          activeOpacity={0.8}
          accessibilityRole="button"
        >
          <Text style={styles.retryButtonText}>Tekrar dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchWrapper}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color="#64748B" />
          <TextInput
            style={styles.searchInput}
            placeholder="Dizi ara..."
            placeholderTextColor="#94A3B8"
            accessibilityLabel="Dizi ara"
            value={query}
            onChangeText={handleSearchChange}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
          />
        </View>
      </View>

      <FlatList
        data={visibleShows}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderShowItem}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={
          visibleShows.length === 0 ? styles.emptyListContent : styles.listContent
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="search-outline" size={32} color="#94A3B8" />
            <Text style={styles.emptyText}>Aramanıza uygun dizi bulunamadı.</Text>
          </View>
        }
        ListFooterComponent={renderFooter}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  searchWrapper: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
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
    gap: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  poster: {
    width: 64,
    height: 92,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
  },
  posterPlaceholder: {
    width: 64,
    height: 92,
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
    gap: 6,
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
  ratingBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#B45309',
  },
  moreButton: {
    marginTop: 6,
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  moreButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  footerInfo: {
    textAlign: 'center',
    fontSize: 13,
    color: '#64748B',
    paddingVertical: 10,
  },
  centerBox: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  statusText: {
    fontSize: 15,
    color: '#334155',
  },
  errorText: {
    fontSize: 15,
    color: '#B91C1C',
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 10,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  emptyBox: {
    alignItems: 'center',
    gap: 8,
  },
  emptyText: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
  },
});
