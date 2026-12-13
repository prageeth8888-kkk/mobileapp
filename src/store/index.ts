import { configureStore } from '@reduxjs/toolkit';
import { authApi } from '../features/auth/authApi';
import authReducer from '../features/auth/authSlice';
import { countriesApi } from '../features/countries/countriesApi';
import favouritesReducer, { setFavourites } from '../features/favourites/favouritesSlice';
import { loadFavourites, saveFavourites } from '../features/favourites/favouritesStorage';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    favourites: favouritesReducer,
    [authApi.reducerPath]: authApi.reducer,
    [countriesApi.reducerPath]: countriesApi.reducer,
  },
  middleware: (getDefault) => getDefault().concat(authApi.middleware, countriesApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Load saved favourites once at startup, then save them whenever they change.
let started = false;
export async function startFavouritesSync() {
  if (started) return;
  started = true;

  store.dispatch(setFavourites(await loadFavourites()));

  let last = store.getState().favourites.items;
  store.subscribe(() => {
    const items = store.getState().favourites.items;
    if (items !== last) {
      last = items;
      saveFavourites(items);
    }
  });
}
