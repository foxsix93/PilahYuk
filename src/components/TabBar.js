// Tab bar bawah custom — Beranda / Panduan / Poin
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Home, BookOpen, Award } from 'lucide-react-native';
import { COLORS, FONTS } from '../theme';

const ICONS = { HomeTab: Home, Panduan: BookOpen, Poin: Award };
const LABELS = { HomeTab: 'Beranda', Panduan: 'Panduan', Poin: 'Poin' };

export default function TabBar({ state, navigation }) {
  return (
    <View style={styles.bar}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const Icon = ICONS[route.name];
        const color = focused ? COLORS.primary : '#A7AC99';
        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
        };
        return (
          <Pressable key={route.key} onPress={onPress} style={styles.item} hitSlop={8}>
            <Icon size={23} color={color} strokeWidth={1.9} />
            <Text style={[styles.label, { color, fontFamily: FONTS.semibold }]}>
              {LABELS[route.name]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 12,
    paddingBottom: 26,
    justifyContent: 'space-around',
  },
  item: { alignItems: 'center', gap: 5, flex: 1 },
  label: { fontSize: 11 },
});
