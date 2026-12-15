import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { irkAdiniDuzenle, irkOnizlemeGetir, rzIrklariniGetir } from '../api/kopekApi';
import BreedCard from '../components/BreedCard';
import { useKayitliIrklar } from '../icerik/kayitliIrkIcerik';
import { RENKLER } from '../theme/renkler';
import { BreedItem, MainTabParamList, RootStackParamList } from '../types/breed';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Liste'>,
  NativeStackScreenProps<RootStackParamList>
>;

type SiralamaYonu = 'asc' | 'desc';

export default function ListeEkran({ navigation }: Props) {
  const [irklar, setIrklar] = useState<BreedItem[]>([]);
  const [oneCikanIrkAdi, setOneCikanIrkAdi] = useState<string | null>(null);
  const [aramaMetni, setAramaMetni] = useState('');
  const [siralamaYonu, setSiralamaYonu] = useState<SiralamaYonu>('asc');
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState<string | null>(null);

  const { kayitliMi } = useKayitliIrklar();

  const irklariYukle = async () => {
    try {
      setYukleniyor(true);
      setHata(null);
      const veri = await rzIrklariniGetir();
      setIrklar(veri);

      if (veri.length > 0) {
        const rastgeleIndeks = Math.floor(Math.random() * veri.length);
        setOneCikanIrkAdi(veri[rastgeleIndeks].name);
      }

      setYukleniyor(false);

      // Liste görüntülendikten sonra her ırkın önizleme fotoğrafını arka planda yükle
      const sonuclar = await Promise.allSettled(
        veri.map(async (item) => ({
          name: item.name,
          url: await irkOnizlemeGetir(item.name),
        }))
      );

      const gorselHaritasi: Record<string, string> = {};
      sonuclar.forEach((sonuc) => {
        if (sonuc.status === 'fulfilled' && sonuc.value.url) {
          gorselHaritasi[sonuc.value.name] = sonuc.value.url;
        }
      });

      setIrklar((onceki) =>
        onceki.map((item) => ({
          ...item,
          onizlemeUrl: gorselHaritasi[item.name] ?? item.onizlemeUrl,
        }))
      );
    } catch (err) {
      const mesaj = err instanceof Error ? err.message : 'Veri yüklenirken hata oluştu.';
      setHata(mesaj);
      setYukleniyor(false);
    }
  };

  useEffect(() => {
    irklariYukle();
  }, []);

  const siralamayiDegistir = () => {
    setSiralamaYonu((onceki) => (onceki === 'asc' ? 'desc' : 'asc'));
  };

  const oneCikanIrk = useMemo(() => {
    if (!oneCikanIrkAdi) return undefined;
    return irklar.find((item) => item.name === oneCikanIrkAdi);
  }, [irklar, oneCikanIrkAdi]);

  const filtrelenmisVeSiralanmisIrklar = useMemo(() => {
    const kucukArama = aramaMetni.trim().toLowerCase();

    const suzulen = kucukArama
      ? irklar.filter((item) => item.name.toLowerCase().includes(kucukArama))
      : irklar;

    return [...suzulen].sort((a, b) =>
      siralamaYonu === 'asc'
        ? a.name.localeCompare(b.name, 'en')
        : b.name.localeCompare(a.name, 'en')
    );
  }, [irklar, aramaMetni, siralamaYonu]);

  if (yukleniyor) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={RENKLER.primary} />
        <Text style={styles.statusText}>Köpek ırkları yükleniyor...</Text>
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.centered}>
        <View style={styles.errorIconCircle}>
          <Ionicons name="alert-circle-outline" size={36} color={RENKLER.danger} />
        </View>
        <Text style={styles.errorText}>{hata}</Text>
        <Pressable style={styles.retryButton} onPress={irklariYukle}>
          <Text style={styles.retryButtonText}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }

  const oneCikaniGoster =
    aramaMetni.trim().length === 0 && oneCikanIrk && oneCikanIrk.onizlemeUrl;

  return (
    <View style={styles.container}>
      <View style={styles.topPanel}>
        <View style={styles.controlsRow}>
          <View style={styles.searchBox}>
            <Ionicons
              name="search"
              size={18}
              color={RENKLER.textSecondary}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Irk ara (R–Z)..."
              placeholderTextColor={RENKLER.textMuted}
              value={aramaMetni}
              onChangeText={setAramaMetni}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <Pressable
            style={({ pressed }) => [styles.sortButton, pressed && styles.sortButtonPressed]}
            onPress={siralamayiDegistir}
          >
            <Ionicons name="swap-vertical" size={16} color={RENKLER.white} />
            <Text style={styles.sortButtonText}>
              {siralamaYonu === 'asc' ? 'A → Z' : 'Z → A'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>R–Z ile başlayan ırklar</Text>
          <Text style={styles.metaCount}>
            {filtrelenmisVeSiralanmisIrklar.length} / {irklar.length}
          </Text>
        </View>
      </View>

      <FlatList
        data={filtrelenmisVeSiralanmisIrklar}
        keyExtractor={(item) => item.name}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          oneCikaniGoster ? (
            <Pressable
              style={({ pressed }) => [
                styles.featuredCard,
                pressed && styles.featuredCardPressed,
              ]}
              onPress={() => navigation.navigate('Detay', { breed: oneCikanIrk })}
            >
              <Image
                source={{ uri: oneCikanIrk.onizlemeUrl }}
                style={styles.featuredImage}
                resizeMode="cover"
              />
              <View style={styles.featuredInfo}>
                <Text style={styles.featuredEyebrow}>ÖNE ÇIKAN IRK</Text>
                <Text style={styles.featuredTitle}>
                  {irkAdiniDuzenle(oneCikanIrk.name)}
                </Text>
                <Text style={styles.featuredSub}>
                  {oneCikanIrk.altIrklar.length > 0
                    ? `${oneCikanIrk.altIrklar.length} alt ırk · Fotoğrafları gör`
                    : 'Fotoğrafları ve detayları gör'}
                </Text>
              </View>
              <Ionicons name="arrow-forward-circle" size={26} color={RENKLER.accent} />
            </Pressable>
          ) : undefined
        }
        renderItem={({ item }) => (
          <BreedCard
            breed={item}
            kayitli={kayitliMi(item.name)}
            onPress={() => navigation.navigate('Detay', { breed: item })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="search-outline" size={36} color={RENKLER.textMuted} />
            <Text style={styles.emptyText}>Aramanızla eşleşen ırk bulunamadı.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: RENKLER.background,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: RENKLER.background,
  },
  statusText: {
    marginTop: 12,
    fontSize: 15,
    fontWeight: '500',
    color: RENKLER.textSecondary,
  },
  errorIconCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: RENKLER.dangerSoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    marginTop: 14,
    fontSize: 15,
    color: RENKLER.danger,
    textAlign: 'center',
    fontWeight: '600',
  },
  retryButton: {
    marginTop: 16,
    backgroundColor: RENKLER.primary,
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 12,
  },
  retryButtonText: {
    color: RENKLER.white,
    fontWeight: '700',
    fontSize: 15,
  },
  topPanel: {
    backgroundColor: RENKLER.background,
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: RENKLER.border,
    gap: 10,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: RENKLER.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: RENKLER.border,
    paddingHorizontal: 12,
    height: 44,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: RENKLER.textPrimary,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: RENKLER.primary,
    paddingHorizontal: 14,
    height: 44,
    borderRadius: 12,
    gap: 6,
  },
  sortButtonPressed: {
    opacity: 0.85,
  },
  sortButtonText: {
    color: RENKLER.white,
    fontWeight: '700',
    fontSize: 14,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  metaLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: RENKLER.textSecondary,
  },
  metaCount: {
    fontSize: 13,
    fontWeight: '700',
    color: RENKLER.accentText,
  },
  listContent: {
    padding: 16,
    gap: 10,
  },
  featuredCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: RENKLER.accentSoft,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: RENKLER.border,
    padding: 12,
    marginBottom: 4,
    gap: 14,
  },
  featuredCardPressed: {
    opacity: 0.9,
  },
  featuredImage: {
    width: 82,
    height: 82,
    borderRadius: 14,
    backgroundColor: RENKLER.surfaceMuted,
  },
  featuredInfo: {
    flex: 1,
    gap: 3,
  },
  featuredEyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.7,
    color: RENKLER.accentText,
  },
  featuredTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: RENKLER.textPrimary,
  },
  featuredSub: {
    fontSize: 13,
    color: RENKLER.textSecondary,
    fontWeight: '500',
  },
  emptyBox: {
    paddingVertical: 48,
    alignItems: 'center',
    gap: 10,
  },
  emptyText: {
    fontSize: 15,
    color: RENKLER.textSecondary,
    fontWeight: '500',
  },
});