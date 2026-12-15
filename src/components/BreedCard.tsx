import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { irkAdiniDuzenle } from '../api/kopekApi';
import { RENKLER } from '../theme/renkler';
import { BreedItem } from '../types/breed';

interface BreedCardProps {
  breed: BreedItem;
  onPress: () => void;
  kayitli?: boolean;
  gorunum?: 'liste' | 'kaydedilen';
}

export default function BreedCard({
  breed,
  onPress,
  kayitli = false,
  gorunum = 'liste',
}: BreedCardProps) {
  const altIrkVarMi = breed.altIrklar.length > 0;

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
    >
      {breed.onizlemeUrl ? (
        <Image
          source={{ uri: breed.onizlemeUrl }}
          style={styles.onizlemeGorsel}
          resizeMode="cover"
        />
      ) : (
        <View
          style={[
            styles.avatar,
            gorunum === 'kaydedilen' ? styles.avatarSaved : styles.avatarList,
          ]}
        >
          {gorunum === 'kaydedilen' ? (
            <Ionicons name="bookmark" size={20} color={RENKLER.accent} />
          ) : (
            <Text style={styles.avatarText}>
              {breed.name.charAt(0).toUpperCase()}
            </Text>
          )}
        </View>
      )}

      <View style={styles.cardBody}>
        <Text style={styles.irkAdi}>{irkAdiniDuzenle(breed.name)}</Text>
        <Text
          style={[
            styles.altIrkMetin,
            altIrkVarMi && styles.altIrkMetinAktif,
          ]}
        >
          {altIrkVarMi
            ? `${breed.altIrklar.length} alt ırk`
            : 'Alt ırk yok (0)'}
        </Text>
      </View>

      <View style={styles.cardRight}>
        {gorunum === 'liste' && kayitli && (
          <View style={styles.savedDot}>
            <Ionicons name="bookmark" size={14} color={RENKLER.accent} />
          </View>
        )}
        <Ionicons name="chevron-forward" size={18} color={RENKLER.textMuted} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: RENKLER.surface,
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: RENKLER.border,
    shadowColor: RENKLER.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  cardPressed: {
    backgroundColor: RENKLER.surfaceMuted,
  },
  onizlemeGorsel: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: RENKLER.surfaceMuted,
    marginRight: 14,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarList: {
    backgroundColor: RENKLER.primarySoft,
  },
  avatarSaved: {
    backgroundColor: RENKLER.accentSoft,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: RENKLER.primary,
  },
  cardBody: {
    flex: 1,
    gap: 3,
  },
  irkAdi: {
    fontSize: 16,
    fontWeight: '700',
    color: RENKLER.textPrimary,
  },
  altIrkMetin: {
    fontSize: 13,
    color: RENKLER.textSecondary,
  },
  altIrkMetinAktif: {
    color: RENKLER.accentText,
    fontWeight: '600',
  },
  cardRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  savedDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: RENKLER.accentSoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
});