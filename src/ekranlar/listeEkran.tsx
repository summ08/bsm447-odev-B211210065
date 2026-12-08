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
import { renkler } from '../theme/renkler';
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
                <Ionicons name="alert-circle" size={40} color={COLORS.danger} />
            </View>
            <Text style={styles.errorText}>{error}</Text>
            <Pressable style={styles.retryButton} onPress={loadBreeds}>
                <Text style={styles.retryButtonText}>Tekrar dene</Text>
            </Pressable>
        </View>
    );
}
return (
    )
const styles = StyleSheet.create({})