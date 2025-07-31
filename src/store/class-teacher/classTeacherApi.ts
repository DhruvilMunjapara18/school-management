import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";

export interface ClassTeacherRequest {
  classId: number;
  userId: number;
}

export const createClassTeacherApi = createApi({
  reducerPath: "createClassTeacherApi",
  baseQuery: authBaseQuery,
  endpoints: (builder) => ({
    addClassTeacher: builder.mutation<any, ClassTeacherRequest>({
      query: (Credential) => ({
        url: "/class-teacher",
        method: "POST",
        body: Credential,
      }),
    }),
  }),
});

export const { useAddClassTeacherMutation } = createClassTeacherApi;
