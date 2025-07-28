import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";

export interface ClassItem {
  id: string;
  name: string;
  academicYear: string;
  status: boolean;
  createdAt: string;
  data: {
    name: string;
    academicYear: string;
  };
}

export interface Class {
  name: string;
  academicYear: string;
}

export interface AddClassResponse {
  name: string;
  academicYear: string;
}

export interface ClassListResponse {
  data: {
    items: ClassItem[];
    meta?: any;
  };
}

export const createClassApi = createApi({
  reducerPath: "createClassApi",
  baseQuery: authBaseQuery,
  endpoints: (builder) => ({
    // add new class
    addClass: builder.mutation<any, AddClassResponse>({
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
      keepUnusedDataFor:0
    }),

    // delete class list
    deleteClass: builder.mutation({
      query: (id) => ({
        url: `/class/${id}`,
        method: "DELETE",
      }),
    }),

    // edit class list
    editClass: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/class/${id}`,
        method: "PATCH",
        body,
      }),
    }),

    // single get class
    getSingleClass: builder.query<ClassItem, number>({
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
