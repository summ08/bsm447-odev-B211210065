import AsyncStorage from '@react-native-async-storage/async-storage';
import { BreedItem } from '../types/breed';

const KAYITLI_IRK_ANAHTARI = '@bsm447_k33_kayitli_irklar';

export async function kayitliIrklariYukle(): Promise<BreedItem[]> {
  const ham = await AsyncStorage.getItem(KAYITLI_IRK_ANAHTARI);
  if (!ham) {
    return [];
  }

  try {
    const parcalanmis = JSON.parse(ham);
    return Array.isArray(parcalanmis) ? parcalanmis : [];
  } catch {
    return [];
  }
}

export async function kaliciKayitliIrklar(irklar: BreedItem[]): Promise<void> {
  await AsyncStorage.setItem(KAYITLI_IRK_ANAHTARI, JSON.stringify(irklar));
}