import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../../theme/theme';

export function FavouritesScreen() {
  return (
    <View style={styles.container}>
      <Text>Favourites (coming soon)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.md, backgroundColor: colors.background },
});
