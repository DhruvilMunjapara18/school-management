import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";

export interface StudentRequest {
   
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  gender: string;
  dob: string;
  phoneNumber: string;
  admissionNo: string;
  address:string;
  parentName: string;
}


export const createStudentApi = createApi({
     reducerPath: "createStudentApi",
     baseQuery: authBaseQuery,
     endpoints: (builder)=>({
         addStudent: builder.mutation<any,StudentRequest>({
            query: (Credential)=>({
                 url: "/user/student",
                 method: "POST",
                 body: Credential
            }),
         }),
        }),
        keepUnusedDataFor: 0,
});



export const {useAddStudentMutation} = createStudentApi;