import { toast } from "react-hot-toast";
import { useGetStudentsQuery } from "../../../../features/student/studentApi";
import {
  useGetFinanceSummaryQuery,
  usePostPaymentMutation,
} from "../../../../features/finance/financeApi";
import { formatDate, formatMoney } from "../../../../utils/finance";

const FinantialHome = () => {
  const { data } = useGetFinanceSummaryQuery();
  const { data: students } = useGetStudentsQuery();
  const [postPayment, { isLoading }] = usePostPaymentMutation();
  const summary = data?.data || {};

  const cards = [
    { label: "Billed", value: formatMoney(summary.billed) },
    { label: "Collected", value: formatMoney(summary.collected) },
    { label: "Outstanding", value: formatMoney(summary.outstanding) },
    { label: "Unpaid invoices", value: summary.unpaidInvoices || 0 },
    { label: "Salary paid", value: formatMoney(summary.salaryPaid) },
    { label: "Salary pending", value: formatMoney(summary.salaryPending) },
  ];

  const handleRecord = async (event) => {
    event.preventDefault();
    const form = event.target;
    try {
      await postPayment({
        studentEmail: form.studentEmail.value,
        amount: Number(form.amount.value),
        method: form.method.value,
        installment: "Full",
      }).unwrap();
      toast.success("Payment recorded");
      form.reset();
    } catch (error) {
      toast.error(error?.data?.message || "Could not record payment");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-gray-200 p-5 font-sans text-gray-900 grid gap-5">
      <div className="bg-white p-10 rounded-md">
        <h2 className="text-4xl font-semibold">Financial Overview</h2>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {cards.map((card) => (
          <div key={card.label} className="bg-white p-6 rounded-md">
            <p className="text-gray-500">{card.label}</p>
            <p className="text-3xl font-semibold pt-2">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-10 rounded-md">
        <h3 className="text-2xl font-semibold mb-5">Record student payment</h3>
        <form onSubmit={handleRecord} className="grid grid-cols-4 gap-4 items-end">
          <div>
            <label className="text-gray-700">Student</label>
            <select
              name="studentEmail"
              required
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            >
              <option value="">Select student</option>
              {students?.data?.map((student) => (
                <option key={student._id} value={student.personal?.email}>
                  {student.personal?.firstName} {student.personal?.lastName} (
                  {student.studentId})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-gray-700">Amount</label>
            <input
              name="amount"
              type="number"
              min="1"
              required
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="text-gray-700">Method</label>
            <select
              name="method"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            >
              <option value="Bank">Bank</option>
              <option value="Cash">Cash</option>
              <option value="bKash">bKash</option>
              <option value="Nagad">Nagad</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-2 text-white bg-secondary-blue rounded-md disabled:opacity-60"
          >
            {isLoading ? "Saving..." : "Record"}
          </button>
        </form>
      </div>

      <div className="bg-white p-10 rounded-md">
        <h3 className="text-2xl font-semibold mb-5">Outstanding invoices</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Semester</th>
                <th className="px-4 py-3">Due</th>
                <th className="px-4 py-3">Paid</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {summary.outstandingInvoices?.length ? (
                summary.outstandingInvoices.map((item) => (
                  <tr key={item._id} className="border-t">
                    <td className="px-4 py-3">
                      {item.studentName || item.studentEmail}
                    </td>
                    <td className="px-4 py-3">{item.semester}</td>
                    <td className="px-4 py-3">{formatMoney(item.amountDue)}</td>
                    <td className="px-4 py-3">{formatMoney(item.amountPaid)}</td>
                    <td className="px-4 py-3 capitalize">{item.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-4 py-6 text-gray-500" colSpan={5}>
                    No outstanding invoices.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white p-10 rounded-md">
        <h3 className="text-2xl font-semibold mb-5">Recent payments</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3">Ref</th>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {summary.recentPayments?.length ? (
                summary.recentPayments.map((item) => (
                  <tr key={item._id} className="border-t">
                    <td className="px-4 py-3">{item.refNo}</td>
                    <td className="px-4 py-3">
                      {item.studentName || item.studentEmail}
                    </td>
                    <td className="px-4 py-3">{formatMoney(item.amount)}</td>
                    <td className="px-4 py-3">{item.method}</td>
                    <td className="px-4 py-3">{formatDate(item.date)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-4 py-6 text-gray-500" colSpan={5}>
                    No payments recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FinantialHome;
