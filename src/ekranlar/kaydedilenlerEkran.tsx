import React from 'react'; import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import BreedCard from '../components/BreedCard';
import { useKayitliIrklar } from '../icerik/kayitliIrkIcerik';
import { renkler } from '../theme/renkler';
import { MainTabParamList, RootStackParamList } from '../types/breed';
type Props = CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, 'Kaydedilenler'>,
    NativeStackScreenProps<RootStackParamList>
>;
export default function KaydedilenlerScreen({ navigation }: Props) {
    const { kayitliIrklar, kayitYukleniyorMu } = useKayitliIrklar();
    if (kayitYukleniyorMu) {
        return (<View style={styles.centered}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.emptySubtitle}>Kaydedilenler yükleniyor...</Text>
        </View>);
        return (
            <View style={styles.container}>
                <View style={styles.summaryStrip}>
                    <View style={styles.summaryLeft}>
                        <Ionicons name="bookmark" size={15} color={COLORS.accent} />
                        <Text style={styles.summaryTitle}>Kayýtlý Köpek Irklarý</Text>
                    </View>
                    <View style={styles.countPill}>
                        <Text style={styles.countPillText}>{kayitliIrklar.length} kayýt</Text>
                    </View>
                </View>
                <FlatList
                    data={kayitliIrklar}
                    keyExtractor={(item) => item.name}
                    contentContainerStyle={
                        kayitliIrklar.length === 0 ? styles.emptyContainer : styles.listContent
                    }
                    renderItem={({ item }) => (
                        <BreedCard
                            breed={item}
                            variant="saved"
                            onPress={() => navigation.navigate('Detay', { breed: item })}
                        />
                    )}
                    ListEmptyComponent={
                        <View style={styles.centered}>
                            <View style={styles.emptyIconCircle}>
                                <Ionicons name="bookmark-outline" size={40} color={COLORS.primary} />
                            </View>
                            <Text style={styles.emptyTitle}>Henüz kaydedilmiþ ýrk yok</Text>
                            <Text style={styles.emptySubtitle}>
                                Liste sekmesinden bir köpek ýrký seçip Detay ekranýndan kaydedebilirsiniz.
                            </Text>
                        </View>
                    }
                />
            </View>
        );
    }
    }
const styles = StyleSheet.create({})