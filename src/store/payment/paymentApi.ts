import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";



export const createPaymentApi = createApi({
    reducerPath: "createPaymentApi",
    baseQuery: authBaseQuery,
    endpoints: (builder) =>({
        addPayment: builder.mutation({
            query: (Credential)=>({
                url: "/payment",
                method: "POST",
                body: Credential,

            }),
        }),
    }),
});


export const {useAddPaymentMutation} = createPaymentApi;