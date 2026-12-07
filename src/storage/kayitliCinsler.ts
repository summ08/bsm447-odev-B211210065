import AsyncStorage from '@react-native-async-storage/async-storage';
import { BreedItem } from '../types/breed';

const KAY›TL›_›RK_ANAHTAR› = '@bsm447_k33_kayitli_irklar';

export async function kayitliIrklariYukle(): Promise<BreedItem[]> {
	const ham = await AsyncStorage.getItem(KAY›TL›_›RK_ANAHTAR›);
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
export async function kaliciKayitli›rklar(breeds: BreedItem[]): Promise<void> {
	await AsyncStorage.setItem(KAY›TL›_›RK_ANAHTAR›, JSON.stringify(breeds));
}
