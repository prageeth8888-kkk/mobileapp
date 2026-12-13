import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CountryDetailsScreen } from '../features/countries/CountryDetailsScreen';
import { CountryListScreen } from '../features/countries/CountryListScreen';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="CountryList" component={CountryListScreen} options={{ title: 'Countries' }} />
      <Stack.Screen name="CountryDetails" component={CountryDetailsScreen} options={{ title: 'Details' }} />
    </Stack.Navigator>
  );
}
