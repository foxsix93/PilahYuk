# PilahYuk — Prototipe Interaktif (Variasi A)

Aplikasi mobile **React Native (Expo)** + **gluestack-ui** untuk panduan memilah sampah komunitas. Tema organik (warna alam, ilustrasi daun, tekstur lembut).

## Fitur
- **Beranda** — sambutan, search bar, kartu tantangan mingguan (gamifikasi), grid 4 kategori sampah.
- **Pencarian** — filter langsung nama sampah → hasil membuka detail.
- **Daftar kategori** — semua item dalam satu kategori.
- **Detail item** — tempat buang yang benar, langkah-langkah, "kenapa penting", dan tips.
- **Panduan** — prinsip 3R, langkah memilah di rumah, jadwal pengangkutan.
- **Poin** — level, streak, misi harian, dan lencana.
- **Transisi halus** — slide antar layar (native-stack) + tab bawah.

## Struktur
```
pilahyuk-rn/
├─ App.js                      # entry: font + GluestackUIProvider + navigasi
├─ src/
│  ├─ theme.js                 # warna & font (sistem visual)
│  ├─ data.js                  # kategori, item, konten edukasi
│  ├─ navigation/
│  │  └─ RootNavigator.js      # Tab (Beranda/Panduan/Poin) + Stack
│  ├─ components/
│  │  ├─ TabBar.js             # tab bar bawah custom
│  │  ├─ ItemRow.js            # baris item sampah
│  │  └─ ProgressRing.js       # cincin progres (react-native-svg)
│  └─ screens/
│     ├─ HomeScreen.js
│     ├─ SearchScreen.js
│     ├─ CategoryScreen.js
│     ├─ DetailScreen.js
│     ├─ GuideScreen.js
│     └─ PointsScreen.js
```

## Cara menjalankan
```bash
# 1. Buat project Expo (jika belum)
npx create-expo-app pilahyuk-rn
cd pilahyuk-rn
# lalu salin folder src/ dan App.js ini ke dalamnya

# 2. Install dependency
npx expo install \
  @gluestack-ui/themed @gluestack-ui/config \
  @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs \
  react-native-screens react-native-safe-area-context \
  react-native-gesture-handler react-native-svg \
  expo-linear-gradient expo-font expo-splash-screen \
  lucide-react-native \
  @expo-google-fonts/bricolage-grotesque @expo-google-fonts/hanken-grotesk

# 3. Jalankan
npx expo start
```

## Catatan
- Warna & tipografi terpusat di `src/theme.js` — ubah di sana untuk menyesuaikan brand.
- Data sampah & konten edukasi ada di `src/data.js` — tambahkan item/kategori di sini.
- Ikon memakai `lucide-react-native` (Leaf, Package2, Recycle, AlertTriangle, dll).
- Variasi B (Rimbun) & C (Berani) dari eksplorasi UI belum diimplementasikan di sini — minta jika diperlukan.
