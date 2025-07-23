import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";

export interface ClassItem {
  id: number;
  name: string;
  academicYear: string;
  status: boolean;
  createdAt: string;
}

export interface Class {
  name: string;
  academicYear: number;
}

export interface AddClassResponse {  
  name: string;
  academicYear: string;
}

export interface ClassListResponse {
    data: {
        items:ClassItem[];
    }
}

export const createClassApi = createApi({
  reducerPath: "createClassApi",
  baseQuery: authBaseQuery,
  endpoints: (builder) => ({
    // add new class
    addClass: builder.mutation<ClassItem, AddClassResponse>({
      query: (Credential) => ({
        url: "/class",
        method: "POST",
        body: Credential,
    
      }),
    }),

    // get class list
    getClassList: builder.query<ClassListResponse, void>({
      query: () => ({
        url: "/class",
        method: "GET",
      }),
    }),

    // delete class list
    deleteClass: builder.mutation({
        query: (id)=>({
            url: `/class/${id}`,
            method:'DELETE'
        })
    })
  }),
});

export const { useAddClassMutation, useGetClassListQuery, useDeleteClassMutation} = createClassApi;
