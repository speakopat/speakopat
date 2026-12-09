# Speakopat English

Learn English with Speakopat: grammar lessons (Turkish explanations), practice, speaking and writing wheels, daily goals, class rankings, moderated class chat, live class games, and video & song activities.

- Website: https://speakopat.github.io/speakopat/ (built from `www/` by the **Website** workflow)
- Apps: run the **Apps** workflow (Actions tab → Apps → Run workflow). It builds an Android APK, a Windows installer and an unsigned iPhone/iPad IPA, and attaches them to the `latest` release.
- Data: Firebase project `speakopat`. Security rules are in `firestore.rules` (paste them in Firebase console → Firestore → Rules). Rule tests: `npm run test:rules` (needs firebase-tools).

The iOS file is unsigned. To install it on iPhone/iPad it must be signed with an Apple Developer account (TestFlight or App Store), or sideloaded with a tool like AltStore.
