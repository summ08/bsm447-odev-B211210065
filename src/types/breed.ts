/*
  BreedItem: API'den gelen her köpek ırkının adını (name),
  alt ırk dizisini (altIrklar) ve önizleme fotoğraf adresini tutar.
  MainTabParamList ve RootStackParamList, ekranlar arası geçiş ve
  route.params ile veri aktarımı tiplerini TypeScript'e bildirir.
*/
export interface BreedItem {
  name: string;
  altIrklar: string[];
  onizlemeUrl?: string;
}

export type MainTabParamList = {
  Liste: undefined;
  Kaydedilenler: undefined;
};

export type RootStackParamList = {
  MainTabs: undefined;
  Detay: { breed: BreedItem };
};