import { useCallback, useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { isShowSaved, removeShow, saveShow } from '../storage';
import { cleanHtml, formatGenres, formatPremiered, formatRating } from '../utils';

export default function DetailScreen({ route }) {
  const show = route.params?.show;
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (show?.id == null) {
        return undefined;
      }

      let active = true;
      isShowSaved(show.id).then((result) => {
        if (active) {
          setSaved(result);
        }
      });

      return () => {
        active = false;
      };
    }, [show?.id])
  );

  if (!show) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>Dizi bilgisi bulunamadı.</Text>
      </View>
    );
  }

  async function handleToggleSave() {
    if (busy) {
      return;
    }

    setBusy(true);
    try {
      if (saved) {
        await removeShow(show.id);
        setSaved(false);
      } else {
        await saveShow(show);
        setSaved(true);
      }
    } catch {
      Alert.alert('Hata', 'Kayıt işlemi sırasında bir sorun oluştu.');
    } finally {
      setBusy(false);
    }
  }

  const posterUrl = show.image?.medium || show.image?.original || null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.heroCard}>
        {posterUrl ? (
          <Image source={{ uri: posterUrl }} style={styles.poster} resizeMode="cover" />
        ) : (
          <View style={styles.posterPlaceholder}>
            <Ionicons name="film-outline" size={32} color="#64748B" />
            <Text style={styles.placeholderText}>Görsel Yok</Text>
          </View>
        )}

        <View style={styles.heroInfo}>
          <Text style={styles.title}>{show.name}</Text>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>{formatRating(show.rating)}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.actionButton, saved ? styles.removeButton : styles.saveButton]}
        onPress={handleToggleSave}
        disabled={busy}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityState={{ busy }}
      >
        <Ionicons
          name={saved ? 'bookmark' : 'bookmark-outline'}
          size={19}
          color="#FFFFFF"
        />
        <Text style={styles.actionButtonText}>
          {saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </TouchableOpacity>

      <View style={styles.infoCard}>
        <InfoRow label="Türler" value={formatGenres(show.genres)} />
        <View style={styles.divider} />
        <InfoRow label="Dil" value={show.language || 'Belirtilmemiş'} />
        <View style={styles.divider} />
        <InfoRow label="Puan" value={formatRating(show.rating)} />
        <View style={styles.divider} />
        <InfoRow label="Yayın Tarihi" value={formatPremiered(show.premiered)} />
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.sectionTitle}>Özet</Text>
        <Text style={styles.summaryText}>{cleanHtml(show.summary)}</Text>
      </View>
    </ScrollView>
  );
}

function InfoRow({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
    gap: 14,
  },
  heroCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    gap: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  poster: {
    width: 112,
    height: 160,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
  },
  posterPlaceholder: {
    width: 112,
    height: 160,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: 8,
  },
  placeholderText: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
  },
  heroInfo: {
    flex: 1,
    justifyContent: 'center',
    gap: 10,
  },
  title: {
    fontSize: 21,
    fontWeight: '700',
    color: '#0F172A',
  },
  ratingBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#B45309',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 10,
  },
  saveButton: {
    backgroundColor: '#2563EB',
  },
  removeButton: {
    backgroundColor: '#DC2626',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 11,
    gap: 12,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  infoValue: {
    flex: 1,
    textAlign: 'right',
    fontSize: 14,
    color: '#0F172A',
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    gap: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  summaryText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#334155',
  },
  emptyBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1F5F9',
    padding: 24,
  },
  emptyText: {
    fontSize: 15,
    color: '#64748B',
  },
});
