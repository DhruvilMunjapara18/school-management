import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";

export interface PayFeeStudent {
  id: number;
  feeStatus: string;
  status: number;
  createdeAt: string;
  feeStructureId: string;
  amount: number;
  description: string;
}

export const createPayFeeStudentApi = createApi({
  reducerPath: "createPayFeeStudentApi",
  baseQuery: authBaseQuery,
  endpoints: (builder) => ({
    getPayFeeStudent: builder.query({
      query: (params) => ({
        url: "/student-fee/student",
        method: "GET",
        params: params,
      }),
      keepUnusedDataFor: 0,
    }),
  }),
});

export const { useGetPayFeeStudentQuery } = createPayFeeStudentApi;
