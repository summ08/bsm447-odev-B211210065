# BSM447 Mobil Uygulama Geliştirme · Dönem Ödevi

- **Öğrenci No:** B211210065
- **Uygulama Adı:** Köpek Irkları R-Z
- **Konu:** K33 · Köpek Irkları ([Dog CEO API](https://dog.ceo/api/breeds/list/all))
- **Varyant:** d · R–Z ile başlayan ırklar
- **Ek Kural:** 2 · A→Z / Z→A sıralama (Düğme sırayı değiştirir; düğmenin yazısı o anki sırayı gösterir)
- **Navigasyon:** React Navigation (`Bottom Tab Navigator` + `Stack Navigator`, `route.params`)
- **Kalıcı Veri Yöntemi:** `@react-native-async-storage/async-storage` (`AsyncStorage`)

## Ekranlar

1. **Liste (`listeEkran.tsx`)**: Dog CEO API'sinden köpek ırklarını `fetch` + `useEffect` ile çeker, `R–Z` harfleriyle başlayanları süzer, `FlatList` (`keyExtractor`: ırk adı) ile önizleme fotoğrafları ve alt ırk sayısıyla listeler. Üstteki `TextInput` ile büyük/küçük harfe duyarsız arama ve `A → Z / Z → A` sıralama düğmesi içerir.
2. **Detay (`detayEkran.tsx`)**: Seçilen ırkı `route.params` üzerinden alır. `breed/{ırk}/images/random/3` adresinden 3 rastgele fotoğraf çeker, alt ırkları listeler ve **Kaydet / Kaydedilenlerden çıkar** düğmesiyle kalıcı listeye ekler/çıkarır.
3. **Kaydedilenler (`kaydedilenlerEkran.tsx`)**: `AsyncStorage` üzerinde saklanan köpek ırklarını gösterir; uygulama kapatılıp açıldığında veriler korunur.

## Ekran Görüntüleri

| Liste Ekranı | Detay Ekranı | Kaydedilenler Ekranı |
| :---: | :---: | :---: |
| ![Liste Ekranı](screenshots/liste.jpeg) | ![Detay Ekranı](screenshots/detay.jpeg) | ![Kaydedilenler Ekranı](screenshots/kaydedilenler.jpeg) |

## APK ve Ekran Kaydı Bağlantıları

- **APK Build / İndirme Sayfası (`eas build -p android --profile preview`):** [EAS Build (36a828fb-375f-4a11-afd4-47a30c36b357)](https://expo.dev/accounts/sumeyyeustun/projects/bsm447-odev-b211210065/builds/36a828fb-375f-4a11-afd4-47a30c36b357)
- **Ekran Kaydı (3 ekranı gösteren):** [Uygulama Ekran Kaydı (MP4)](screenshots/ekran-kaydi.mp4)

## Kurulum ve Çalıştırma

```bash
npm install
npx expo start
```
