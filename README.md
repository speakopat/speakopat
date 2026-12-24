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
- **Play → Speaking games** üzerinden konuşma düellosu, eleme turnuvası, takım yarışı ve Yasak Kelimeler başlatılabilir. Öğretmen süreyi ve konuşma puanlarını yönetir. Yasak Kelimeler'de yasak kelime ve doğru tahmin puanları öğretmen tarafından işaretlenir.
- Eleme turnuvası bay geçen oyuncuları sonraki turlara taşır. Konuşma turnuvasında eşitlikte öğretmen son yanıtın galibini seçer.

Yeni soruların bir bölümü mevcut soruların bağlam, sözcük ve görev değişimleriyle, trivia sorularının bir bölümü ise birden fazla bilgiyi eşleştirme yoluyla üretilir. Havuzdaki 400 soru, 400 bağımsız ve elle yazılmış bilgi anlamına gelmez. Sınıf oyunları aynı ekranda çalışır ve yerel tarayıcı belleğine kaydedilir. Cihazlar arası eşleştirme içermez.

Windows ve mobil uygulamaların mevcut yapılandırması barındırılan siteyi açar. Güncellemelerin bu uygulamalarda görünmesi için `www/` içeriğinin mevcut yayın iş akışıyla dağıtılması gerekir. Bu kaynak paketi herhangi bir canlı ortama yayımlanmamıştır.

Practice ekranındaki **Practice multiple topics** bölümünde konuları veya tüm üniteyi işaretleyip 10, 20, 30 ya da 50 soruluk karma test başlatabilirsiniz. Seçimler cihazda saklanır.


## Classopat and classroom games

Open **Play → Classopat** or **Teacher → Classopat**. The class dashboard includes
individual and team points, undo, attendance, random selection, groups with
separation rules, seating, a class goal, timers, a microphone noise meter,
daily directions, think–pair–share, local music, reports, and class stories.
Local boards are stored in the browser. Teachers can load an existing school
class, import approved students, and save the board to Firestore. A revision
check prevents overwriting another device's saved board.

Teachers can create a school class and share its join code. Family accounts
are created from the Aileler tab with an email and a temporary password.
Share that password securely. Families can see their child's explicitly shared
report, class stories, and their private teacher conversation. Class stories
and family reports are published explicitly.

The Game Studio offers local board games, LP Duel, and grammar, skills, and
speaking card battles. Live PIN games also offer LP and card modes. Speaking
card responses are assessed by the teacher in the room.

## Firebase deployment

GitHub Pages publishes the website. Firestore rules are deployed separately.
With a Firebase account authorized for the project, run

    firebase login
    firebase deploy --only firestore:rules --project speakopat

The rules enable profile pictures, school class creation, class boards,
stories, and private family accounts. Back up and review any production
rules that differ from this repository before deploying.

## Validation

    npm run test:features
    npm run test:browser

The browser smoke test uses Chrome. Set CHROME_PATH if Chrome is installed
elsewhere. For the standalone Firestore rules smoke test, set
FIRESTORE_EMULATOR_JAR to the official Firestore emulator JAR and run

    npm run test:rules

Java must be installed. The test starts an isolated local demo project.

## Trivia sources

See THIRD_PARTY_NOTICES.md for attribution and licenses. Additional open
question banks are in English. Italian retains the existing bilingual curated
banks.
