
/*
BreedItem: Apýden gelen her gir ýrkýn adýný(name) ve alt ýrk dizisini(sunBreeds)tutar
MainParamaList ve rootstackparamlist detay ekranýna route. params ile breed nesnesi göndereceðmizi typescripte bildirir
*/

export interface BreedItem {
    name: string;
    subBreeds: string[];

}
export type MainTabParamList = {
    Liste: undefined;
    Kaydedilenler: undefined;

};
export type RootStackParamList = {
    MainTabs: undefined;
    Detay: { breed: BreedItem };

};