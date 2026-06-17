// Detail item — tempat buang, langkah, kenapa penting, tips
import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Trash2 } from 'lucide-react-native';
import { getItem, getCategory } from '../data';
import { COLORS, FONTS } from '../theme';

export default function DetailScreen({ route, navigation }) {
  const item = getItem(route.params?.itemId);
  const cat = getCategory(item.catId);
  const Icon = cat.icon;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 36 }} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={[styles.hero, { backgroundColor: cat.colors.bg }]}>
          <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
            <ChevronLeft size={20} color={cat.colors.ink} strokeWidth={2} />
          </Pressable>
          <View style={styles.heroIcon}>
            <Icon size={36} color={cat.colors.dot} strokeWidth={1.6} />
          </View>
          <Text style={[styles.heroTitle, { color: cat.colors.ink }]}>{item.name}</Text>
          <View style={styles.badge}>
            <View style={[styles.dot, { backgroundColor: cat.colors.dot }]} />
            <Text style={[styles.badgeText, { color: cat.colors.ink }]}>Termasuk {cat.name}</Text>
          </View>
        </View>

        <View style={{ paddingHorizontal: 24, paddingTop: 20 }}>
          {/* Bin */}
          <View style={styles.binRow}>
            <View style={[styles.binIcon, { backgroundColor: cat.colors.dot }]}>
              <Trash2 size={24} color="#fff" strokeWidth={1.8} />
            </View>
            <View>
              <Text style={styles.binLabel}>BUANG KE</Text>
              <Text style={[styles.binName, { color: cat.colors.ink }]}>{cat.bin}</Text>
            </View>
          </View>

          {/* Steps */}
          <Text style={styles.heading}>Cara membuang yang benar</Text>
          <View style={{ marginTop: 12, gap: 12 }}>
            {cat.steps.map((step, i) => (
              <View key={i} style={styles.step}>
                <View style={[styles.stepNum, { backgroundColor: cat.colors.soft }]}>
                  <Text style={[styles.stepNumText, { color: cat.colors.dot }]}>{i + 1}</Text>
                </View>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>

          {/* Why */}
          <View style={styles.whyCard}>
            <Text style={styles.whyTitle}>🌍  Kenapa penting?</Text>
            <Text style={styles.whyText}>{cat.why}</Text>
          </View>

          {/* Tip */}
          <View style={styles.tipCard}>
            <Text style={{ fontSize: 17 }}>💡</Text>
            <Text style={styles.tipText}>{item.note}</Text>
          </View>

          <Pressable
            style={[styles.cta, { backgroundColor: cat.colors.ink }]}
            onPress={() => navigation.navigate('Category', { catId: cat.id })}
          >
            <Text style={styles.ctaText}>Lihat semua {cat.name}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  hero: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 26 },
  backBtn: {
    width: 40, height: 40, borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center', justifyContent: 'center',
  },
  heroIcon: {
    width: 70, height: 70, borderRadius: 20, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center', marginTop: 18,
  },
  heroTitle: { fontFamily: FONTS.display, fontSize: 30, marginTop: 14 },
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 7, alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.65)', borderRadius: 30, paddingVertical: 7,
    paddingHorizontal: 14, marginTop: 10,
  },
  dot: { width: 9, height: 9, borderRadius: 5 },
  badgeText: { fontFamily: FONTS.bold, fontSize: 13 },
  binRow: {
    flexDirection: 'row', alignItems: 'center', gap: 13,
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 18, padding: 15,
  },
  binIcon: { width: 46, height: 46, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  binLabel: { fontFamily: FONTS.bold, fontSize: 12, letterSpacing: 0.6, color: COLORS.muted2 },
  binName: { fontFamily: FONTS.display, fontSize: 16, marginTop: 2 },
  heading: { fontFamily: FONTS.display, fontSize: 18, color: COLORS.ink, marginTop: 22 },
  step: { flexDirection: 'row', gap: 13, alignItems: 'flex-start' },
  stepNum: { width: 28, height: 28, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  stepNumText: { fontFamily: FONTS.display, fontSize: 14 },
  stepText: { flex: 1, fontFamily: FONTS.regular, fontSize: 15, color: '#3a4338', lineHeight: 22, paddingTop: 3 },
  whyCard: { backgroundColor: '#EDF3E6', borderRadius: 20, padding: 18, marginTop: 24 },
  whyTitle: { fontFamily: FONTS.display, fontSize: 16, color: COLORS.primary },
  whyText: { fontFamily: FONTS.regular, fontSize: 14.5, color: '#41513f', lineHeight: 21, marginTop: 8 },
  tipCard: {
    flexDirection: 'row', gap: 11, backgroundColor: COLORS.amberCard,
    borderRadius: 16, padding: 14, marginTop: 12,
  },
  tipText: { flex: 1, fontFamily: FONTS.regular, fontSize: 14, color: COLORS.amberInk, lineHeight: 20 },
  cta: { borderRadius: 16, paddingVertical: 15, alignItems: 'center', marginTop: 20 },
  ctaText: { fontFamily: FONTS.semibold, fontSize: 15, color: '#fff' },
});
