import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../app/baseQuery";

export const financeApi = createApi({
  reducerPath: "financeApi",
  baseQuery,
  tagTypes: ["fees", "invoices", "payments", "payroll", "financeSummary"],
  endpoints: (builder) => ({
    getFees: builder.query({
      query: (params = {}) => ({
        url: "/finance/fees",
        params,
      }),
      providesTags: ["fees"],
    }),
    postFee: builder.mutation({
      query: (data) => ({
        url: "/finance/fees",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["fees"],
    }),
    deleteFee: builder.mutation({
      query: (id) => ({
        url: `/finance/fees?id=${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["fees"],
    }),
    getInvoices: builder.query({
      query: (params = {}) => ({
        url: "/finance/invoices",
        params,
      }),
      providesTags: ["invoices"],
    }),
    getPayments: builder.query({
      query: (params = {}) => ({
        url: "/finance/payments",
        params,
      }),
      providesTags: ["payments"],
    }),
    postPayment: builder.mutation({
      query: (data) => ({
        url: "/finance/payments",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["payments", "invoices", "financeSummary"],
    }),
    getPayroll: builder.query({
      query: (params = {}) => ({
        url: "/finance/payroll",
        params,
      }),
      providesTags: ["payroll"],
    }),
    postPayroll: builder.mutation({
      query: (data) => ({
        url: "/finance/payroll",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["payroll", "financeSummary"],
    }),
    updatePayroll: builder.mutation({
      query: ({ id, data }) => ({
        url: `/finance/payroll?id=${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["payroll", "financeSummary"],
    }),
    getFinanceSummary: builder.query({
      query: () => ({
        url: "/finance/summary",
      }),
      providesTags: ["financeSummary", "invoices", "payments", "payroll"],
    }),
  }),
});

export const {
  useGetFeesQuery,
  usePostFeeMutation,
  useDeleteFeeMutation,
  useGetInvoicesQuery,
  useGetPaymentsQuery,
  usePostPaymentMutation,
  useGetPayrollQuery,
  usePostPayrollMutation,
  useUpdatePayrollMutation,
  useGetFinanceSummaryQuery,
} = financeApi;
