import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";

export interface TeacherSubjectRequest {
  userId: number;
  subjectId: number;
  classId: number;
}

export interface TeacherSubjectItem {
  id: string;
  userId: number;
  subjectId: number;
  classId: number;
  subjectName: string;
  subjectCode: number;
  className: string;
  classAcademicYear: string;
  TeacherfirstName: string;
  TeacherLastName: string;
  status: number;
  createdAt: string;
}

export interface TeacherSubjectResponse {
  status: number;
  message: string;
  data: TeacherSubjectItem;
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

export interface TeacherSubjectListResponse {
  status: number;
  message: string;
  error?: string;
  data: {
    items: TeacherSubjectItem[];
    meta: Meta;
  };
}

export const createTeacherSubjectApi = createApi({
  reducerPath: "createTeacherSubjectApi",
  baseQuery: authBaseQuery,
  endpoints: (builder) => ({
    addTeacherSubject: builder.mutation<TeacherSubjectResponse, TeacherSubjectRequest>({
      query: (Credential) => ({
        url: "/teacher-subject",
        method: "POST",
        body: Credential,
      }),
    }),
    getTeacherSubject: builder.query<TeacherSubjectListResponse, any>({
      query: (params) => ({
        url: "/teacher-subject",
        method: "GET",
        params: params,
      }),
      keepUnusedDataFor: 0,
    }),
    editTeacherSubject: builder.mutation<TeacherSubjectResponse, {id:string} & TeacherSubjectRequest>({
      query: ({ id, ...body }) => ({
        url: `/teacher-subject/${id}`,
        method: "PATCH",
        body,
      }),
    }),
    deleteTeacherSubject: builder.mutation<TeacherSubjectResponse, string>({
      query: (id) => ({
        url: `/teacher-subject/${id}`,
        method: "DELETE",
      }),
    }),
      getSingleTeacherSubject: builder.query<TeacherSubjectResponse, string>({
             query:(id)=>({
                 url: `/teacher-subject/${id}`,
                 method: "GET"
             })
         })
  }),
});

export const {
  useAddTeacherSubjectMutation,
  useGetTeacherSubjectQuery,
  useEditTeacherSubjectMutation,
  useDeleteTeacherSubjectMutation,
  useGetSingleTeacherSubjectQuery
} = createTeacherSubjectApi;
