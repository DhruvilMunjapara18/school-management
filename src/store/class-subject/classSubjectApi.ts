import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";


export interface ClassSubjectRequest {
     classId: number;
     subjectId: number;
}


export const createClassSubjectApi = createApi({
    reducerPath: "createClassSubjectApi",
    baseQuery: authBaseQuery,
    endpoints: (builder)=>({
          addClassSubject: builder.mutation<any, ClassSubjectRequest>({
             query: (Credential)=>({
                 url: "/class-subject",
                 method: "POST",
                 body: Credential
             })
          }),
    })
})

export const {useAddClassSubjectMutation} = createClassSubjectApi;