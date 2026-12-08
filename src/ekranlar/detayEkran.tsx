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
import { renkler } from '../theme/renkler';
import { RootStackParamList } from '../types/breed';
type Props = NativeStackScreenProps<RootStackParamList, 'Detay'>;


export default function detayEkran({ route }: Props) { }
return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.heroCard}>
            <View style={styles.titleRow}>
                <View style={styles.titleTextGroup}>
                    <View style={styles.heroTag}>
        )
const styles = StyleSheet.create({})