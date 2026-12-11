import { BreedItem } from '../types/breed';
const IRK_LISTESI_URL = 'https://dog.ceo/api/breeds/list/all';
const IRK_GORSELLERI_TABAN_URL = 'https://dog.ceo/api/breed';
interface IrkListesiYaniti {
    message: Record<string, string[]>;
    status: string;
}
interface IrkGorselleriYaniti {
    message: string[];
    status: string;
}
interface TekliIrkGorselYaniti {
    message: string;
    status: string;
}
/**
 * Dog CEO API'sinden tüm ýrklarý çeker ve varyant d (R–Z ile baþlayanlar) için süzer.
 */
export async function rzIrklariniGetir(): Promise<BreedItem[]> {
    const response = await fetch(IRK_LISTESI_URL);
    if (!response.ok) {
        throw new Error(`API hatasý: ${response.status}`);
    }
    const data: IrkListesiYaniti = await response.json();
    if (data.status !== 'success' || !data.message) {throw new Error('Beklenmeyen API yanýtý');
  }
const rzPattern = /^[r-z]/i;
return Object.keys(data.message)
    .filter((irkAdi) => rzPattern.test(irkAdi))
    .map((irkAdi) => ({
        name: irkAdi,
        altIrklar: Array.isArray(data.message[irkAdi]) ? data.message[irkAdi] : [],
    }));
}
/**
 * Liste kartlarý için seçilen köpek ýrkýna ait 1 önizleme fotoðrafý çeker.
 */
export async function fetchBreedThumbnail(breedName: string): Promise<string | undefined> {
    try {
        const url = `${IRK_GORSELLERI_TABAN_URL}/${encodeURIComponent(irkAdi)}/images/random`;
        const response = await fetch(url);
        if (!response.ok) {
            return undefined;
        }
        const data: TekliIrkGorselYaniti = await response.json();
        return data.status === 'success' && typeof data.message === 'string'
            ? data.message
            : undefined;
    } catch {
        return undefined;
    }
}
/**
 * Seçilen köpek ýrký için 3 rastgele fotoðraf URL'si döndürür.
 */
export async function irkGorselleriniGetir(irkAdi: string): Promise<string[]> {
    const url = `${IRK_GORSELLERI_TABAN_URL}/${encodeURIComponent(irkAdi)}/images/random/3`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Görseller yüklenemedi: ${response.status}`);
    }
    const data: IrkGorselleriYaniti = await response.json();
    if (data.status !== 'success' || !Array.isArray(data.message)) {
        throw new Error('Görsel yanýtý geçersiz');
    }
    return data.message;
}
/**
 * Irk veya alt ýrk adýnýn baþ harfini büyütür.
 */
export function irkAdiniDuzenle(name: string): string {
    if (!name) return '';
    return name.charAt(0).toUpperCase() + name.slice(1);
}