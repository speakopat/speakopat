# Optional cloud translation

The default remains the local lesson dictionary and the browser's on-device translator. Google Translate and DeepL can be selected in Dictionary, the word notebook and quiz translation panels. Without a configured endpoint, the selected provider offers an external web link. Text is sent only after the user explicitly opens that link or requests cloud translation.

For inline cloud translation, an administrator must provision the optional Firebase function. This requires the Firebase Blaze plan and may incur charges. No billing plan, API, secret or function is enabled by this repository change.

1. Enable Cloud Translation API for the Firebase project and create a restricted Google API key. Obtain a DeepL API key from a DeepL API account.
2. In the project root run `npm ci --prefix functions`, then `firebase functions:secrets:set DEEPL_API_KEY --project speakopat` and `firebase functions:secrets:set GOOGLE_TRANSLATE_API_KEY --project speakopat`. Enter keys at the prompts. Never commit keys.
3. With billing and permissions explicitly approved, run `firebase deploy --only functions:translate --project speakopat`. Put the returned HTTPS URL in `www/translation-config.js` and publish the website.
4. Only signed-in, approved school or legacy users can use the endpoint. The function limits requests to 2,000 characters, 12 requests per minute and 20,000 characters per user per UTC day, with a shared 100,000-character daily ceiling. Set billing alerts and provider quotas as well.

The API accepts English, Italian and Turkish. Source text is sent to the chosen provider. Cloud usage and external links have separate provider terms.
