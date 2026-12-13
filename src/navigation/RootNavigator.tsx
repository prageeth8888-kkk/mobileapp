import { NavigationContainer } from '@react-navigation/native';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';

// Temporary until real login is added.
const isLoggedIn = true;

export function RootNavigator() {
  return <NavigationContainer>{isLoggedIn ? <MainTabs /> : <AuthStack />}</NavigationContainer>;
}
