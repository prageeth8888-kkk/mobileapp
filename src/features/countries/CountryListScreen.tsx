import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, StyleSheet } from 'react-native';
import { StatusView } from '../../components/StatusView';
import type { HomeStackParamList } from '../../navigation/types';
import { colors, spacing } from '../../theme/theme';
import { CountryCard } from './CountryCard';
import { getApiErrorMessage, useGetCountriesQuery } from './countriesApi';

type Props = NativeStackScreenProps<HomeStackParamList, 'CountryList'>;

export function CountryListScreen({ navigation }: Props) {
  const { data, isLoading, error, refetch } = useGetCountriesQuery();

  if (isLoading) return <StatusView type="loading" />;
  if (error && !data) {
    return <StatusView type="error" message={getApiErrorMessage(error)} onRetry={refetch} />;
  }
  if (!data || data.length === 0) return <StatusView type="empty" message="No countries found." />;

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.code}
      renderItem={({ item }) => (
        <CountryCard
          country={item}
          onPress={() => navigation.navigate('CountryDetails', { code: item.code })}
        />
      )}
      contentContainerStyle={styles.list}
      style={styles.screen}
    />
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background },
  list: { padding: spacing.md, gap: spacing.sm },
});
