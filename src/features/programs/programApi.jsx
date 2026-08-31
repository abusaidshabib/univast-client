import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../app/baseQuery";

const programApi = createApi({
  reducerPath: "programApi",
  baseQuery,
  tagTypes: ["PROGRAMS"],
  endpoints: (builder) => ({
    getPrograms: builder.query({
      query: (params = {}) => ({
        url: "/programs",
        params,
      }),
      providesTags: ["PROGRAMS"],
    }),
    getProgramsByType: builder.query({
      query: (type) => ({
        url: `/programs?programType=${type}`,
      }),
    }),
    getProgramsByDepartmentCode: builder.query({
      query: (departmentCode) => ({
        url: `/programs?departmentCode=${departmentCode}`,
      }),
    }),
    postProgram: builder.mutation({
      query: (data) => ({
        url: "/program",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["PROGRAMS"],
    }),
    updateProgram: builder.mutation({
      query: (data) => ({
        url: `/program?programCode=${data.programCode}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["PROGRAMS"],
    }),
    deleteProgram: builder.mutation({
      query: (programCode) => ({
        url: `/program?programCode=${programCode}`,
        method: "DELETE",
      }),
      invalidatesTags: ["PROGRAMS"],
    }),
  }),
});

export const {
  useGetProgramsQuery,
  useGetProgramsByTypeQuery,
  useGetProgramsByDepartmentCodeQuery,
  usePostProgramMutation,
  useUpdateProgramMutation,
  useDeleteProgramMutation,
} = programApi;

export default programApi;
