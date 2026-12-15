import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { irkAdiniDuzenle, irkGorselleriniGetir } from '../api/kopekApi';
import { useKayitliIrklar } from '../icerik/kayitliIrkIcerik';
import { RENKLER } from '../theme/renkler';
import { RootStackParamList } from '../types/breed';

type Props = NativeStackScreenProps<RootStackParamList, 'Detay'>;

export default function DetayEkran({ route }: Props) {
  const { breed } = route.params;
  const { kayitliMi, toggleKayitliIrk } = useKayitliIrklar();

  const [gorseller, setGorseller] = useState<string[]>([]);
  const [gorselYukleniyor, setGorselYukleniyor] = useState(true);
  const [gorselHata, setGorselHata] = useState<string | null>(null);

  const kayitli = kayitliMi(breed.name);

  const gorselleriYukle = async () => {
    try {
      setGorselYukleniyor(true);
      setGorselHata(null);
      const urller = await irkGorselleriniGetir(breed.name);
      setGorseller(urller);
    } catch (err) {
      const mesaj = err instanceof Error ? err.message : 'Fotoğraflar yüklenemedi.';
      setGorselHata(mesaj);
    } finally {
      setGorselYukleniyor(false);
    }
  };

  useEffect(() => {
    gorselleriYukle();
  }, [breed.name]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.heroCard}>
        <View style={styles.titleRow}>
          <View style={styles.titleTextGroup}>
            <Text style={styles.heroEyebrow}>KÖPEK IRKI · R–Z</Text>
            <Text style={styles.breedTitle}>{irkAdiniDuzenle(breed.name)}</Text>
            <Text style={styles.breedMeta}>
              Alt ırk sayısı: {breed.altIrklar.length}
            </Text>
          </View>

          <View style={styles.pawBadge}>
            <Ionicons name="paw" size={26} color={RENKLER.accent} />
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.saveButton,
            kayitli ? styles.removeButton : styles.addButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => toggleKayitliIrk(breed)}
        >
          <Ionicons
            name={kayitli ? 'bookmark' : 'bookmark-outline'}
            size={18}
            color={RENKLER.white}
          />
          <Text style={styles.saveButtonText}>
            {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Alt Irklar</Text>
        {breed.altIrklar.length > 0 ? (
          <View style={styles.subBreedList}>
            {breed.altIrklar.map((altIrk) => (
              <View key={altIrk} style={styles.subBreedChip}>
                <Text style={styles.subBreedChipText}>{irkAdiniDuzenle(altIrk)}</Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.emptySubText}>
            Bu ırka ait alt ırk bulunmamaktadır.
          </Text>
        )}
      </View>

      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitleNoMargin}>Fotoğraflar (3 Rastgele)</Text>
          <Pressable
            onPress={gorselleriYukle}
            style={({ pressed }) => [styles.refreshChip, pressed && styles.buttonPressed]}
          >
            <Ionicons name="refresh" size={14} color={RENKLER.primary} />
            <Text style={styles.refreshChipText}>Yenile</Text>
          </Pressable>
        </View>

        {gorselYukleniyor ? (
          <View style={styles.imageLoadingBox}>
            <ActivityIndicator size="large" color={RENKLER.primary} />
            <Text style={styles.loadingText}>Fotoğraflar getiriliyor...</Text>
          </View>
        ) : gorselHata ? (
          <View style={styles.imageLoadingBox}>
            <Text style={styles.errorText}>{gorselHata}</Text>
            <Pressable style={styles.retryButton} onPress={gorselleriYukle}>
              <Text style={styles.retryButtonText}>Tekrar dene</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.galleryContainer}>
            {gorseller[0] && (
              <Image
                source={{ uri: gorseller[0] }}
                style={styles.featuredImage}
                resizeMode="cover"
              />
            )}
            {gorseller.length > 1 && (
              <View style={styles.secondaryImagesRow}>
                {gorseller.slice(1).map((url, index) => (
                  <Image
                    key={`${url}-${index}`}
                    source={{ uri: url }}
                    style={styles.secondaryImage}
                    resizeMode="cover"
                  />
                ))}
              </View>
            )}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: RENKLER.background,
  },
  content: {
    padding: 16,
    gap: 14,
  },
  heroCard: {
    backgroundColor: RENKLER.surface,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: RENKLER.border,
    gap: 16,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleTextGroup: {
    flex: 1,
    gap: 4,
  },
  heroEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: RENKLER.accentText,
  },
  breedTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: RENKLER.textPrimary,
  },
  breedMeta: {
    fontSize: 14,
    fontWeight: '500',
    color: RENKLER.textSecondary,
  },
  pawBadge: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: RENKLER.accentSoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 12,
    gap: 8,
  },
  addButton: {
    backgroundColor: RENKLER.accent,
  },
  removeButton: {
    backgroundColor: RENKLER.danger,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  saveButtonText: {
    color: RENKLER.white,
    fontSize: 15,
    fontWeight: '700',
  },
  sectionCard: {
    backgroundColor: RENKLER.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: RENKLER.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: RENKLER.textPrimary,
    marginBottom: 10,
  },
  sectionTitleNoMargin: {
    fontSize: 16,
    fontWeight: '700',
    color: RENKLER.textPrimary,
  },
  subBreedList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  subBreedChip: {
    backgroundColor: RENKLER.surfaceMuted,
    borderWidth: 1,
    borderColor: RENKLER.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  subBreedChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: RENKLER.primary,
  },
  emptySubText: {
    fontSize: 14,
    color: RENKLER.textSecondary,
  },
  refreshChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: RENKLER.surfaceMuted,
    borderWidth: 1,
    borderColor: RENKLER.border,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 10,
    gap: 5,
  },
  refreshChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: RENKLER.primary,
  },
  imageLoadingBox: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: RENKLER.textSecondary,
  },
  errorText: {
    fontSize: 14,
    color: RENKLER.danger,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 12,
    backgroundColor: RENKLER.primary,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10,
  },
  retryButtonText: {
    color: RENKLER.white,
    fontWeight: '700',
  },
  galleryContainer: {
    gap: 10,
  },
  featuredImage: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    backgroundColor: RENKLER.surfaceMuted,
  },
  secondaryImagesRow: {
    flexDirection: 'row',
    gap: 10,
  },
  secondaryImage: {
    flex: 1,
    height: 150,
    borderRadius: 12,
    backgroundColor: RENKLER.surfaceMuted,
  },
});