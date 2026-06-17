// Poin / Gamifikasi — level, streak, misi harian, lencana
import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Check, Recycle } from 'lucide-react-native';
import { COLORS, FONTS, CAT_COLORS } from '../theme';

const MISSIONS = [
  { icon: Check, c: CAT_COLORS.organik, title: 'Pilah 3 sampah organik', state: 'Selesai · +20 poin', done: true },
  { icon: Recycle, c: CAT_COLORS.daur, title: 'Setor daur ulang ke bank sampah', state: 'Belum · +50 poin', done: false, points: '+50' },
];

const BADGES = [
  { emoji: '🌿', label: 'Pemilah\nOrganik', locked: false },
  { emoji: '♻️', label: 'Sahabat\nDaur Ulang', locked: false },
  { emoji: '🏞️', label: 'Penjaga\nSungai', locked: true },
];

export default function PointsScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[COLORS.primary, COLORS.primaryDeep]} start={{ x: 0, y: 0 }} end={{ x: 0.6, y: 1 }} style={styles.header}>
          <View style={styles.profileRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>R</Text>
            </View>
            <View>
              <Text style={styles.name}>Rara</Text>
              <Text style={styles.level}>Level 4 · Pejuang Pilah</Text>
            </View>
          </View>

          <View style={styles.statRow}>
            <View>
              <Text style={styles.points}>1.240</Text>
              <Text style={styles.pointsLabel}>total poin hijau</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.streak}>🔥 6</Text>
              <Text style={styles.pointsLabel}>hari beruntun</Text>
            </View>
          </View>

          <View style={styles.barTrack}>
            <View style={styles.barFill} />
          </View>
          <Text style={styles.barText}>260 poin lagi menuju Level 5 · Penjaga Bumi</Text>
        </LinearGradient>

        <View style={{ paddingHorizontal: 24, paddingTop: 20 }}>
          <Text style={styles.label}>MISI HARI INI</Text>
          <View style={{ gap: 9 }}>
            {MISSIONS.map((m, i) => {
              const Icon = m.icon;
              return (
                <View key={i} style={styles.mission}>
                  <View style={[styles.missionIcon, { backgroundColor: m.c.bg }]}>
                    <Icon size={20} color={m.c.dot} strokeWidth={m.done ? 2 : 1.8} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.missionTitle}>{m.title}</Text>
                    <Text style={[styles.missionState, m.done && { color: m.c.dot }]}>{m.state}</Text>
                  </View>
                  {m.points ? <Text style={[styles.missionPts, { color: m.c.dot }]}>{m.points}</Text> : null}
                </View>
              );
            })}
          </View>

          <Text style={styles.label}>LENCANA</Text>
          <View style={styles.badgeGrid}>
            {BADGES.map((b, i) => (
              <View key={i} style={[styles.badge, b.locked && styles.badgeLocked]}>
                <Text style={[{ fontSize: 28 }, b.locked && { opacity: 0.5 }]}>{b.emoji}</Text>
                <Text style={[styles.badgeLabel, b.locked && { color: COLORS.muted2 }]}>{b.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 30 },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: {
    width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { fontFamily: FONTS.display, fontSize: 24, color: '#fff' },
  name: { fontFamily: FONTS.display, fontSize: 22, color: '#fff' },
  level: { fontFamily: FONTS.regular, fontSize: 13.5, color: COLORS.leafSoft2 },
  statRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 20 },
  points: { fontFamily: FONTS.displayX, fontSize: 36, color: '#fff' },
  pointsLabel: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.leafSoft2 },
  streak: { fontFamily: FONTS.display, fontSize: 20, color: '#fff' },
  barTrack: { height: 8, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 5, marginTop: 14, overflow: 'hidden' },
  barFill: { width: '82%', height: '100%', backgroundColor: COLORS.leaf, borderRadius: 5 },
  barText: { fontFamily: FONTS.regular, fontSize: 12, color: COLORS.leafSoft2, marginTop: 6 },
  label: { fontFamily: FONTS.bold, fontSize: 12, letterSpacing: 1.6, color: COLORS.muted2, marginTop: 20, marginBottom: 12 },
  mission: {
    flexDirection: 'row', alignItems: 'center', gap: 13,
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 16, padding: 14,
  },
  missionIcon: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  missionTitle: { fontFamily: FONTS.semibold, fontSize: 15, color: COLORS.ink },
  missionState: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.muted2, marginTop: 1 },
  missionPts: { fontFamily: FONTS.display, fontSize: 14 },
  badgeGrid: { flexDirection: 'row', gap: 10 },
  badge: {
    flex: 1, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 16, paddingVertical: 14, paddingHorizontal: 8, alignItems: 'center',
  },
  badgeLocked: { backgroundColor: '#F3F2EA', borderColor: '#d6d4c4', borderStyle: 'dashed' },
  badgeLabel: { fontFamily: FONTS.semibold, fontSize: 12, color: COLORS.ink, textAlign: 'center', marginTop: 4 },
});
