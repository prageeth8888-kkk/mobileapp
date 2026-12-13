import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import type { HomeStackParamList } from '../../navigation/types';
import { colors, spacing } from '../../theme/theme';

type Props = NativeStackScreenProps<HomeStackParamList, 'CountryDetails'>;

export function CountryDetailsScreen({ route }: Props) {
  return (
    <View style={styles.container}>
      <Text>Details for {route.params.code} (coming soon)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.md, backgroundColor: colors.background },
});
