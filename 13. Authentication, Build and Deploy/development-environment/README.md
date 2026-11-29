## Build full setup

> npx expo prebuild
> cd .\android\
> ./gradlew assembleRelease

    - app -> build -> apk/realise -> baseline profiles
    -> app-realise.apk --> this file for exam

# All comands

> adb devices
> npm run android
> npx expo prebuild
> npx expo prebuild --platform android
> npx expo prebuild --platform ios
> npx expo prebuild --clean
> npm expo install expo-system-ui
> rm android
> npx expo run:android

> npm run go:android
> expo run:android
> npm run run:android

> eas build:list

## Local Build

`npx expo run:android` - prebuild, build apk and install on device
`npm expo prebuild` - creat prebuild (android and ios) folders
`cd android`
`./gradlew assembleRelease` - creates APK file in `android/app/build/outputs/apk/release/app-release.apk`
`./gradlew bundleRelease` - creates AAB file in `android/app/build/outputs/bundle/release/app-release.aab`

## Cloud Build with EAS

0. [Link](https://docs.expo.dev/develop/tools/#eas-cli)
1. Create an account in [expo.dev](https://expo.dev/)
2. Install eas cli `npm i -g eas-cli`
3. Login into eas `eas login`
4. Config project in EAS `eas build:configure`
5. Build for android `eas build --platform android` (production profile by default, aab by default)
6. Build apk `eas build --platform android --type apk`
7. Build from profile `eas build --platform android --profile preview`

## Setup Firebase Function

...
`npm i express cors json-server@0.17.4`
create db.json file in function directiory

> npm run serve
> npm run deploy

---

-> in app.json - com.ipapazov.developmentenvironment setup in farebase
-> npx expo install firebase

> reveal in file explorer -copy path and put in c dev

## Firebase function

> npm install -g firebase-tools
> firebase init --> function (with space marks and enter for end)
> functions -index.js -setup Region! "europe-west4", max-instances:1
