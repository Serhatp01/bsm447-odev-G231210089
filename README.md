# BSM447 Mobil Uygulama Geliştirme - Dönem Ödevi

- **Öğrenci Numarası:** G231210089
- **Konu ve Varyant:** K04 Üniversite Rehberi — b) Almanya üniversiteleri
- **Ek Kural:** 5. Yükleniyor ve hata ekranı
- **Kalıcı Veri Yöntemi:** AsyncStorage (`@react-native-async-storage/async-storage`)
- **Veri Kaynağı:** Hipo Universities API (`alpha_two_code === "DE"` filtresi)

## Uygulama Özellikleri

- **Üniversiteler Ekranı:** Almanya'daki üniversitelerin `FlatList` ile performanslı listelenmesi ve büyük/küçük harfe duyarsız anlık arama (`TextInput`).
- **Yükleniyor ve Hata Yönetimi (Ek Kural 5):** Veri çekilirken `ActivityIndicator` gösterimi, bağlantı veya zaman aşımı hatalarında kullanıcı dostu hata ekranı ve **Tekrar dene** düğmesi.
- **Detay Ekranı:** Üniversite adı, ülke bilgisi, alan adı, harici tarayıcıda web sitesini açma (`Linking`) ve tercih listesine kaydetme / çıkarma.
- **Tercih Listem Ekranı:** `AsyncStorage` ile telefon hafızasında kalıcı olarak saklanan üniversitelerin sıra numaralı (`1.`, `2.`, `3.`) listesi ve detay ekranına geçiş.

## Bağlantılar

- **Android APK İndirme Bağlantısı:** [EAS Build / APK İndir](https://expo.dev/accounts/serhatp01/projects/AlmanyaUniversiteRehberi/builds/a5a2a7bf-14aa-42f4-b33b-950a424f7e52)
- **Uygulama Tanıtım Videosu (1 Dakika):** [Ekran Kaydını İzle](https://drive.google.com/file/d/1DIAmtr0gsG9-32u77S0bI0WdrJjCA9o9/view?usp=drive_link)

## Ekran Görüntüleri

| Üniversiteler Listesi | Üniversite Detayı | Tercih Listem |
| :---: | :---: | :---: |
| ![Liste](ekran_goruntuleri/1_liste.jpeg) | ![Detay](ekran_goruntuleri/2_detay.jpeg) | ![Tercih Listem](ekran_goruntuleri/3_tercih-listem.jpeg) |

## Kurulum ve Çalıştırma

```bash
npm install
npx expo start