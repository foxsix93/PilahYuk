// Panduan — prinsip 3R, langkah memilah di rumah, jadwal
import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, CAT_COLORS } from '../theme';

const STEPS = [
  { n: 1, c: CAT_COLORS.organik, title: 'Sediakan 4 wadah', text: 'Hijau, kuning, biru, dan merah untuk tiap jenis sampah.' },
  { n: 2, c: CAT_COLORS.anorganik, title: 'Bilas & keringkan', text: 'Kemasan bekas dibersihkan agar tidak bau dan bisa didaur ulang.' },
  { n: 3, c: CAT_COLORS.daur, title: 'Setor rutin', text: 'Antar daur ulang ke bank sampah, B3 ke drop point khusus.' },
];

export default function GuideScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Panduan</Text>
        <Text style={styles.subtitle}>Kebiasaan kecil, dampak besar.</Text>

        <LinearGradient colors={[COLORS.primary, COLORS.primaryDeep]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.banner}>
          <Text style={styles.bannerEyebrow}>PRINSIP DASAR</Text>
          <Text style={styles.bannerTitle}>Reduce · Reuse · Recycle</Text>
          <Text style={styles.bannerText}>Kurangi pemakaian, gunakan ulang, baru daur ulang. Pilah memudahkan ketiganya.</Text>
        </LinearGradient>

        <Text style={styles.label}>LANGKAH MEMILAH DI RUMAH</Text>
        <View style={{ gap: 10 }}>
          {STEPS.map((s) => (
            <View key={s.n} style={styles.step}>
              <View style={[styles.num, { backgroundColor: s.c.bg }]}>
                <Text style={[styles.numText, { color: s.c.dot }]}>{s.n}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.stepTitle}>{s.title}</Text>
                <Text style={styles.stepText}>{s.text}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.schedule}>
          <Text style={{ fontSize: 20 }}>🗓️</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.scheduleTitle}>Jadwal pengangkutan</Text>
            <Text style={styles.scheduleText}>Organik tiap hari · daur ulang & anorganik tiap Sabtu · B3 akhir bulan.</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: FONTS.display, fontSize: 30, color: COLORS.inkDeep },
  subtitle: { fontFamily: FONTS.regular, fontSize: 15, color: '#5E6553', marginTop: 2 },
  banner: { borderRadius: 22, padding: 20, marginTop: 20, overflow: 'hidden' },
  bannerEyebrow: { fontFamily: FONTS.bold, fontSize: 12, letterSpacing: 1.4, color: '#A9CDA6' },
  bannerTitle: { fontFamily: FONTS.display, fontSize: 24, color: '#fff', marginTop: 6 },
  bannerText: { fontFamily: FONTS.regular, fontSize: 14, color: '#CFE6C4', marginTop: 6, lineHeight: 21 },
  label: { fontFamily: FONTS.bold, fontSize: 12, letterSpacing: 1.6, color: COLORS.muted2, marginTop: 18, marginBottom: 12 },
  step: {
    flexDirection: 'row', gap: 13, alignItems: 'flex-start',
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 16, padding: 15,
  },
  num: { width: 30, height: 30, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  numText: { fontFamily: FONTS.display, fontSize: 14 },
  stepTitle: { fontFamily: FONTS.semibold, fontSize: 15, color: COLORS.ink },
  stepText: { fontFamily: FONTS.regular, fontSize: 13.5, color: COLORS.muted, marginTop: 2, lineHeight: 19 },
  schedule: {
    flexDirection: 'row', gap: 12, backgroundColor: COLORS.amberCard,
    borderRadius: 18, padding: 16, marginTop: 18,
  },
  scheduleTitle: { fontFamily: FONTS.display, fontSize: 15, color: COLORS.amberInk },
  scheduleText: { fontFamily: FONTS.regular, fontSize: 13.5, color: '#7a6a2c', marginTop: 2, lineHeight: 19 },
});
