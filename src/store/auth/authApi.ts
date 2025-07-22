import { createApi } from '@reduxjs/toolkit/query/react';
import { authBaseQuery } from '../fetchBaseQueryFunction';

export interface Login {
    email: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    data: string;
    message: string;
    status: number;
}

export const authApi = createApi({
    reducerPath: 'authApi',
    baseQuery: authBaseQuery,
    endpoints: (builder) => ({
        login: builder.mutation<LoginResponse, Login>({
            query: (credentials) => ({
                url: '/auth/login',
                method: 'POST',
                body: credentials,
            }),
        }),
    }),
});


export const { useLoginMutation } = authApi;
