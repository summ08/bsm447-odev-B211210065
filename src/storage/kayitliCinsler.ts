import AsyncStorage from '@react-native-async-storage/async-storage';
import { BreedItem } from '../types/breed';

const KAYÝTLÝ_ÝRK_ANAHTARÝ = '@bsm447_k33_kayitli_irklar';

export async function kayitliIrklarýYükle(): Promise<BreedItem[]> {
	const ham = await AsyncStorage.getItem(KAYÝTLÝ_ÝRK_ANAHTARÝ);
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
export async function kaliciKayitliÝrklar(breeds: BreedItem[]): Promise<void> {
	await AsyncStorage.setItem(KAYÝTLÝ_ÝRK_ANAHTARÝ, JSON.stringify(breeds));
}
