import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { irkAdiniDuzenle } from '../api/kopekApi';
import { RENKLER } from '../theme/renkler';
import { BreedItem } from '../types/breed';

interface BreedCardProps {
  breed: BreedItem;
  onPress: () => void;
  isSaved?: boolean;
  variant?: 'list' | 'saved';
}

export default function BreedCard({
  breed,
  onPress,
  isSaved = false,
  variant = 'list',
}: BreedCardProps) {
    const hasSubBreeds = breed.altIrklar.length > 0;

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
    >
      <View
        style={[
          styles.avatar,
          variant === 'saved' ? styles.avatarSaved : styles.avatarList,
        ]}
      >
              {variant === 'saved' ? (<Ionicons name="bookmark" size={19} color={RENKLER.accent} /> ) : (
          <Text style={styles.avatarText}>
            {breed.name.charAt(0).toUpperCase()}
          </Text>
        )}
      </View>

          <View style={styles.cardBody}>
              <Text style={styles.irkAdi}>{irkAdiniDuzenle(breed.name)}</Text>
              <Text
                  style={[
                      styles.subBreedText,
                      hasSubBreeds && styles.subBreedTextActive,
                  ]}
              >
                  {hasSubBreeds
                      ? `${breed.altIrklar.length} alt ırk`
                      : 'Alt ırk yok (0)'}
              </Text>
      </View>

      <View style={styles.cardRight}>
        {variant === 'list' && isSaved && (
                  <View style={styles.savedDot}>
                      <Ionicons name="bookmark" size={14} color={RENKLER.accent} /></View>
        )}
              <Ionicons name="chevron-forward" size={18} color={RENKLER.textMuted} /> </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
        backgroundColor: RENKLER.surface,
        paddingHorizontal: 14,
        paddingVertical: 13,
        borderRadius: 14,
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
  avatar: {
      width: 44,
      height: 44,
      borderRadius: 12,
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
      fontSize: 18,
      fontWeight: '700',
      color: RENKLER.primary,
  },
  cardBody: {
    flex: 1,
    gap: 2,
  },
    breedName: {
        fontSize: 16,
        fontWeight: '700',
        color: RENKLER.textPrimary,
  },
    subBreedText: {
        fontSize: 13,
        color: RENKLER.textSecondary,
  },
 
    subBreedTextActive: {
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
