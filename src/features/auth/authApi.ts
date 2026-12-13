import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { LoginForm, RegisterForm } from './schemas';

type LoginResponse = {
  accessToken: string;
  firstName: string;
};

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginForm>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
    }),
    register: builder.mutation<{ id: number }, RegisterForm>({
      query: (body) => ({ url: '/users/add', method: 'POST', body }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;

// DummyJSON sends errors like { message: 'Invalid credentials' }.
export function getErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'data' in error) {
    const data = error.data as { message?: string } | undefined;
    if (data?.message) return data.message;
  }
  return 'Something went wrong. Please try again.';
}
