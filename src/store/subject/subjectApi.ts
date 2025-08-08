import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";

export interface Subject {
  id: string;
  name: string;
  code: string;
  createdAt: string;
}

export interface SubjectRequest {
  name: string;
  code: string;
}

export interface SubjectResponse {
  status: number;
  message: string;
  data: Subject;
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
export interface SubjectListResponse {
  status: number;
  message: string;
  data: {
    items: Subject[];
    meta: Meta;
  };
}

export const createSubjectApi = createApi({
  reducerPath: "createSubjectApi",
  baseQuery: authBaseQuery,
  endpoints: (builder) => ({
    addSubject: builder.mutation<SubjectResponse, SubjectRequest>({
      query: (Credential) => ({
        url: "/subject",
        method: "POST",
        body: Credential,
      }),
    }),

    // get subject list
    getSubjectList: builder.query<SubjectListResponse, any>({
      query: (params) => ({
        url: "/subject",
        method: "GET",
        params: params,
      }),
      keepUnusedDataFor: 0,
    }),

    // delete subject list
    deleteSubject: builder.mutation<SubjectResponse, string>({
      query: (id) => ({
        url: `/subject/${id}`,
        method: "DELETE",
      }),
    }),

    //  edit subject list
    editSubject: builder.mutation<
      SubjectResponse,
      { id: string } & SubjectRequest
    >({
      query: ({ id, ...body }) => ({
        url: `/subject/${id}`,
        method: "PATCH",
        body,
      }),
    }),

    // single get subject

    getSingleSubject: builder.query<SubjectResponse, number>({
      query: (id) => ({
        url: `/subject/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useAddSubjectMutation,
  useGetSubjectListQuery,
  useDeleteSubjectMutation,
  useEditSubjectMutation,
  useGetSingleSubjectQuery,
} = createSubjectApi;
