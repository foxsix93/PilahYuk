// Daftar item per kategori
import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { getCategory, getCategoryItems } from '../data';
import { COLORS, FONTS } from '../theme';
import ItemRow from '../components/ItemRow';

export default function CategoryScreen({ route, navigation }) {
  const cat = getCategory(route.params?.catId);
  const items = getCategoryItems(cat.id);
  const Icon = cat.icon;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
        <View style={[styles.header, { backgroundColor: cat.colors.bg }]}>
          <View style={styles.headRow}>
            <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
              <ChevronLeft size={20} color={cat.colors.ink} strokeWidth={2} />
            </Pressable>
            <Text style={[styles.count, { color: cat.colors.ink }]}>{items.length} jenis sampah</Text>
          </View>
          <View style={styles.titleRow}>
            <View style={styles.bigIcon}>
              <Icon size={28} color={cat.colors.dot} strokeWidth={1.7} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.title, { color: cat.colors.ink }]}>{cat.name}</Text>
              <Text style={[styles.desc, { color: cat.colors.ink }]}>{cat.desc}</Text>
            </View>
          </View>
        </View>

        <View style={{ paddingHorizontal: 24, paddingTop: 18 }}>
          {items.map((item) => (
            <ItemRow
              key={item.id}
              item={item}
              onPress={() => navigation.navigate('Detail', { itemId: item.id })}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 22 },
  headRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backBtn: {
    width: 40, height: 40, borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center', justifyContent: 'center',
  },
  count: { fontFamily: FONTS.bold, fontSize: 13 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 16 },
  bigIcon: {
    width: 54, height: 54, borderRadius: 16, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
  },
  title: { fontFamily: FONTS.display, fontSize: 28 },
  desc: { fontFamily: FONTS.regular, fontSize: 14, opacity: 0.8, marginTop: 4 },
});
