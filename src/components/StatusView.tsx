import { Feather } from '@expo/vector-icons';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, spacing } from '../theme/theme';
import { Button } from './Button';

type Props =
  | { type: 'loading' }
  | { type: 'error'; message: string; onRetry: () => void }
  | { type: 'empty'; message: string };

// Full-screen loading, error and empty states.
export function StatusView(props: Props) {
  return (
    <View style={styles.center}>
      {props.type === 'loading' && <ActivityIndicator size="large" color={colors.primary} />}

      {props.type === 'error' && (
        <>
          <Feather name="alert-circle" size={40} color={colors.danger} />
          <Text style={styles.text}>{props.message}</Text>
          <Button title="Retry" icon="refresh-cw" onPress={props.onRetry} />
        </>
      )}

      {props.type === 'empty' && (
        <>
          <Feather name="inbox" size={40} color={colors.muted} />
          <Text style={styles.text}>{props.message}</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.background,
  },
  text: { fontSize: fontSize.md, color: colors.muted, textAlign: 'center' },
});
