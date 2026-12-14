import { SymbolView } from 'expo-symbols';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

const palette = { forest: '#12372A', gold: '#CDAA63', cream: '#F7F5EE', white: '#FFFFFF', muted: '#6F7C75' };

export default function BibleScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + Spacing.four, paddingBottom: insets.bottom + BottomTabInset + Spacing.four }]}>
        <View style={styles.inner}>
          <Text style={styles.brand}>BÍBLIA</Text>
          <Text style={styles.title}>A Palavra para hoje</Text>

          <View style={styles.featured}>
            <View style={styles.featuredIcon}><SymbolView name={{ ios: 'book.fill', android: 'menu_book', web: 'menu_book' }} size={36} tintColor={palette.gold} /></View>
            <Text style={styles.reference}>Salmos 23</Text>
            <Text style={styles.verse}>“O Senhor é o meu pastor; nada me faltará.”</Text>
            <Text style={styles.verseRef}>SALMOS 23:1</Text>
          </View>

          <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Planos de leitura</Text><Text style={styles.more}>Ver todos</Text></View>
          {[['Uma nova manhã', '7 dias'], ['Paz em meio às emoções', '21 dias'], ['Propósito para viver', '14 dias']].map(([title, duration]) => (
            <Pressable key={title} accessibilityRole="button" style={styles.plan}>
              <View style={styles.planIcon}><SymbolView name={{ ios: 'sun.max.fill', android: 'wb_sunny', web: 'wb_sunny' }} size={24} tintColor={palette.forest} /></View>
              <View style={styles.planCopy}><Text style={styles.planTitle}>{title}</Text><Text style={styles.planDuration}>{duration}</Text></View>
              <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} size={18} tintColor={palette.muted} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.cream }, content: { alignItems: 'center' }, inner: { width: '100%', maxWidth: MaxContentWidth, paddingHorizontal: Spacing.four },
  brand: { color: palette.gold, fontSize: 11, fontWeight: '900', letterSpacing: 2.5 }, title: { color: palette.forest, fontSize: 27, fontWeight: '800', marginTop: 5, marginBottom: 20 },
  featured: { backgroundColor: palette.forest, borderRadius: 28, padding: 24, minHeight: 220 }, featuredIcon: { width: 62, height: 62, borderRadius: 31, backgroundColor: '#1D4D3B', alignItems: 'center', justifyContent: 'center', marginBottom: 22 },
  reference: { color: palette.gold, fontSize: 12, fontWeight: '900', letterSpacing: 1.2 }, verse: { color: palette.white, fontSize: 21, lineHeight: 29, fontWeight: '700', marginTop: 8 }, verseRef: { color: '#D7E1DB', fontSize: 10, fontWeight: '800', marginTop: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 26, marginBottom: 12 }, sectionTitle: { color: palette.forest, fontSize: 20, fontWeight: '800' }, more: { color: palette.gold, fontSize: 12, fontWeight: '800' },
  plan: { height: 82, backgroundColor: palette.white, borderRadius: 20, padding: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 10 }, planIcon: { width: 58, height: 58, borderRadius: 16, backgroundColor: '#E9DFC2', alignItems: 'center', justifyContent: 'center' }, planCopy: { flex: 1, marginHorizontal: 12 }, planTitle: { color: palette.forest, fontSize: 15, fontWeight: '800' }, planDuration: { color: palette.muted, fontSize: 12, marginTop: 4 },
});
