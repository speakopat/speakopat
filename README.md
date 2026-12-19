# Speakopat English

Learn English with Speakopat: grammar lessons (Turkish explanations), practice, speaking and writing wheels, daily goals, class rankings, moderated class chat, live class games, and video & song activities.

- Website: https://speakopat.github.io/speakopat/ (built from `www/` by the **Website** workflow)
- Apps: run the **Apps** workflow (Actions tab → Apps → Run workflow). It builds an Android APK, a Windows installer and an unsigned iPhone/iPad IPA, and attaches them to the `latest` release.
- Data: Firebase project `speakopat`. Security rules are in `firestore.rules` (paste them in Firebase console → Firestore → Rules). Rule tests: `npm run test:rules` (needs firebase-tools).

The iOS file is unsigned. To install it on iPhone/iPad it must be signed with an Apple Developer account (TestFlight or App Store), or sideloaded with a tool like AltStore.


## Soru havuzları ve sınıf oyunları

Yerel önizleme için Node.js kurulu bir ortamda proje kökünde `npm run serve` çalıştırın ve terminalde gösterilen adresi açın. Ek paket kurulumu gerekmez. `npm run test:features` yeni havuzları ve oyun akışlarını test eder.

- **Practice** bölümünde her dilbilgisi konusu için 400 yeni soru havuzu bulunur. Ünite testleri ilgili konuların havuzlarından hazırlanır. Sorular 10'arlı sunulur ve aynı cihazda yakın tekrarlar önlenir.
- **Speaking wheel** sorusunun altında **Generate similar questions** ile aynı konuya bağlı ek sorular gösterilir.
- **Trivia talk** içinde film, dizi, video oyunları, spor, futbol, edebiyat ve gençlere yönelik trivia ayrı seçilebilir.
- **Play → Speaking games** üzerinden konuşma düellosu, eleme turnuvası, takım yarışı ve Taboo başlatılabilir. Öğretmen süreyi ve konuşma puanlarını yönetir. Taboo'da yasak kelime ve doğru tahmin puanları öğretmen tarafından işaretlenir.
- Eleme turnuvası bay geçen oyuncuları sonraki turlara taşır. Konuşma turnuvasında eşitlikte öğretmen son yanıtın galibini seçer.

Yeni soruların bir bölümü mevcut soruların bağlam, sözcük ve görev değişimleriyle, trivia sorularının bir bölümü ise birden fazla bilgiyi eşleştirme yoluyla üretilir. Havuzdaki 400 soru, 400 bağımsız ve elle yazılmış bilgi anlamına gelmez. Sınıf oyunları aynı ekranda çalışır ve yerel tarayıcı belleğine kaydedilir. Cihazlar arası eşleştirme içermez.

Windows ve mobil uygulamaların mevcut yapılandırması barındırılan siteyi açar. Güncellemelerin bu uygulamalarda görünmesi için `www/` içeriğinin mevcut yayın iş akışıyla dağıtılması gerekir. Bu kaynak paketi herhangi bir canlı ortama yayımlanmamıştır.

Practice ekranındaki **Practice multiple topics** bölümünde konuları veya tüm üniteyi işaretleyip 10, 20, 30 ya da 50 soruluk karma test başlatabilirsiniz. Seçimler cihazda saklanır.
