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
import { fetchRZBreeds } from '../api/dogApi';
import BreedCard from '../components/BreedCard';
import { useSavedBreeds } from '../context/SavedBreedsContext';
import { COLORS } from '../theme/colors';
import { BreedItem, MainTabParamList, RootStackParamList } from '../types/breed';

export default function listeEkran(
    { navigation }: Props) {

}
return (
    )