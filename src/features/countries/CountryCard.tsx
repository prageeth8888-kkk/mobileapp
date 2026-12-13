import { Feather } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, spacing, touchSize } from '../../theme/theme';
import type { CountrySummary } from './types';

type Props = {
  country: CountrySummary;
  onPress: () => void;
};

export function CountryCard({ country, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Image source={{ uri: country.flag }} style={styles.flag} />
      <View style={styles.info}>
        <Text style={styles.name}>{country.name}</Text>
        <Text style={styles.region}>{country.region}</Text>
      </View>
      <Feather name="chevron-right" size={20} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: touchSize,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: 12,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: { opacity: 0.7 },
  flag: { width: 56, height: 36, borderRadius: 4, backgroundColor: colors.border },
  info: { flex: 1 },
  name: { fontSize: fontSize.md, fontWeight: '600', color: colors.text },
  region: { fontSize: fontSize.sm, color: colors.muted },
});
