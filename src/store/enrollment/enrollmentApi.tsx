import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";

export interface Enrollment{
     id: string;
     studentId: number;
     classId: number;
     academicYear: string;
     firstName: string;
     lastName: string;
     className: string;
     status: number;
     createdAt: string;
}

export interface EnrollmentRequest{
     studentId: number;
     classId: number;
     academicYear: string;
}

export interface EnrollmentResponse{
     status: number;
      message: string;
      data: Enrollment;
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
export interface EnrollmentListResponse {
  status: number;
  message: string;
  data: {
    items: Enrollment[];
    meta: Meta;
  };
}






export const createEnrollmentApi = createApi({
    reducerPath: "createEnrollmentApi",
    baseQuery: authBaseQuery,
    endpoints:(builder)=>({
        addEnrollment: builder.mutation<EnrollmentResponse,EnrollmentRequest>({
            query:(Credential)=>({
                url: "/enrollment",
                method: "POST",
                body: Credential,
            }),
        }),
        getEnrollment: builder.query<EnrollmentListResponse, any>({
            query: (params)=>({
                 url: "/enrollment",
                 method: "GET",
                 params: params
            }),
        }),
        changeEnrollmentStatus: builder.mutation({
            query: ({id, ...body})=>({
                 url: `/enrollment/${id}`,
                 method: "PATCH",
                 body
            }) 
        })

    })
})


export const {useAddEnrollmentMutation, useGetEnrollmentQuery, useChangeEnrollmentStatusMutation} = createEnrollmentApi