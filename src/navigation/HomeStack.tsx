import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LogoutButton } from '../features/auth/LogoutButton';
import { CountryDetailsScreen } from '../features/countries/CountryDetailsScreen';
import { CountryListScreen } from '../features/countries/CountryListScreen';
import { useAppSelector } from '../store/hooks';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeStack() {
  const firstName = useAppSelector((state) => state.auth.firstName);

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="CountryList"
        component={CountryListScreen}
        options={{
          title: firstName ? `Hi, ${firstName}` : 'Countries',
          headerRight: () => <LogoutButton />,
        }}
      />
      <Stack.Screen name="CountryDetails" component={CountryDetailsScreen} options={{ title: 'Details' }} />
    </Stack.Navigator>
  );
}
