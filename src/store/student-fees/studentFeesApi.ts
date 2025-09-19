import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";

export interface StudentFee {
  id: number;
  feeStatus: string;
  status: number;
  createdAt: string;
  studentId: number;
  name: string;
  feeStructureId: number;
  amount: number;
  description: string;
}

export interface StudentFeeRequest {
  studentId: number;
  feeStructureId: number;
}

export interface StudentFeeResponse {
  status: number;
  message: string;
  data: StudentFee;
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

export interface StudentFeeListResponse {
  status: number;
  message: string;
  error?: string;
  data: {
    items: StudentFee[];
    meta: Meta;
  };
}

export const createStudentFeesApi = createApi({
  reducerPath: "createStudentFees",
  baseQuery: authBaseQuery,
  endpoints: (builder) => ({
    addStudentFees: builder.mutation<StudentFeeResponse, StudentFeeRequest>({
      query: (Credential) => ({
        url: "/student-fee",
        method: "POST",
        body: Credential,
      }),
    }),
    getStudentFees: builder.query<StudentFeeListResponse, any>({
      query: (params) => ({
        url: "/student-fee",
        method: "GET",
        params: params,
      }),
      keepUnusedDataFor: 0,
    }),
    deleteStudentFees: builder.mutation({
      query: (id) => ({
        url: `/student-fee/${id}`,
        method: "DELETE",
      }),
    }),
    editStudentFees: builder.mutation<
      StudentFeeResponse,
      { id: string | undefined } & StudentFeeRequest
    >({
      query: ({ id, ...body }) => ({
        url: `/student-fee/${id}`,
        method: "PATCH",
        body,
      }),
    }),
    getSingleStudentFees: builder.query<StudentFeeResponse, number>({
      query: (id: number) => ({
        url: `/student-fee/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useAddStudentFeesMutation,
  useGetStudentFeesQuery,
  useEditStudentFeesMutation,
  useDeleteStudentFeesMutation,
  useGetSingleStudentFeesQuery,
} = createStudentFeesApi;
