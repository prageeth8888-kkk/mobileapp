import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/Button';
import type { HomeStackParamList } from '../../navigation/types';
import { colors, spacing } from '../../theme/theme';

type Props = NativeStackScreenProps<HomeStackParamList, 'CountryList'>;

export function CountryListScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text>Countries (coming soon)</Text>
      <Button title="Open Canada" onPress={() => navigation.navigate('CountryDetails', { code: 'CAN' })} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.md, gap: spacing.md, backgroundColor: colors.background },
});
