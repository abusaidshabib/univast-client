import { createApi } from "@reduxjs/toolkit/dist/query/react";
import { baseQuery } from "../../app/baseQuery";

export const noticeApi = createApi({
  reducerPath: "noticeApi",
  baseQuery,
  tagTypes: ["notice"],
  endpoints: (builder) => ({
    getNotices: builder.query({
      query: () => ({
        url: "/notice",
      }),
      providesTags: ["notice"],
    }),
    getNoticeById: builder.query({
      query: (id) => ({
        url: `/notice?id=${id}`,
      }),
      providesTags: ["notice"],
    }),
  }),
});

export const { useGetNoticesQuery, useGetNoticeByIdQuery } = noticeApi;
