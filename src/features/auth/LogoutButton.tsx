import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';
import { useAppDispatch } from '../../store/hooks';
import { colors, touchSize } from '../../theme/theme';
import { loggedOut } from './authSlice';
import { clearSession } from './session';

export function LogoutButton() {
  const dispatch = useAppDispatch();

  const logout = async () => {
    await clearSession();
    dispatch(loggedOut()); // switches the app back to the Login screen
  };

  return (
    <Pressable onPress={logout} style={styles.button} accessibilityLabel="Log out">
      <Feather name="log-out" size={22} color={colors.primary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { width: touchSize, height: touchSize, alignItems: 'center', justifyContent: 'center' },
});
