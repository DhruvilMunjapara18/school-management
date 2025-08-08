import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  password: string;
  dob: string;
  phoneNumber: string;
  role: string;
  status: boolean;
  createdAt: string;
}

export interface UserRequest {
  firstName: string;
  lastName: string;
  email?: string;
  gender: string;
  password?: string;
  dob: string;
  phoneNumber: string;
}
export interface UserResponse {
  status: number;
  message: string;
  data: User;
  error: string;
}

export interface Meta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface UserListResponse {
  message: string;
  data: {
    items: User[];
    meta: Meta;
  };
}

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: authBaseQuery,
  endpoints: (builder) => ({
    getUser: builder.query<UserListResponse, any>({
      query: (params) => ({
        url: "/user",
        method: "GET",
        params: params,
      }),
      keepUnusedDataFor:0
    }),

    deleteUser: builder.mutation<UserResponse, string>({
      query: (id) => ({
        url: `/user/${id}`,
        method: "DELETE",
      }),
    }),

    editUser: builder.mutation<
      UserResponse,
      { id: string | undefined } & UserRequest
    >({
      query: ({ id, ...body }) => ({
        url: `/user/super-admin/${id}`,
        method: "PATCH",
        body,
      }),
    }),

    getSingleUser: builder.query<UserResponse, number>({
      query: (id) => ({
        url: `/user/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetUserQuery,
  useDeleteUserMutation,
  useEditUserMutation,
  useGetSingleUserQuery,
} = userApi;
