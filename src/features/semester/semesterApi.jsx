import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../app/baseQuery";

export const semesterApi = createApi({
  reducerPath: "semesterApi",
  baseQuery,
  endpoints: (builder) => ({
    getSemesters: builder.query({
      query: ({ startDate, endDate }) => ({
        url: `/semester?start=${startDate}&end=${endDate}`,
      }),
    }),
  }),
});

export const { useGetSemestersQuery } = semesterApi;
