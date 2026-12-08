import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { irkAdiniDuzenle } from '../api/kopekApi';
import { renkler } from '../theme/renkler';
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
        {variant === 'saved' ? (
          <Ionicons name="bookmark" size={20} color={COLORS.accent} />
        ) : (
          <Text style={styles.avatarText}>
            {breed.name.charAt(0).toUpperCase()}
          </Text>
        )}
      </View>

      <View style={styles.cardBody}>
        <Text style={styles.breedName}>{formatBreedName(breed.name)}</Text>
        <View style={styles.badgeRow}>
          <View
            style={[
              styles.subBreedBadge,
              hasSubBreeds ? styles.subBreedBadgeActive : styles.subBreedBadgeEmpty,
            ]}
          >
            <Text
              style={[
                styles.subBreedBadgeText,
                hasSubBreeds
                  ? styles.subBreedBadgeTextActive
                  : styles.subBreedBadgeTextEmpty,
              ]}
            >
              {hasSubBreeds
                ? `${breed.subBreeds.length} alt ırk`
                : 'Alt ırk yok (0)'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.cardRight}>
        {variant === 'list' && isSaved && (
          <View style={styles.savedBadge}>
            <Ionicons name="bookmark" size={16} color={COLORS.accent} />
          </View>
        )}
        <Ionicons name="chevron-forward" size={20} color={COLORS.primary} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardPressed: {
    backgroundColor: COLORS.surfaceMuted,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarList: {
    backgroundColor: COLORS.primarySoft,
  },
  avatarSaved: {
    backgroundColor: COLORS.accentSoft,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.primary,
  },
  cardBody: {
    flex: 1,
    gap: 6,
  },
  breedName: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subBreedBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  subBreedBadgeActive: {
    backgroundColor: COLORS.accentSoft,
  },
  subBreedBadgeEmpty: {
    backgroundColor: COLORS.surfaceMuted,
  },
  subBreedBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  subBreedBadgeTextActive: {
    color: COLORS.accentText,
  },
  subBreedBadgeTextEmpty: {
    color: COLORS.textSecondary,
  },
  cardRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  savedBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.accentSoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
