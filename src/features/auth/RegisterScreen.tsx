import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useForm } from 'react-hook-form';
import { Alert, ScrollView, StyleSheet, Text } from 'react-native';
import { Button } from '../../components/Button';
import { FormInput } from '../../components/FormInput';
import type { AuthStackParamList } from '../../navigation/types';
import { colors, fontSize, spacing } from '../../theme/theme';
import { getErrorMessage, useRegisterMutation } from './authApi';
import { registerSchema, type RegisterForm } from './schemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const [register, { isLoading, error }] = useRegisterMutation();
  const { control, handleSubmit } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { firstName: '', lastName: '', username: '', email: '', password: '' },
  });

  const onSubmit = async (values: RegisterForm) => {
    try {
      await register(values).unwrap();
      Alert.alert('Account created', 'You can now log in.');
      navigation.navigate('Login');
    } catch {
      // the error message below comes from the mutation's `error`
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <FormInput control={control} name="firstName" label="First name" autoCapitalize="words" />
      <FormInput control={control} name="lastName" label="Last name" autoCapitalize="words" />
      <FormInput control={control} name="username" label="Username" />
      <FormInput control={control} name="email" label="Email" keyboardType="email-address" />
      <FormInput control={control} name="password" label="Password" secureTextEntry />

      {error && <Text style={styles.error}>{getErrorMessage(error)}</Text>}

      <Button title="Register" icon="user-plus" onPress={handleSubmit(onSubmit)} loading={isLoading} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, gap: spacing.md, backgroundColor: colors.background, flexGrow: 1 },
  error: { fontSize: fontSize.sm, color: colors.danger },
});
