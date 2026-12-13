import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Platform } from 'react-native';
import type { ApiCountry, ApiListResponse, CountryDetails, CountrySummary } from './types';

const API_KEY = process.env.EXPO_PUBLIC_RESTCOUNTRIES_KEY;
const LIST_FIELDS = 'names.common,codes.alpha_3,flag.url_png,region';
const DETAIL_FIELDS = `${LIST_FIELDS},capitals,population`;
const MAX_PER_REQUEST = 100; // the free plan allows at most 100 countries per request

function toSummary(country: ApiCountry): CountrySummary {
  return {
    code: country.codes.alpha_3,
    name: country.names.common,
    flag: country.flag.url_png,
    region: country.region,
  };
}

export const countriesApi = createApi({
  reducerPath: 'countriesApi',
  baseQuery: fetchBaseQuery({
    // In the browser, go through the dev server (see metro.config.js), because the API blocks localhost.
    baseUrl: Platform.OS === 'web' ? '/restcountries' : 'https://api.restcountries.com/countries/v5',
    prepareHeaders: (headers) => {
      if (API_KEY) headers.set('Authorization', `Bearer ${API_KEY}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    // Loads ALL countries (about 250) in blocks of 100.
    // The screen then shows them 20 at a time (see pagination.ts).
    getCountries: builder.query<CountrySummary[], void>({
      async queryFn(_arg, _api, _extra, baseQuery) {
        const all: CountrySummary[] = [];
        for (let offset = 0; offset < 1000; offset += MAX_PER_REQUEST) {
          const result = await baseQuery(
            `?limit=${MAX_PER_REQUEST}&offset=${offset}&response_fields=${LIST_FIELDS}`,
          );
          if (result.error) return { error: result.error };

          const countries = (result.data as ApiListResponse).data.objects;
          // A few places (e.g. Abkhazia) have no 3-letter code, so Details can't open them: skip those.
          all.push(...countries.filter((c) => c.codes.alpha_3).map(toSummary));
          if (countries.length < MAX_PER_REQUEST) break; // last block reached
        }
        return { data: all };
      },
    }),

    getCountry: builder.query<CountryDetails | null, string>({
      query: (code) => `/codes.alpha_3/${code}?response_fields=${DETAIL_FIELDS}`,
      transformResponse: (response: ApiListResponse) => {
        const country = response.data.objects[0];
        if (!country) return null;
        return {
          ...toSummary(country),
          capital: country.capitals?.map((c) => c.name).join(', ') || 'None',
          population: country.population ?? 0,
        };
      },
    }),
  }),
});

export const { useGetCountriesQuery, useGetCountryQuery } = countriesApi;

// The API sends errors like { errors: [{ message: 'Authorization key required.' }] }.
export function getApiErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'data' in error) {
    const data = error.data as { errors?: { message: string }[] } | undefined;
    if (data?.errors?.[0]?.message) return data.errors[0].message;
  }
  return 'Could not load countries. Check your internet connection.';
}
