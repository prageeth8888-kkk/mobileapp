import { NavigationContainer } from '@react-navigation/native';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { sessionRestored } from '../features/auth/authSlice';
import { loadSession } from '../features/auth/session';
import { startFavouritesSync } from '../store';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { colors } from '../theme/theme';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';

export function RootNavigator() {
  const dispatch = useAppDispatch();
  const { token, restored } = useAppSelector((state) => state.auth);

  // On startup, load saved favourites and check if a token was saved last time.
  useEffect(() => {
    startFavouritesSync();
    loadSession().then((session) => dispatch(sessionRestored(session)));
  }, [dispatch]);

  if (!restored) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return <NavigationContainer>{token ? <MainTabs /> : <AuthStack />}</NavigationContainer>;
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
});
