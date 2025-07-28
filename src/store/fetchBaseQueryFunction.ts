import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_AUTH_API_BASE_URL,
  prepareHeaders: (headers) => {
    const token = localStorage.getItem("token");
    headers.set("Content-Type", "application/json");

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});
