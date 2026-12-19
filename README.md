# Kalkulator-Android

[Shkarko Kalkulator.apk](https://github.com/florim665-max/Kalkulator-Android/raw/refs/heads/main/Kalkulator.apk)

Kalkulator në shqip për telefon dhe tablet me Android 7.0 ose më të ri. Punon pa internet. Mbështet mbledhjen, zbritjen, shumëzimin, pjesëtimin, ndryshimin e shenjës dhe përqindjen. Veprimet kryhen sipas radhës së shtypjes. Tasti % e pjesëton numrin me 100.

Hap skedarin e shkarkuar dhe zgjidh **Instalo**. Instalimi në pajisje fizike ende nuk është verifikuar.

SHA-256 i APK-së së publikuar `2a9cf62e6ececaff44e931e17d4d51845aa02ce2986b2a5d55b638b8840d3ed4`

## Zhvillimi

- Për testet e llogaritjeve përdor `node test.cjs`.
- Për kompilim përdor `bash build.sh` me JDK 17, zip dhe Android SDK 34 me Build Tools 34.0.0. Vendos ANDROID_HOME te dosja e SDK-së.
- Skedari Kalkulator-test.apk përdor një çelës të përkohshëm për çdo kompilim. Për ta instaluar mbi një version me nënshkrim tjetër, duhet çinstaluar versioni i vjetër.
