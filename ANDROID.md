# Scheda Riparazione PC — APK Android

Questa cartella contiene due cose:

1. L'app web offline (`index.html`) — è la **sorgente singola** dell'interfaccia.
2. Il progetto **Capacitor / Android** — avvolge quella web app in un APK Android.

## Architettura

```
index.html (sorgente)
   │  npm run copy
   ▼
www/index.html  →  Capacitor  →  android/  →  APK
```

`www/index.html` viene rigenerato da `index.html` ad ogni sync — non editarla a mano.

## Build in locale

Prerequisiti: Java 21, Android SDK (Android Studio), Node 20+.

```bash
npm install          # dipendenze (Capacitor, @capacitor/assets)
npm run sync         # copia www + sync in android/
npm run open:android # apre il progetto in Android Studio
# oppure direttamente da terminale:
npm run build:android   # ./gradlew assembleDebug
```

APK debug: `android/app/build/outputs/apk/debug/app-debug.apk`.

## Build automatica (CI)

Il workflow `.github/workflows/android-apk.yml` compila un APK debug
**su GitHub Actions** a ogni push (senza installare nulla in locale):
dalla tab **Actions** del repository scarica l'artifact
`scheda-riparazione-pc-debug-apk`.

Per farlo funzionare, il repository GitHub deve avere la radice di questo
cartella `scheda-riparazione-pc/` (o sposta `.github/` in cima al repo).

## Icona dell'app

Sorgente: `assets/logo.svg` → `npm run icons` genera automaticamente gli icone Adaptive di tutte le densità e gli splash screen (light/dark). Nessun file sorgente PNG extra: l'SVG è garanzia di qualità scalabile.

Dopo una modifica agli icone, esegui `npm run icons` e poi `npm run sync`.

## Note

- **Dati**: restano in `localStorage` della WebView Android — offline,
  nessun dato su rete.
- **Build debug vs release**: il CI produce un APK di debug non firmato.
  Per un APK di release firmata serve un keystore (`keystore.properties`,
  `signingConfigs` in `android/app/build.gradle`) e una eventuale riga
  `applicationId` da cambiare con uno realistico (es. il dominio del tuo brand).
- **Storage locale**: come in web, se la cache/WebView viene resettata i
  dati vanno preservati esportando i backup JSON (l'app lo supporta).
