import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const AUTH_TOKEN_KEY = "univast_token";

export const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_SERVER_URL,
  prepareHeaders: (headers) => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    return headers;
  },
});
