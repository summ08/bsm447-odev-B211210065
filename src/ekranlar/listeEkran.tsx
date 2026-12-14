import React, { useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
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
import { rzIrklariniGetir } from '../api/kopekApi';
import BreedCard from '../components/BreedCard';
import { useKayitliIrklar } from '../icerik/kayitliIrkIcerik';
import { RENKLER } from '../theme/renkler';
import { BreedItem, MainTabParamList, RootStackParamList } from '../types/breed';
import { kayitliIrklar, kayitliIrklariYukle } from '../storage/kayitliCinsler';


type Props = CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, 'Liste'>,
    NativeStackScreenProps<RootStackParamList>
    >;

type SortOrder = 'asc' | 'desc';

export default function listeEkran(
    { navigation }: Props) {

    const [irklar, setIrklar] = useState<BreedItem[]>([]);
    const [aramaMetni, setAramaMetni] = useState('');
    const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const { kayitliMi } = useKayitliIrklar();
    const irklariYukle = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await rzIrklariniGetir();
            setIrklar(data);
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Veri yüklenirken hata oluþtu.';
            setError(message);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        kayitliIrklariYukle();
    }, []);
};
const filtrelenmisVeSiralanmisIrklar = useMemo(() => {
    const normalizedQuery = aramaMetni.trim().toLowerCase();
    const filtered = normalizedQuery
        ? irklar.filter((item) => item.name.toLowerCase().includes(normalizedQuery))
        : irklar;
    return [...filtered].sort((a, b) =>
        sortOrder === 'asc'
            ? a.name.localeCompare(b.name, 'en')
            : b.name.localeCompare(a.name, 'en')
    );
}, [irklar, aramaMetni, sortOrder]);
if (loading) {
    return (
        <View style={styles.centered}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.statusText}>Köpek ýrklarý yükleniyor...</Text>
        </View>
    );
}
if (error) {
    return (
        <View style={styles.centered}>
            <View style={styles.errorIconCircle}>
                <Ionicons name="alert-circle-outline" size={36} color={RENKLER.danger} /> </View>
            <Text style={styles.errorText}>{error}</Text>
            <Pressable style={styles.retryButton} onPress={loadBreeds}>
                <Text style={styles.retryButtonText}>Tekrar dene</Text>
            </Pressable>
        </View>
    );
}
return ({ filteredAndSortedBreeds.length } / { breeds.length }
          </Text >
        </View >
      </View >
    <FlatList
        data={filteredAndSortedBreeds}
        keyExtractor={(item) => item.name}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
            showFeaturedHeader ? (
                <Pressable
                    style={({ pressed }) => [
                        styles.featuredCard,
                        pressed && styles.featuredCardPressed,
                    ]}
                    onPress={() => navigation.navigate('Detay', { breed: featuredBreed })}
                >
                    <Image
                        source={{ uri: featuredBreed.thumbnailUrl }}
                        style={styles.featuredImage}
                        resizeMode="cover"
                    />
                    <View style={styles.featuredInfo}>
                        <Text style={styles.featuredEyebrow}>ÖNE ÇIKAN IRK</Text>
                        <Text style={styles.featuredTitle}>
                            {formatBreedName(featuredBreed.name)}
                        </Text>
                        <Text style={styles.featuredSub}>
                            {featuredBreed.subBreeds.length > 0
                                ? `${featuredBreed.subBreeds.length} alt ýrk · Fotoðraflarý gör`
                                : 'Fotoðraflarý ve detaylarý gör'}
                        </Text>
                    </View>
                    <Ionicons name="arrow-forward-circle" size={26} color={RENKLER.accent} />
                </Pressable>
            ) : undefined
        }
        renderItem={({ item }) => (
            <BreedCard
                breed={item}
                isSaved={isSaved(item.name)}
                onPress={() => navigation.navigate('Detay', { breed: item })}
            />
        )}
        ListEmptyComponent={
            <View style={styles.emptyBox}>
                <Ionicons name="search-outline" size={36} color={RENKLER.textMuted} />
                <Text style={styles.emptyText}>Aramanýzla eþleþen ýrk bulunamadý.</Text>
            </View>
        }
    />
    </View >
    );
}
const styles = StyleSheet.create({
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
    },})