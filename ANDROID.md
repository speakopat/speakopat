# Speakopat Android

The Android project uses Capacitor 8 and bundles the files in www.
Its application ID is app.speakopat.english and its target SDK is 36.
The web version continues to run at https://speakopat.com.

## Build locally

1. Install Android Studio 2025.2.1 or newer, Android SDK Platform 36,
   Android SDK Build-Tools and Platform-Tools. Use JDK 21 for Gradle.
2. Install Node.js 22 or newer and run npm ci in the project folder.
3. Run npm run mobile:sync after changing web files or plugins.
4. Run npm run android:open to open Android Studio, or
   npm run android:debug on Windows to build a debug APK.
5. Test login, live games, microphone recording, speech recognition,
   notification sounds and offline startup on a physical device.

The debug APK is normally generated at
android/app/build/outputs/apk/debug/app-debug.apk.
Firebase class features and speech services may require a network connection.
The app uses the existing Firebase project. The Android app stores its web
assets locally, and the web deployment remains independent.

## Google Play

Use Android Studio's signed App Bundle workflow for a release AAB.
Keep the signing keystore and passwords outside Git. Before submission,
prepare the store listing, privacy policy and Data safety declarations.
Review the target audience and applicable child safety policies.
New personal Play Console accounts may need a closed test before production.

The native speech plugin requests microphone permission when the user starts
speech recognition. Verify this flow on a real device before release.
