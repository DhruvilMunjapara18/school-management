import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";

export interface TeacherRequest {
   
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  gender: string;
  dob: string;
  phoneNumber: string;
}


export const createTeacherApi = createApi({
     reducerPath: "createTeacherApi",
     baseQuery: authBaseQuery,
     endpoints: (builder)=>({
         addTeacher: builder.mutation<any,TeacherRequest>({
            query: (Credential)=>({
                 url: "/user/teacher",
                 method: "POST",
                 body: Credential
            }),
         }),
       
     }),
})



export const {useAddTeacherMutation} = createTeacherApi;