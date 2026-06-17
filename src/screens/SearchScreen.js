// Pencarian — filter langsung nama sampah, hasil membuka detail
import React, { useState, useMemo } from 'react';
import { ScrollView, View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, ChevronLeft } from 'lucide-react-native';
import { searchItems, ITEMS } from '../data';
import { COLORS, FONTS } from '../theme';
import ItemRow from '../components/ItemRow';

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchItems(query), [query]);
  const hasQuery = query.trim().length > 0;
  const noResults = hasQuery && results.length === 0;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bg }} edges={['top']}>
      <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 4 }}>
        <View style={styles.topRow}>
          <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
            <ChevronLeft size={20} color={COLORS.ink} strokeWidth={2} />
          </Pressable>
          <View style={styles.field}>
            <Search size={19} color={COLORS.muted2} strokeWidth={1.8} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Ketik nama sampah…"
              placeholderTextColor={COLORS.muted2}
              autoFocus
              style={styles.input}
            />
          </View>
        </View>

        <Text style={styles.label}>
          {hasQuery ? `${results.length} hasil ditemukan` : `Semua sampah · ${ITEMS.length} jenis`}
        </Text>

        {noResults ? (
          <View style={styles.empty}>
            <Text style={{ fontSize: 34 }}>🍃</Text>
            <Text style={styles.emptyTitle}>Belum ada hasil untuk "{query}"</Text>
            <Text style={styles.emptySub}>Coba kata kunci lain.</Text>
          </View>
        ) : (
          <ScrollView contentContainerStyle={{ paddingBottom: 24 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            {results.map((item) => (
              <ItemRow
                key={item.id}
                item={item}
                showCategory
                onPress={() => navigation.navigate('Detail', { itemId: item.id })}
              />
            ))}
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backBtn: {
    width: 40, height: 40, borderRadius: 13, backgroundColor: COLORS.surface,
    borderWidth: 1, borderColor: COLORS.borderStrong, alignItems: 'center', justifyContent: 'center',
  },
  field: {
    flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.borderStrong,
    borderRadius: 14, paddingVertical: 11, paddingHorizontal: 14,
  },
  input: { flex: 1, fontFamily: FONTS.regular, fontSize: 15, color: COLORS.ink, padding: 0 },
  label: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.muted2, marginTop: 18, marginBottom: 10 },
  empty: { alignItems: 'center', paddingVertical: 40 },
  emptyTitle: { fontFamily: FONTS.medium, fontSize: 15, color: COLORS.muted, marginTop: 8 },
  emptySub: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.muted2, marginTop: 4 },
});
