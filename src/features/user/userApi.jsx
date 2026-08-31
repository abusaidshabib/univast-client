import { createApi } from "@reduxjs/toolkit/dist/query/react";
import { baseQuery } from "../../app/baseQuery";

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery,
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => ({
        url: "/users",
      }),
    }),
    postUser: builder.mutation({
      query: (data) => ({
        url: "/users",
        method: "POST",
        body: data,
      }),
    }),
    getUserByFirebaseId: builder.query({
      query: (uid) => ({
        url: `/users?firebaseId=${uid}`,
      }),
    }),
  }),
});

export const {
  useGetUserByFirebaseIdQuery,
  useGetUsersQuery,
  usePostUserMutation,
} = userApi;
