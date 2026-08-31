import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../app/baseQuery";

export const scheduleApi = createApi({
  reducerPath: "scheduleApi",
  baseQuery,
  tagTypes: ["classSchedule", "examSchedule"],
  endpoints: (builder) => ({
    getClassSchedules: builder.query({
      query: (params = {}) => ({
        url: "/class-schedule",
        params,
      }),
      providesTags: ["classSchedule"],
    }),
    postClassSchedule: builder.mutation({
      query: (data) => ({
        url: "/class-schedule",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["classSchedule"],
    }),
    deleteClassSchedule: builder.mutation({
      query: (id) => ({
        url: `/class-schedule?id=${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["classSchedule"],
    }),
    getExamSchedules: builder.query({
      query: (params = {}) => ({
        url: "/exam-schedule",
        params,
      }),
      providesTags: ["examSchedule"],
    }),
    postExamSchedule: builder.mutation({
      query: (data) => ({
        url: "/exam-schedule",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["examSchedule"],
    }),
    updateExamSchedule: builder.mutation({
      query: ({ id, data }) => ({
        url: `/exam-schedule?id=${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["examSchedule"],
    }),
    deleteExamSchedule: builder.mutation({
      query: (id) => ({
        url: `/exam-schedule?id=${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["examSchedule"],
    }),
  }),
});

export const {
  useGetClassSchedulesQuery,
  usePostClassScheduleMutation,
  useDeleteClassScheduleMutation,
  useGetExamSchedulesQuery,
  usePostExamScheduleMutation,
  useUpdateExamScheduleMutation,
  useDeleteExamScheduleMutation,
} = scheduleApi;
