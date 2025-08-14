import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";

export interface ClassSubjectRequest {
  classId: number;
  subjectId: number;
}

export interface ClassSubjectItem {
  id: string;
  classId: number;
  subjectId: number;
  className: string;
  academicYear: string;
  subjectName: string;
  subjectCode: number;
  status: number;
  createdAt: string;
}

export interface ClassSubjectResponse {
  status: number;
  message: string;
  data: ClassSubjectItem;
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

export interface ClassSUbjectListResponse {
  status: number;
  message: string;
  error?: string;
  data: {
    items: ClassSubjectItem[];
    meta: Meta;
  };
}

export const createClassSubjectApi = createApi({
  reducerPath: "createClassSubjectApi",
  baseQuery: authBaseQuery,
  endpoints: (builder) => ({
    // add class subject
    addClassSubject: builder.mutation<
      ClassSubjectResponse,
      ClassSubjectRequest
    >({
      query: (Credential) => ({
        url: "/class-subject",
        method: "POST",
        body: Credential,
      }),
    }),

    // get class subject
    getClassSubject: builder.query<ClassSUbjectListResponse, any>({
      query: (params) => ({
        url: "/class-subject",
        method: "GET",
        params: params,
      }),
      keepUnusedDataFor: 0,
    }),

    // edit class subject
    editClassSubject: builder.mutation<
      ClassSubjectResponse,
      { id: string } & ClassSubjectRequest
    >({
      query: ({ id, ...body }) => ({
        url: `/class-subject/${id}`,
        method: "PATCH",
        body,
      }),
    }),

    // delete class subject
    deleteClassSubject: builder.mutation<ClassSubjectResponse, string>({
      query: (id) => ({
        url: `/class-subject/${id}`,
        method: "DELETE",
      }),
    }),

    // get single class subject
    getSingleClassSubject: builder.query<ClassSubjectResponse, number>({
      query: (id) => ({
        url: `/class-subject/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useAddClassSubjectMutation,
  useGetClassSubjectQuery,
  useEditClassSubjectMutation,
  useDeleteClassSubjectMutation,
  useGetSingleClassSubjectQuery,
} = createClassSubjectApi;
