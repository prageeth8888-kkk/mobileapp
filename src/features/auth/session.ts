import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// On phones the token is stored in secure storage (Keychain / Keystore),
// not in AsyncStorage, because it is a secret.
// SecureStore doesn't exist in web browsers, so on web (for local testing only)
// we fall back to the browser's localStorage.
const TOKEN_KEY = 'token';
const NAME_KEY = 'firstName';
const isWeb = Platform.OS === 'web';

async function setItem(key: string, value: string) {
  if (isWeb) localStorage.setItem(key, value);
  else await SecureStore.setItemAsync(key, value);
}

async function getItem(key: string) {
  return isWeb ? localStorage.getItem(key) : SecureStore.getItemAsync(key);
}

async function deleteItem(key: string) {
  if (isWeb) localStorage.removeItem(key);
  else await SecureStore.deleteItemAsync(key);
}

export type Session = { token: string; firstName: string };

export async function saveSession(session: Session) {
  await setItem(TOKEN_KEY, session.token);
  await setItem(NAME_KEY, session.firstName);
}

export async function loadSession(): Promise<Session | null> {
  const token = await getItem(TOKEN_KEY);
  const firstName = await getItem(NAME_KEY);
  return token ? { token, firstName: firstName ?? '' } : null;
}

export async function clearSession() {
  await deleteItem(TOKEN_KEY);
  await deleteItem(NAME_KEY);
}
