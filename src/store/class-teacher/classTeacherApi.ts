import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";


export interface ClassTeacherItem{
  id: string;
  classId: number;
  userId: number ;
  className: string;
  academicYear: string;
  firstName: string;
  lastName: string;
  status: number;
  createdAt: string;
}
export interface ClassTeacherRequest {
  classId: number;
  userId: number;
}

export interface ClassTeacherResponse{
   status: number;
   message: string;
   data:ClassTeacherItem;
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

export interface ClassTeacherListResponse {
  status: number;
  message: string;
  error? : string;
  data: {
    items: ClassTeacherItem[];
    meta: Meta;
  };
}

export const createClassTeacherApi = createApi({
  reducerPath: "createClassTeacherApi",
  baseQuery: authBaseQuery,
  endpoints: (builder) => ({
    addClassTeacher: builder.mutation<ClassTeacherResponse, ClassTeacherRequest>({
      query: (Credential) => ({
        url: "/class-teacher",
        method: "POST",
        body: Credential,
      }),
    }),
     getClassTeacher: builder.query<ClassTeacherListResponse, any>({
      query: (params) => ({
          url: "/class-teacher",
          method: "GET",
          params: params         
      }),
      keepUnusedDataFor: 0,
     }),
     deleteClassTeacher: builder.mutation<ClassTeacherResponse, string>({
        query: (id)=>({
           url: `/class-teacher/${id}`,
           method: "DELETE"
        }),
     }),

    //  edit
     editClassTeacher: builder.mutation<ClassTeacherResponse, {id:string} & ClassTeacherRequest>({
         query:({id, ...body})=>({
            url: `/class-teacher/${id}`,
            method:"PATCH",
            body
         }),
     }),
    //  getsingle classteacher
     getSingleClassTeacher: builder.query<ClassTeacherResponse, string>({
        query:(id)=>({
            url: `/class-teacher/${id}`,
            method: "GET"
        }),
     }),
  }),
});

export const { useAddClassTeacherMutation, useGetClassTeacherQuery, useEditClassTeacherMutation, useDeleteClassTeacherMutation, useGetSingleClassTeacherQuery } = createClassTeacherApi;
