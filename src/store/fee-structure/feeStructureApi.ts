import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";



export interface FeeStructure{
    id: string;
    description: string;
    classId: number;
    className:  string;
    amount: number;
    status: boolean;
    createdAt: string;
}

export interface FeeStructureRequest{
    classId: number;
    amount: number;
    description: string;
}
export interface FeeStructureResponse{
   status: number;
   message: string;
   data:FeeStructure;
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

export interface FeeStructureListResponse {
  status: number;
  message: string;
  error? : string;
  data: {
    items: FeeStructure[];
    meta: Meta;
  };
}




export const createFeeStructureApi = createApi({
    reducerPath: "createFeeStructureApi",
    baseQuery: authBaseQuery,
    endpoints: (builder) =>({
        addFeeStructure: builder.mutation<FeeStructureResponse, FeeStructureRequest>({
           query: (Credential)=>({
               url: "/fee-structure",
               method: "POST",
               body: Credential,
           }),
        }),
        getFeeStructure: builder.query<FeeStructureListResponse, any>({
            query: (params)=>({
                url: "/fee-structure",
                method: "GET",
                params: params
            }),
            keepUnusedDataFor: 0,
        }),
        deleteFeeStructure: builder.mutation({
            query: (id)=>({
                url: `/fee-structure/${id}`,
                method: "DELETE"
            }),
        }),
        editFeeStructure: builder.mutation<FeeStructureResponse , {id:string} & FeeStructureRequest>({
             query: ({id, ...body})=>({
                url: `/fee-structure/${id}`,
                method: "PATCH",
                body
             }),
        }),
        getSingleFeeStructure: builder.query<FeeStructureResponse, string>({
             query: (id)=>({
                url: `/fee-structure/${id}`,
                method: "GET"
             }),
        }),
    }),
})


export  const {useAddFeeStructureMutation, useGetFeeStructureQuery, useEditFeeStructureMutation, useDeleteFeeStructureMutation, useGetSingleFeeStructureQuery} = createFeeStructureApi