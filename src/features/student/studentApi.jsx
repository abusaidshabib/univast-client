import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../app/baseQuery";

export const studentApi = createApi({
  reducerPath: "studentApi",
  baseQuery,
  tagTypes: ["student"],
  endpoints: (builder) => ({
    getStudents: builder.query({
      query: () => ({
        url: "/student",
      }),
    }),
    postStudent: builder.mutation({
      query: (data) => ({
        url: "/student",
        method: "POST",
        body: data,
      }),
    }),
    getStudentByEmail: builder.query({
      query: (email) => ({
        url: `/student?email=${email}`,
      }),
      providesTags: ["student"],
    }),
    getStudentByCourse: builder.query({
      query: (courseCode) => ({
        url: `/student?courseCode=${courseCode}`,
      }),
    }),
    updateStudent: builder.mutation({
      query: ({ email, data }) => ({
        url: `/student?email=${email}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["student"],
    }),
    getStudentAttendance: builder.query({
      query: ({ semester, courseCode, studentId }) => ({
        url: `/student-attendance?courseCode=${courseCode}&semester=${semester}&studentId=${studentId}`,
      }),
    }),
    putResult: builder.mutation({
      query: ({ studentId, data }) => ({
        url: `/results/${studentId}`,
        method: "PUT",
        body: data,
      }),
    }),
    postResult: builder.mutation({
      query: ({ studentId, data }) => ({
        url: `/results/${studentId}`,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useGetStudentsQuery,
  usePostResultMutation,
  usePostStudentMutation,
  usePutResultMutation,
  useGetStudentByEmailQuery,
  useGetStudentByCourseQuery,
  useGetStudentAttendanceQuery,
  useUpdateStudentMutation,
} = studentApi;
