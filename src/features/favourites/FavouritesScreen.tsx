import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { FlatList, StyleSheet } from 'react-native';
import { StatusView } from '../../components/StatusView';
import type { TabParamList } from '../../navigation/types';
import { useAppSelector } from '../../store/hooks';
import { colors, spacing } from '../../theme/theme';
import { CountryCard } from '../countries/CountryCard';

type Props = BottomTabScreenProps<TabParamList, 'Favourites'>;

export function FavouritesScreen({ navigation }: Props) {
  const favourites = useAppSelector((state) => state.favourites.items);

  if (favourites.length === 0) {
    return <StatusView type="empty" message="No favourites yet. Tap the heart on a country to save it." />;
  }

  return (
    <FlatList
      data={favourites}
      keyExtractor={(item) => item.code}
      renderItem={({ item }) => (
        <CountryCard
          country={item}
          // Open Details inside the Home tab's stack (initial: false keeps the list behind it).
          onPress={() =>
            navigation.navigate('HomeTab', {
              screen: 'CountryDetails',
              params: { code: item.code },
              initial: false,
            })
          }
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
