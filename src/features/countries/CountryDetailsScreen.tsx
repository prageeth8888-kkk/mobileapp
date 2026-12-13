import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/Button';
import { StatusView } from '../../components/StatusView';
import type { HomeStackParamList } from '../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { colors, fontSize, spacing } from '../../theme/theme';
import { toggleFavourite } from '../favourites/favouritesSlice';
import { getApiErrorMessage, useGetCountryQuery } from './countriesApi';

type Props = NativeStackScreenProps<HomeStackParamList, 'CountryDetails'>;

export function CountryDetailsScreen({ route }: Props) {
  const { code } = route.params; // only the code is passed in; we fetch the rest
  const { data: country, isLoading, error, refetch } = useGetCountryQuery(code);
  const dispatch = useAppDispatch();
  const isFavourite = useAppSelector((state) => state.favourites.items.some((c) => c.code === code));

  if (isLoading) return <StatusView type="loading" />;
  if (error) return <StatusView type="error" message={getApiErrorMessage(error)} onRetry={refetch} />;
  if (!country) return <StatusView type="empty" message="Country not found." />;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: country.flag }} style={styles.flag} resizeMode="contain" />
      <Text style={styles.name}>{country.name}</Text>

      <View style={styles.card}>
        <Row label="Capital" value={country.capital} />
        <Row label="Region" value={country.region} />
        <Row label="Population" value={country.population.toLocaleString()} />
      </View>

      <Button
        title={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
        icon="heart"
        variant={isFavourite ? 'outline' : 'primary'}
        onPress={() =>
          dispatch(
            toggleFavourite({
              code: country.code,
              name: country.name,
              flag: country.flag,
              region: country.region,
            }),
          )
        }
      />
    </ScrollView>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, gap: spacing.md, backgroundColor: colors.background, flexGrow: 1 },
  flag: { width: '100%', height: 200 },
  name: { fontSize: fontSize.xl, fontWeight: '700', color: colors.text, textAlign: 'center' },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md },
  label: { fontSize: fontSize.md, color: colors.muted },
  value: { fontSize: fontSize.md, color: colors.text, fontWeight: '600', flexShrink: 1, textAlign: 'right' },
});
