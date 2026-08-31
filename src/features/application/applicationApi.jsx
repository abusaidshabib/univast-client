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
      invalidatesTags: ["application"],
    }),
    updateApplication: builder.mutation({
      query: ({ email, data }) => ({
        url: `/admission?email=${email}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["application"],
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
      providesTags: ["application"],
    }),
  }),
});

export const {
  usePostApplicationMutation,
  useGetApplicationsQuery,
  useGetApplicationByEmailQuery,
  useUpdateApplicationMutation,
  useDeleteApplicationMutation,
} = applicationApi;
