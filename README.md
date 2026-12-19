# Kalkulator-Android

![Ikona e versionit 1.1](res/mipmap-xxxhdpi/ic_launcher.png)

[Shkarko Kalkulator.apk](https://github.com/florim665-max/Kalkulator-Android/raw/refs/heads/main/Kalkulator.apk)

Kalkulator në shqip për telefon dhe tablet me Android 7.0 ose më të ri. Punon pa internet. Mbështet mbledhjen, zbritjen, shumëzimin, pjesëtimin, ndryshimin e shenjës dhe përqindjen. Veprimet kryhen sipas radhës së shtypjes. Tasti % e pjesëton numrin me 100.

Hap skedarin e shkarkuar dhe zgjidh **Instalo**. Instalimi në pajisje fizike ende nuk është verifikuar.

SHA-256 i APK-së së publikuar `63b092c4152af73c07e351cac18ab47d1e1a02c202d2e9e9958b764fdc3b1a17`

## Zhvillimi

- Për testet e llogaritjeve përdor `node test.cjs`.
- Për kompilim përdor `bash build.sh` me JDK 17, zip dhe Android SDK 34 me Build Tools 34.0.0. Vendos ANDROID_HOME te dosja e SDK-së.
- Skedari Kalkulator-test.apk përdor një çelës të përkohshëm për çdo kompilim. Për ta instaluar mbi një version me nënshkrim tjetër, duhet çinstaluar versioni i vjetër.
