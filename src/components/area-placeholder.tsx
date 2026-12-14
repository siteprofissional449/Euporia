import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, Spacing } from '@/constants/theme';

const palette = {
  forest: '#12372A',
  gold: '#CDAA63',
  cream: '#F7F5EE',
  white: '#FFFFFF',
  muted: '#6F7C75',
};

type AreaPlaceholderProps = {
  title: string;
  subtitle: string;
  icon: {
    ios: string;
    android: string;
    web: string;
  };
};

export function AreaPlaceholder({ title, subtitle, icon }: AreaPlaceholderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.page}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + Spacing.four, paddingBottom: insets.bottom + BottomTabInset + Spacing.four },
        ]}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
          <SymbolView name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }} size={22} tintColor={palette.forest} />
        </Pressable>

        <View style={styles.iconWrap}>
          <SymbolView name={icon as any} size={52} tintColor={palette.gold} />
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Em preparação</Text>
          <Text style={styles.cardText}>
            Esta área já está preparada para receber conteúdos, acompanhamentos e novas experiências.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.cream },
  content: { paddingHorizontal: Spacing.four, alignItems: 'center' },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  iconWrap: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: palette.forest,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 38,
  },
  title: { color: palette.forest, fontSize: 30, fontWeight: '800', marginTop: 20, textAlign: 'center' },
  subtitle: { color: palette.muted, fontSize: 16, lineHeight: 24, marginTop: 8, textAlign: 'center', maxWidth: 360 },
  card: { width: '100%', backgroundColor: palette.white, borderRadius: 24, padding: 22, marginTop: 34 },
  cardTitle: { color: palette.forest, fontSize: 18, fontWeight: '800' },
  cardText: { color: palette.muted, fontSize: 15, lineHeight: 23, marginTop: 8 },
});
