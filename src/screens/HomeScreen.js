// Beranda — sambutan, search, tantangan (gamifikasi), grid kategori
import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, ChevronRight } from 'lucide-react-native';
import { CATEGORIES, getCategoryItems } from '../data';
import { COLORS, FONTS } from '../theme';
import ProgressRing from '../components/ProgressRing';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <Text style={styles.eyebrow}>SELAMAT DATANG DI</Text>
        <Text style={styles.brand}>PilahYuk</Text>
        <Text style={styles.subtitle}>Panduan pilah sampah untuk komunitas</Text>

        {/* Search */}
        <Pressable style={styles.searchBar} onPress={() => navigation.navigate('Search')}>
          <Search size={20} color={COLORS.muted2} strokeWidth={1.8} />
          <Text style={styles.searchText}>Cari nama sampah…</Text>
        </Pressable>

        {/* Tantangan minggu ini -> tab Poin */}
        <Pressable style={styles.mission} onPress={() => navigation.navigate('Poin')}>
          <ProgressRing size={52} stroke={6} progress={0.77}>
            <Text style={styles.ringText}>77%</Text>
          </ProgressRing>
          <View style={{ flex: 1 }}>
            <Text style={styles.missionTitle}>Tantangan minggu ini</Text>
            <Text style={styles.missionSub}>23 / 30 sampah · 🔥 6 hari beruntun</Text>
          </View>
          <ChevronRight size={18} color={COLORS.leaf} strokeWidth={2.2} />
        </Pressable>

        <Text style={styles.sectionLabel}>KATEGORI SAMPAH</Text>
        <View style={styles.grid}>
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Pressable
                key={cat.id}
                style={[styles.card, { backgroundColor: cat.colors.bg, borderColor: cat.colors.dot + '55' }]}
                onPress={() => navigation.navigate('Category', { catId: cat.id })}
              >
                <View style={styles.cardIcon}>
                  <Icon size={22} color={cat.colors.dot} strokeWidth={1.7} />
                </View>
                <Text style={[styles.cardTitle, { color: cat.colors.ink }]}>{cat.name}</Text>
                <Text style={[styles.cardDesc, { color: cat.colors.ink, opacity: 0.75 }]}>{cat.desc}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Tahukah kamu -> tab Panduan */}
        <Pressable style={styles.tip} onPress={() => navigation.navigate('Panduan')}>
          <Text style={{ fontSize: 22 }}>🌱</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.tipTitle}>Tahukah kamu?</Text>
            <Text style={styles.tipText}>Memilah dari rumah bisa kurangi 30% sampah ke TPA.</Text>
          </View>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  eyebrow: { fontFamily: FONTS.bold, fontSize: 12, letterSpacing: 1.8, color: COLORS.muted2 },
  brand: { fontFamily: FONTS.display, fontSize: 40, color: COLORS.inkDeep, marginTop: 6, marginBottom: 6 },
  subtitle: { fontFamily: FONTS.regular, fontSize: 16, color: '#5E6553' },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 22,
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.borderStrong,
    borderRadius: 18, paddingVertical: 16, paddingHorizontal: 18,
  },
  searchText: { fontFamily: FONTS.regular, color: COLORS.muted2, fontSize: 16 },
  mission: {
    flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 14,
    backgroundColor: COLORS.primary, borderRadius: 20, padding: 16,
  },
  ringText: { fontFamily: FONTS.display, fontSize: 14, color: '#fff', position: 'absolute' },
  missionTitle: { fontFamily: FONTS.display, fontSize: 16, color: '#fff' },
  missionSub: { fontFamily: FONTS.regular, fontSize: 13.5, color: COLORS.leafSoft2, marginTop: 2 },
  sectionLabel: { fontFamily: FONTS.bold, fontSize: 12, letterSpacing: 1.6, color: COLORS.muted2, marginTop: 26 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14, marginTop: 14 },
  card: {
    width: '47%', flexGrow: 1, borderWidth: 1, borderRadius: 22, padding: 18,
  },
  cardIcon: {
    width: 42, height: 42, borderRadius: 13, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center', marginBottom: 30,
  },
  cardTitle: { fontFamily: FONTS.display, fontSize: 20 },
  cardDesc: { fontFamily: FONTS.regular, fontSize: 13.5, marginTop: 2 },
  tip: {
    flexDirection: 'row', alignItems: 'center', gap: 13, marginTop: 14,
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: '#cdd2bd',
    borderStyle: 'dashed', borderRadius: 20, padding: 16,
  },
  tipTitle: { fontFamily: FONTS.display, fontSize: 15, color: COLORS.primary },
  tipText: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.muted, marginTop: 1 },
});
