# PolisFlix · BSM447 Dönem Ödevi

- **Öğrenci No:** B241210385
- **Konu ve Varyant:** K21 · Dizi Kâşifi (TVMaze) — Varyant b: `"police"` geçen diziler (`https://api.tvmaze.com/search/shows?q=police`)
- **Ek Kural:** 6 · 10'ar 10'ar gösterme (`PAGE_SIZE = 10`, listenin sonunda "Daha fazla göster" mekanizması)
- **Kalıcı Veri Yöntemi:** `@react-native-async-storage/async-storage` (`polisflix_saved_shows` anahtarı altında JSON dizi saklama)

## Özellikler

- **Diziler (Liste):** TVMaze API'sinden veriyi canlı çeker, `FlatList` ve `keyExtractor` ile poster, ad, yayın tarihi ve yıldızlı puan (`★ 7,6`) gösterir; büyük/küçük harfe duyarsız anlık arama ve 10'ar 10'ar sayfalama içerir.
- **Dizi Detayı:** Seçilen diziyi `route.params` ile alır; türler, dil, puan, yayın tarihi ve HTML etiketlerinden temizlenmiş özeti gösterir; `Kaydet / Kaydedilenlerden çıkar` düğmesiyle AsyncStorage'a yazar/siler.
- **Kaydedilenler:** Kaydedilen dizileri kalıcı olarak listeler, dokununca aynı Detay ekranını açar ve listeden doğrudan çıkarma imkânı sunar.

## Kurulum ve Çalıştırma

```bash
npm install
npx expo-doctor
npx expo start
```

APK üretimi (EAS preview):

```bash
eas build -p android --profile preview
```

## Ekran Görüntüleri

| 1. Liste Ekranı | 2. Detay Ekranı | 3. Kaydedilenler Ekranı |
|---|---|---|
| ![Liste Ekranı](screenshots/1-liste.png) | ![Detay Ekranı](screenshots/2-detay.png) | ![Kaydedilenler Ekranı](screenshots/3-kaydedilenler.png) |

## Bağlantılar

- **APK İndirme Bağlantısı:** https://expo.dev/artifacts/eas/KGUDix7ILxS2WLjATH9hVXBDkWjb0h6rxFrEVAWm2as.apk
- **EAS Build Sayfası:** https://expo.dev/accounts/lynph/projects/polisflix/builds/23ebf5fa-ce5f-4773-9e0b-e22b73d91d07
- **Ekran Kaydı:** https://drive.google.com/file/d/124rBZOQvKr190dYFBNXq_8gWKMfHpEJU/view?usp=sharing
