import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useForm } from 'react-hook-form';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { Button } from '../../components/Button';
import { FormInput } from '../../components/FormInput';
import type { AuthStackParamList } from '../../navigation/types';
import { useAppDispatch } from '../../store/hooks';
import { colors, fontSize, spacing } from '../../theme/theme';
import { getErrorMessage, useLoginMutation } from './authApi';
import { loggedIn } from './authSlice';
import { loginSchema, type LoginForm } from './schemas';
import { saveSession } from './session';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const [login, { isLoading, error }] = useLoginMutation();
  const { control, handleSubmit } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = async (values: LoginForm) => {
    try {
      const user = await login(values).unwrap();
      const session = { token: user.accessToken, firstName: user.firstName };
      await saveSession(session);
      dispatch(loggedIn(session)); // switches the app to the tabs
    } catch {
      // the error message below comes from the mutation's `error`
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Passport</Text>
      <Text style={styles.hint}>Demo account: emilys / emilyspass</Text>

      <FormInput control={control} name="username" label="Username" />
      <FormInput control={control} name="password" label="Password" secureTextEntry />

      {error && <Text style={styles.error}>{getErrorMessage(error)}</Text>}

      <Button title="Log in" icon="log-in" onPress={handleSubmit(onSubmit)} loading={isLoading} />
      <Button title="Create an account" variant="outline" onPress={() => navigation.navigate('Register')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, gap: spacing.md, backgroundColor: colors.background, flexGrow: 1 },
  title: { fontSize: fontSize.xl, fontWeight: '700', color: colors.text },
  hint: { fontSize: fontSize.sm, color: colors.muted },
  error: { fontSize: fontSize.sm, color: colors.danger },
});
