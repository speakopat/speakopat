# Battle School ve Android yayını

## Okul hub’ı
Battle School menüsünde öğretmen yeni okul açabilir. Okul sahibi diğer öğretmenlere tek kullanımlık davet kodu oluşturabilir. Her öğretmen kendi sınıflarını açar ve öğrenci davet kodu paylaşır. Öğrenci kaydı öğretmen onayı bekler. Öğretmen, onaylanan öğrenci için tek kullanımlık ebeveyn kodu oluşturabilir. Sınıf karşılaştırması okul içindeki onaylı öğrencilerin öğretmen puanlarının ortalamasını kullanır. Öğrenci hesapları diğer öğrencilerin görünen adlarını ve puanlarını görür. Gerçek soyadını yazmayın.

Battle School düellolarında beş soru bulunur. Her doğru cevap 10 puandır. Düello puanları öğretmenin grubuna yazılır. İki öğrenci aynı okulda olmalıdır. Kod bir saat geçerlidir. Android’de önce düello oluşturup yakın cihaz keşfini açın. Her iki cihazda görünen doğrulama kodunu karşılaştırıp bağlantıyı kabul edin. Yakın bağlantı yalnızca davet kodunu taşır. Oyun ve sıralamalar için internet gerekir. Google Play hizmetleri ve yakın cihaz izinleri gerekir.

## Video dökümleri
Öğretmen YouTube bağlantısıyla bir döküm kaydedebilir. Kendi veya izinli ses dosyası için tarayıcıda İngilizce Whisper modeliyle otomatik döküm seçeneği vardır. İlk kullanımda model ve çalışma dosyaları indirilir. Ses cihazda işlenir, yalnızca kaydedilen metin Firestore’a gönderilir. Model harici CDN ve Hugging Face üzerinden yüklenir. Dökümü kaydetmeden önce kontrol edin. Tarayıcı ve cihaz desteği değişebilir. YouTube bağlantısından ses çıkarılmaz. Resmî YouTube altyazı indirme API’si uygun yetki gerektirir.

## Firebase kurulumu
Mevcut Firebase projesinde Email/Password Authentication etkin olmalıdır. Yeni `firestore.rules` dosyasını önce emülatörde test edin, sonra Firebase Console üzerinden yayımlayın veya yetkili Firebase CLI ile `firebase deploy --only firestore:rules --project PROJE_ID` çalıştırın. Alternatif olarak GitHub Actions içindeki Publish Firestore rules iş akışını yetkili bir firebase-production ortamında çalıştırın. FIREBASE_SERVICE_ACCOUNT secret değerine yalnızca gerekli Firestore Rules yayın yetkilerine sahip hizmet hesabının JSON içeriğini girin. Web dağıtımı tek başına kuralları yayımlamaz. Eski sınıf hesapları ayrı kalır. Yeni öğretmenler eski global admin yetkisini almaz. Üretim öncesinde kayıt kötüye kullanımı, e-posta doğrulaması, veri saklama ve hesap silme süreçleri için sunucu tarafı kontrollerini tamamlayın.

## iPhone ve iPad
Safari’de https://speakopat.com adresini açın. Paylaş → Ana Ekrana Ekle → Ekle yolunu izleyin. Sitedeki altlıkta kurulum rehberi de bulunur. Ana ekran uygulaması bağımsız açılır. Bu yöntem App Store yayını gerektirmez. Yakın cihaz keşfi şimdilik yalnız Android uygulamasında çalışır.

## Android AAB
Node 22+, JDK 21 ve Android SDK 36 ile `npm ci`, ardından `npm run mobile:sync` çalıştırın. Android Studio’dan Signed App Bundle oluşturun. Alternatif olarak GitHub Actions içindeki Android Play bundle iş akışı AAB üretir. Upload key için PLAY_UPLOAD_KEY_BASE64, PLAY_STORE_PASSWORD, PLAY_KEY_PASSWORD ve PLAY_KEY_ALIAS repository secret değerlerini güvenli şekilde tanımlayın. Eksikse çıktı imzasızdır ve Play’e yüklenemez. Anahtarı Git’e eklemeyin. Sürüm güncellemelerinde versionCode değerini artırın.

Play Console kaydı tek seferlik 25 USD ücret gerektirir. Yeni kişisel hesaplarda en az 12 testçinin 14 gün kesintisiz kapalı teste katılması ve üretim erişimine başvuru gerekebilir. Play App Signing, mağaza görselleri, hedef kitle, içerik derecelendirmesi, Data safety ve gizlilik politikası hazırlanmalıdır. Hesap açılabilen uygulamalarda uygulama içi ve web üzerinden hesap silme yolu gerekir. Bu projede üretim için hesap silme ve veri temizleme servisi henüz tamamlanmadı. Bunları ve çocuklara yönelik aile politikalarını tamamlamadan mağazaya göndermeyin. Fiziksel iki Android cihazda keşif, izin reddi ve düello akışını test edin.

Resmî kaynaklar

- https://support.google.com/googleplay/android-developer/answer/6112435
- https://support.google.com/googleplay/android-developer/answer/14151465
- https://developer.android.com/google/play/requirements/target-sdk
- https://support.google.com/googleplay/android-developer/answer/10144311
- https://support.google.com/googleplay/android-developer/answer/9893335
- https://developers.google.com/nearby/connections/android/get-started
- https://developers.google.com/youtube/data/reference/rest/v3/captions/download

## Sosyal bağlantılar
Altlık Instagram için @speakopat ve YouTube için @speakopat adreslerini kullanır. YouTube kanal adresi doğrulanmalıdır. Bağlantılar `www/social-footer.js` içindedir.
