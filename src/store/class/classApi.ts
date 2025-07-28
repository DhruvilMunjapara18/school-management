import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";

export interface ClassItem {
  id: string;
  name: string;
  academicYear: string;
  status: number;
  createdAt: string;
}

export interface ClassRequest {
  name: string;
  academicYear: string;
}

export interface ClassResponse {
  status: number;
  message: string;
  data: ClassItem;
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

export interface ClassListResponse {
  status: number;
  data: {
    items: ClassItem[];
    meta: Meta;
  };
}

export const createClassApi = createApi({
  reducerPath: "createClassApi",
  baseQuery: authBaseQuery,
  endpoints: (builder) => ({
    // add new class
    addClass: builder.mutation<ClassResponse, ClassRequest>({
      query: (Credential) => ({
        url: "/class",
        method: "POST",
        body: Credential,
      }),
    }),

    // get class list
    getClassList: builder.query<
      ClassListResponse,
      { page: number; search: string }
    >({
      query: ({ page, search }) => ({
        url: `/class?page=${page}&limit=10&search=${search}`,
        method: "GET",
      }),
      keepUnusedDataFor: 0,
    }),

    // delete class list
    deleteClass: builder.mutation({
      query: (id) => ({
        url: `/class/${id}`,
        method: "DELETE",
      }),
    }),

    // edit class list
    editClass: builder.mutation<
      ClassListResponse,
      { id: string } & ClassRequest
    >({
      query: ({ id, ...body }) => ({
        url: `/class/${id}`,
        method: "PATCH",
        body,
      }),
    }),

    // single get class
    getSingleClass: builder.query<ClassResponse, string>({
      query: (id) => ({
        url: `/class/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useAddClassMutation,
  useGetClassListQuery,
  useDeleteClassMutation,
  useEditClassMutation,
  useGetSingleClassQuery,
} = createClassApi;
