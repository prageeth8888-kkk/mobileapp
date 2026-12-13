import type { NavigatorScreenParams } from '@react-navigation/native';

// Screens shown before the user logs in.
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

// The Home tab is a stack: List → Details. Details only gets the country code.
export type HomeStackParamList = {
  CountryList: undefined;
  CountryDetails: { code: string };
};

// Bottom tabs shown after login.
export type TabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  Favourites: undefined;
};
