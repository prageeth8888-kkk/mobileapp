import * as SecureStore from 'expo-secure-store';

// The token is stored in the device's secure storage (Keychain / Keystore),
// not in AsyncStorage, because it is a secret.
const TOKEN_KEY = 'token';
const NAME_KEY = 'firstName';

export type Session = { token: string; firstName: string };

export async function saveSession(session: Session) {
  await SecureStore.setItemAsync(TOKEN_KEY, session.token);
  await SecureStore.setItemAsync(NAME_KEY, session.firstName);
}

export async function loadSession(): Promise<Session | null> {
  const token = await SecureStore.getItemAsync(TOKEN_KEY);
  const firstName = await SecureStore.getItemAsync(NAME_KEY);
  return token ? { token, firstName: firstName ?? '' } : null;
}

export async function clearSession() {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
  await SecureStore.deleteItemAsync(NAME_KEY);
}
