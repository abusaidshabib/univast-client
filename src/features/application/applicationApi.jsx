import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../app/baseQuery";

export const applicationApi = createApi({
  reducerPath: "applicationApi",
  baseQuery,
  tagTypes: ["application"],
  endpoints: (builder) => ({
    getApplications: builder.query({
      query: () => ({
        url: "/admission",
      }),
      providesTags: ["application"],
    }),
    postApplication: builder.mutation({
      query: (data) => ({
        url: "/admission",
        method: "POST",
        body: data,
      }),
    }),
    deleteApplication: builder.mutation({
      query: (email) => ({
        url: `/admission?email=${email}`,
        method: "DELETE",
      }),
      invalidatesTags: ["application"],
    }),
    getApplicationByEmail: builder.query({
      query: (email) => ({
        url: `/admission?email=${email}`,
      }),
    }),
  }),
});

export const {
  usePostApplicationMutation,
  useGetApplicationsQuery,
  useGetApplicationByEmailQuery,
  useDeleteApplicationMutation,
} = applicationApi;
