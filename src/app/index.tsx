import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

const colors = {
  forest: '#12372A',
  forestLight: '#1D4D3B',
  gold: '#CDAA63',
  goldLight: '#E8D39F',
  cream: '#F7F5EE',
  white: '#FFFFFF',
  muted: '#6F7C75',
  paleGold: '#F1E7CB',
};

type Area = {
  title: string;
  subtitle: string;
  route: '/areas/pessoal' | '/areas/casal' | '/areas/familia' | '/areas/grupos';
  icon: { ios: string; android: string; web: string };
  accent: string;
};

const areas: Area[] = [
  { title: 'Área pessoal', subtitle: 'Cresça na sua caminhada', route: '/areas/pessoal', icon: { ios: 'person.fill', android: 'person', web: 'person' }, accent: '#E9DFC2' },
  { title: 'Área de casal', subtitle: 'Fortaleça a união', route: '/areas/casal', icon: { ios: 'heart.fill', android: 'favorite', web: 'favorite' }, accent: '#F0DDD7' },
  { title: 'Área familiar', subtitle: 'Ore e cresça juntos', route: '/areas/familia', icon: { ios: 'house.fill', android: 'family_restroom', web: 'family_restroom' }, accent: '#DBE8DF' },
  { title: 'Grupos', subtitle: 'Compartilhe a jornada', route: '/areas/grupos', icon: { ios: 'person.3.fill', android: 'groups', web: 'groups' }, accent: '#DDE3EA' },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.page}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + Spacing.four,
            paddingBottom: insets.bottom + BottomTabInset + Spacing.five,
          },
        ]}>
        <View style={styles.content}>
          <View style={styles.header}>
            <View>
              <Text style={styles.brand}>EUPORIA</Text>
              <Text style={styles.greeting}>Bom dia, Ana</Text>
            </View>
            <Pressable accessibilityRole="button" accessibilityLabel="Abrir perfil" onPress={() => router.push('/profile')} style={styles.avatarButton}>
              <SymbolView name={{ ios: 'person.fill', android: 'person', web: 'person' }} size={23} tintColor={colors.gold} />
            </Pressable>
          </View>

          <Pressable accessibilityRole="button" onPress={() => router.push('/journeys')} style={styles.journeyCard}>
            <View style={styles.journeyContent}>
              <View style={styles.journeyTag}>
                <SymbolView name={{ ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' }} size={14} tintColor={colors.goldLight} />
                <Text style={styles.journeyTagText}>JORNADA EM DESTAQUE</Text>
              </View>
              <Text style={styles.journeyTitle}>Uma nova manhã</Text>
              <Text style={styles.journeyText}>7 dias para renovar sua fé e iniciar o dia com propósito.</Text>
              <View style={styles.progressRow}>
                <View style={styles.progressTrack}><View style={styles.progressFill} /></View>
                <Text style={styles.progressText}>Dia 3 de 7</Text>
              </View>
            </View>
            <View style={styles.journeyIcon}>
              <SymbolView name={{ ios: 'sunrise.fill', android: 'wb_sunny', web: 'wb_sunny' }} size={54} tintColor={colors.goldLight} />
            </View>
          </Pressable>

          <Pressable accessibilityRole="button" onPress={() => router.push('/purposes')} style={styles.purposeCard}>
            <View style={styles.purposeIcon}>
              <SymbolView name={{ ios: 'target', android: 'track_changes', web: 'track_changes' }} size={28} tintColor={colors.forest} />
            </View>
            <View style={styles.purposeCopy}>
              <Text style={styles.sectionLabel}>MEUS PROPÓSITOS</Text>
              <Text style={styles.purposeTitle}>Orar 15 minutos hoje</Text>
              <Text style={styles.purposeText}>3 atividades concluídas esta semana</Text>
            </View>
            <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} size={20} tintColor={colors.muted} />
          </Pressable>

          <Pressable accessibilityRole="button" onPress={() => router.push('/explore')} style={styles.bibleCard}>
            <View>
              <Text style={styles.sectionLabel}>ACESSO À BÍBLIA</Text>
              <Text style={styles.bibleTitle}>Continue lendo</Text>
              <Text style={styles.bibleVerse}>Salmos 23</Text>
            </View>
            <View style={styles.bibleIcon}>
              <SymbolView name={{ ios: 'book.fill', android: 'menu_book', web: 'menu_book' }} size={32} tintColor={colors.gold} />
            </View>
          </Pressable>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Suas áreas</Text>
            <Text style={styles.sectionCaption}>Cultive sua fé em comunidade</Text>
          </View>

          <View style={styles.grid}>
            {areas.map((area) => (
              <Pressable
                key={area.title}
                accessibilityRole="button"
                onPress={() => router.push(area.route)}
                style={({ pressed }) => [styles.areaCard, pressed && styles.pressed]}>
                <View style={[styles.areaIcon, { backgroundColor: area.accent }]}>
                  <SymbolView name={area.icon as any} size={27} tintColor={colors.forest} />
                </View>
                <View style={styles.areaCopy}>
                  <Text style={styles.areaTitle}>{area.title}</Text>
                  <Text style={styles.areaSubtitle}>{area.subtitle}</Text>
                </View>
                <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} size={17} tintColor={colors.muted} />
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.cream },
  scrollContent: { alignItems: 'center' },
  content: { width: '100%', maxWidth: MaxContentWidth, paddingHorizontal: Spacing.four },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 },
  brand: { color: colors.gold, fontSize: 12, fontWeight: '900', letterSpacing: 3, marginBottom: 5 },
  greeting: { color: colors.forest, fontSize: 25, fontWeight: '800' },
  avatarButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.white, borderWidth: 1, borderColor: '#E8E3D7', alignItems: 'center', justifyContent: 'center' },
  journeyCard: { minHeight: 184, borderRadius: 28, backgroundColor: colors.forest, flexDirection: 'row', padding: 22, overflow: 'hidden', marginBottom: 14 },
  journeyContent: { flex: 1, zIndex: 1 },
  journeyTag: { flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 12 },
  journeyTagText: { color: colors.goldLight, fontSize: 10, fontWeight: '900', letterSpacing: 1.2 },
  journeyTitle: { color: colors.white, fontSize: 24, fontWeight: '800' },
  journeyText: { color: '#DCE7E1', fontSize: 14, lineHeight: 21, marginTop: 7, maxWidth: 260 },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 17 },
  progressTrack: { height: 5, width: 112, borderRadius: 3, backgroundColor: 'rgba(255,255,255,.18)', overflow: 'hidden' },
  progressFill: { width: '43%', height: '100%', backgroundColor: colors.gold },
  progressText: { color: colors.goldLight, fontSize: 11, fontWeight: '700' },
  journeyIcon: { width: 84, height: 84, borderRadius: 42, backgroundColor: colors.forestLight, alignItems: 'center', justifyContent: 'center', marginLeft: 4, alignSelf: 'center' },
  purposeCard: { minHeight: 92, borderRadius: 22, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', padding: 14, marginBottom: 14 },
  purposeIcon: { width: 58, height: 58, borderRadius: 18, backgroundColor: colors.paleGold, alignItems: 'center', justifyContent: 'center' },
  purposeCopy: { flex: 1, marginHorizontal: 12 },
  sectionLabel: { color: colors.gold, fontSize: 9, fontWeight: '900', letterSpacing: 1.3 },
  purposeTitle: { color: colors.forest, fontSize: 16, fontWeight: '800', marginTop: 3 },
  purposeText: { color: colors.muted, fontSize: 12, marginTop: 3 },
  bibleCard: { height: 112, borderRadius: 22, backgroundColor: '#F1EDE2', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 24 },
  bibleTitle: { color: colors.forest, fontSize: 19, fontWeight: '800', marginTop: 6 },
  bibleVerse: { color: colors.muted, fontSize: 13, marginTop: 4 },
  bibleIcon: { width: 62, height: 62, borderRadius: 31, backgroundColor: colors.forest, alignItems: 'center', justifyContent: 'center' },
  sectionHeader: { marginBottom: 12 },
  sectionTitle: { color: colors.forest, fontSize: 21, fontWeight: '800' },
  sectionCaption: { color: colors.muted, fontSize: 13, marginTop: 3 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  areaCard: { width: Platform.OS === 'web' ? 'calc(25% - 9px)' as any : '48%', minHeight: 142, borderRadius: 22, backgroundColor: colors.white, padding: 14, justifyContent: 'space-between' },
  pressed: { opacity: 0.72, transform: [{ scale: 0.98 }] },
  areaIcon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  areaCopy: { flex: 1, justifyContent: 'flex-end', paddingRight: 18 },
  areaTitle: { color: colors.forest, fontSize: 15, fontWeight: '800' },
  areaSubtitle: { color: colors.muted, fontSize: 11, marginTop: 3 },
});
