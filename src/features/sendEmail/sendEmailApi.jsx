import { createApi } from "@reduxjs/toolkit/dist/query/react";
import { baseQuery } from "../../app/baseQuery";

export const sendEmailApi = createApi({
  reducerPath: "sendEmailApi",
  baseQuery,
  endpoints: (builder) => ({
    sendEmail: builder.mutation({
      query: (data) => ({
        url: "/email",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useSendEmailMutation } = sendEmailApi;
