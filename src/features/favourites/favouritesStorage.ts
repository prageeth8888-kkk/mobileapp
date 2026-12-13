import AsyncStorage from '@react-native-async-storage/async-storage';
import type { CountrySummary } from '../countries/types';

const KEY = 'favourites';

export async function loadFavourites(): Promise<CountrySummary[]> {
  try {
    const json = await AsyncStorage.getItem(KEY);
    return json ? JSON.parse(json) : [];
  } catch {
    return []; // broken or missing data: start with no favourites
  }
}

export async function saveFavourites(items: CountrySummary[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(items));
}
