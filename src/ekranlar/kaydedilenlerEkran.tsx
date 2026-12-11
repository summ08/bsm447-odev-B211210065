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
import { RENKLER } from '../theme/renkler';
import { MainTabParamList, RootStackParamList } from '../types/breed';
type Props = CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, 'Kaydedilenler'>,
    NativeStackScreenProps<RootStackParamList>
>;
export default function KaydedilenlerScreen({ navigation }: Props) {
    const { kayitliIrklar, kayitYukleniyorMu } = useKayitliIrklar();
    if (kayitYukleniyorMu) {
        return (<View style={styles.centered}>
            <ActivityIndicator size="large" color={RENKLER.primary} />
            <Text style={styles.emptySubtitle}>Kaydedilenler yükleniyor...</Text>
        </View>);
        return (
            <View style={styles.container}>
                <View style={styles.metaRow}>
                    <Text style={styles.metaLabel}>Kayýtlý köpek ýrklarý</Text>
                    <Text style={styles.metaCount}>{kayitliIrklar.length} kayýt</Text>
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
                                <Ionicons name="bookmark-outline" size={36} color={RENKLER.primary} />  </View>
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
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: const styles = StyleSheet.create({
            container: {
                flex: 1,
                backgroundColor: RENKLER.background,
            },
            metaRow: {
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingHorizontal: 18,
                paddingVertical: 10,
                borderBottomWidth: 1,
                borderBottomColor: RENKLER.border,
            },
            metaLabel: {
                fontSize: 13,
                fontWeight: '600',
                color: const styles = StyleSheet.create({
  container: {
    flex: 1,
                        backgroundColor: RENKLER.background,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderBottomWidth: 1,
      borderBottomColor: RENKLER.border,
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
  },.textSecondary,
            },
            metaCount: {
                fontSize: 13,
                fontWeight: '700',
                color: RENKLER.accentText,
            },.background,
    },
    metaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: RENKLER.border,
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
padding: 24,
  },
centered: {
    flex: 1,
        justifyContent: 'center',
            alignItems: 'center',
                padding: 24,
  },
emptyIconCircle: {
    width: 72,
        height: 72,
            borderRadius: 36,
        backgroundColor: RENKLER.primarySoft,
                    justifyContent: 'center',
                        alignItems: 'center',
  },
emptyTitle: {
    marginTop: 14,
        fontSize: 17,
            fontWeight: '700',
                color: RENKLER.textPrimary,
  },
emptySubtitle: {
    marginTop: 6,
        fontSize: 14,
        color: RENKLER.textSecondary,
                textAlign: 'center',
                    lineHeight: 20,
  },
});