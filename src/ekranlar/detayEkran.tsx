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
import { irkGorselleriniGetir, irkAdiniDuzenle } from '../api/kopekApi';
import { useKayitliIrklar } from '../icerik/kayitliIrkIcerik';
import { RENKLER } from '../theme/renkler';
import { RootStackParamList } from '../types/breed';
type Props = NativeStackScreenProps<RootStackParamList, 'Detay'>;


export default function detayEkran({ route }: Props) {
    const { breed } = route.params;
    const { kayitliMi, toggleSaveBreed } = useKayitliIrklar();
    const [images, setImages] = useState<string[]>([]);
    const [loadingImages, setLoadingImages] = useState(true);
    const [imageError, setImageError] = useState<string | null>(null);
    const saved = isSaved(breed.name);
    const loadImages = async () => {
        try {
            setLoadingImages(true);
            setImageError(null);
            const urls = await irkGorselleriniGetir(breed.name);
            setImages(urls);
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Fotoðraflar yüklenemedi.';
            setImageError(message);
        } finally {
            setLoadingImages(false);
        }
    };
useEffect(() => {
    loadImages();
}, [breed.name]);
return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.heroCard}>
            <View style={styles.titleRow}>
                <View style={styles.titleTextGroup}>
                    <Text style={styles.heroEyebrow}>KÖPEK IRKI · R–Z</Text>
                    <Text style={styles.breedTitle}>{irkAdiniDuzenle(breed.name)}</Text>
                    <Text style={styles.breedMeta}>
                        Alt ýrk sayýsý: {breed.altIrk.length}
                    </Text>
                </View>
                <View style={styles.pawBadge}>
                    <Ionicons name="paw" size={26} color={RENKLER.accent} />
                </View>
            </View>
              </View>
        </View>
        <Pressable
          style={({ pressed }) => [
            styles.saveButton,
            saved ? styles.removeButton : styles.addButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => toggleSaveBreed(breed)}
        >
          <Ionicons
            name={saved ? 'bookmark' : 'bookmark-outline'}
            size={18}
            color={RENKLER.white}
          />
          <Text style={styles.saveButtonText}>
            {saved ? 'Kaydedilenlerden çýkar' : 'Kaydet'}
          </Text>
        </Pressable>
      </View >
        <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Alt Irklar</Text>
            {breed.subBreeds.length > 0 ? (
                <View style={styles.subBreedList}>
                    {breed.subBreeds.map((sub) => (
                        <View key={sub} style={styles.subBreedChip}>
                             <Text style={styles.subBreedChipText}>{irkAdiniDuzenle(sub)}</Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.emptySubText}>
            Bu ýrka ait alt ýrk bulunmamaktadýr.
          </Text>
        )}
      </View>
      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
               <Text style={styles.sectionTitleNoMargin}>Fotoðraflar (3 Rastgele)</Text>
          <Pressable
            onPress={loadImages}
            style={({ pressed }) => [styles.refreshChip, pressed && styles.buttonPressed]}
          >     
                    <Ionicons name="refresh" size={14} color={RENKLER.primary} />
                    <Text style={styles.refreshChipText}>Yenile</Text>
          </Pressable>
            </View>

            {loadingImages ? (
                <View style={styles.imageLoadingBox}>
                    <ActivityIndicator size="large" color={RENKLER.primary} />
                    <Text style={styles.loadingText}>Fotoðraflar getiriliyor...</Text>
                </View>
            ) : imageError ? (
                <View style={styles.imageLoadingBox}>
                    <Text style={styles.errorText}>{imageError}</Text>
                    <Pressable style={styles.retryButton} onPress={loadImages}>
                        <Text style={styles.retryButtonText}>Tekrar dene</Text>
                    </Pressable>
                </View>
            ) : (
                <View style={styles.galleryContainer}>
                    {images[0] && (
                        <Image
                            source={{ uri: images[0] }}
                            style={styles.featuredImage}
                            resizeMode="cover"
                        />
                    )}
                    {images.length > 1 && (
                        <View style={styles.secondaryImagesRow}>
                            {images.slice(1).map((url, index) => (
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
    </ScrollView >
  );
}
const styles = StyleSheet.create({})