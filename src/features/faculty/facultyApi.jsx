import { createApi } from "@reduxjs/toolkit/dist/query/react";
import { baseQuery } from "../../app/baseQuery";

export const facultyApi = createApi({
  reducerPath: "facultyApi",
  baseQuery,
  tagTypes: ["FACULTY"],
  endpoints: (builder) => ({
    getFaculties: builder.query({
      query: () => ({
        url: "/faculty",
      }),
      providesTags: ["FACULTY"],
    }),
    postFaculty: builder.mutation({
      query: (data) => ({
        url: "/faculty",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["FACULTY"],
    }),
    updateFaculty: builder.mutation({
      query: (data) => ({
        url: `/faculty?facultyCode=${data.facultyCode}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["FACULTY"],
    }),
    deleteFaculty: builder.mutation({
      query: (facultyCode) => ({
        url: `/faculty?facultyCode=${facultyCode}`,
        method: "DELETE",
      }),
      invalidatesTags: ["FACULTY"],
    }),
  }),
});

export const {
  useGetFacultiesQuery,
  usePostFacultyMutation,
  useUpdateFacultyMutation,
  useDeleteFacultyMutation,
} = facultyApi;
