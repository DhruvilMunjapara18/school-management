import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuery } from "../fetchBaseQueryFunction";

export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  audience: string;
  status: number;
  createdAt: string;
}

export interface EventRequest {
  title: string;
  description: string;
  date: string;
  audience: string;
}

export interface EventResponse {
  status: number;
  message: string;
  data: EventItem;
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

export interface EventListResponse {
  status: number;
  message: string;
  error?: string;
  data: {
    items: EventItem[];
    meta: Meta;
  };
}

export const createEventApi = createApi({
  reducerPath: "createEventApi",
  baseQuery: authBaseQuery,
  endpoints: (builder) => ({

    // add event
    addEvent: builder.mutation<EventResponse, EventRequest>({
      query: (Credential) => ({
        url: "/event",
        method: "POST",
        body: Credential,
      }),
    }),
   
    // get event
    getEvent: builder.query<EventListResponse,any>({
      query: (params) => ({
        url: "/event",
        method: "GET",
        params: params,
      }),
      keepUnusedDataFor: 0,
    }),

    // delete event

    deleteEvent: builder.mutation({
      query: (id) => ({
        url: `/event/${id}`,
        method: "DELETE",
      }),
    }),

    // edit event
    editEvent: builder.mutation<EventListResponse, {id:string | undefined} & EventRequest>({
      query: ({ id, ...body }) => ({
        url: `/event/${id}`,
        method: "PATCH",
        body,
      }),
    }),

    // get single event
    getSingleEvent: builder.query({
         query: (id)=>({
            url: `/event/${id}`,
            method:"GET"
         }),
    }),
  }),
});

export const {useAddEventMutation, useGetEventQuery, useDeleteEventMutation, useEditEventMutation, useGetSingleEventQuery} = createEventApi
