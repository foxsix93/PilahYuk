// Baris item sampah (dipakai di Search & Category)
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { getCategory } from '../data';
import { COLORS, FONTS } from '../theme';

export default function ItemRow({ item, subtitle, showCategory, onPress }) {
  const cat = getCategory(item.catId);
  const Icon = cat.icon;
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <View style={[styles.icon, { backgroundColor: cat.colors.soft }]}>
        <Icon size={22} color={cat.colors.dot} strokeWidth={1.7} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={[styles.sub, showCategory && { color: cat.colors.dot }]}>
          {showCategory ? cat.name : subtitle ?? item.note}
        </Text>
      </View>
      <ChevronRight size={17} color="#C3C8B6" strokeWidth={2} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 13,
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 16, paddingVertical: 13, paddingHorizontal: 14, marginBottom: 9,
  },
  icon: { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  name: { fontFamily: FONTS.semibold, fontSize: 16, color: COLORS.ink },
  sub: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.muted2, marginTop: 1 },
});
