import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { StatusView } from '../../components/StatusView';
import type { HomeStackParamList } from '../../navigation/types';
import { colors, fontSize, spacing } from '../../theme/theme';
import { CountryCard } from './CountryCard';
import { getApiErrorMessage, useGetCountriesQuery } from './countriesApi';
import { addNextPage } from './pagination';
import type { CountrySummary } from './types';

type Props = NativeStackScreenProps<HomeStackParamList, 'CountryList'>;

export function CountryListScreen({ navigation }: Props) {
  const { data, isLoading, error, refetch } = useGetCountriesQuery();
  const [shown, setShown] = useState<CountrySummary[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Before the first scroll (or after a refresh) show the first page.
  const items = shown.length > 0 ? shown : addNextPage([], data ?? []);
  const total = new Set(data?.map((c) => c.code)).size; // unique countries
  const hasMore = items.length < total;

  const loadMore = () => {
    if (data && hasMore) setShown(addNextPage(items, data));
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setShown([]); // go back to the first page
    setRefreshing(false);
  };

  if (isLoading) return <StatusView type="loading" />;
  if (error && !data) {
    return <StatusView type="error" message={getApiErrorMessage(error)} onRetry={refetch} />;
  }
  if (items.length === 0) return <StatusView type="empty" message="No countries found." />;

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.code}
      renderItem={({ item }) => (
        <CountryCard
          country={item}
          onPress={() => navigation.navigate('CountryDetails', { code: item.code })}
        />
      )}
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      refreshing={refreshing}
      onRefresh={onRefresh}
      ListFooterComponent={
        hasMore ? (
          <View style={styles.footer}>
            <ActivityIndicator color={colors.primary} />
            <Text style={styles.footerText}>Loading more...</Text>
          </View>
        ) : undefined
      }
      contentContainerStyle={styles.list}
      style={styles.screen}
    />
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background },
  list: { padding: spacing.md, gap: spacing.sm },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
  },
  footerText: { fontSize: fontSize.sm, color: colors.muted },
});
