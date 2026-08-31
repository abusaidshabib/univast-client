import { createApi } from "@reduxjs/toolkit/dist/query/react";
import { baseQuery } from "../../app/baseQuery";

export const noticeApi = createApi({
  reducerPath: "noticeApi",
  baseQuery,
  tagTypes: ["notice"],
  endpoints: (builder) => ({
    getNotices: builder.query({
      query: (params = {}) => ({
        url: "/notice",
        params,
      }),
      providesTags: ["notice"],
    }),
    getNoticeById: builder.query({
      query: (id) => ({
        url: `/notice?id=${id}`,
      }),
      providesTags: ["notice"],
    }),
    postNotice: builder.mutation({
      query: (data) => ({
        url: "/notice",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["notice"],
    }),
    deleteNotice: builder.mutation({
      query: (id) => ({
        url: `/notice?id=${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["notice"],
    }),
  }),
});

export const {
  useGetNoticesQuery,
  useGetNoticeByIdQuery,
  usePostNoticeMutation,
  useDeleteNoticeMutation,
} = noticeApi;
