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
 * Dog CEO API'sinden tüm ırkları çeker ve varyant d (R–Z ile başlayanlar) için süzer.
 */
export async function rzIrklariniGetir(): Promise<BreedItem[]> {
  const response = await fetch(IRK_LISTESI_URL);
  if (!response.ok) {
    throw new Error(`API hatası: ${response.status}`);
  }

  const data: IrkListesiYaniti = await response.json();
  if (data.status !== 'success' || !data.message) {
    throw new Error('Beklenmeyen API yanıtı');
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
 * Liste kartları için seçilen köpek ırkına ait 1 önizleme fotoğrafı çeker.
 */
export async function irkOnizlemeGetir(irkAdi: string): Promise<string | undefined> {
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
 * Seçilen köpek ırkı için 3 rastgele fotoğraf URL'si döndürür.
 */
export async function irkGorselleriniGetir(irkAdi: string): Promise<string[]> {
  const url = `${IRK_GORSELLERI_TABAN_URL}/${encodeURIComponent(irkAdi)}/images/random/3`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Görseller yüklenemedi: ${response.status}`);
  }

  const data: IrkGorselleriYaniti = await response.json();
  if (data.status !== 'success' || !Array.isArray(data.message)) {
    throw new Error('Görsel yanıtı geçersiz');
  }

  return data.message;
}

/**
 * Irk veya alt ırk adının baş harfini büyütür.
 */
export function irkAdiniDuzenle(ad: string): string {
  if (!ad) return '';
  return ad.charAt(0).toUpperCase() + ad.slice(1);
}