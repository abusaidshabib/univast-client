import { toast } from "react-hot-toast";
import { useGetTeachersQuery } from "../../../../features/teacher/teacherApi";
import {
  useGetPayrollQuery,
  usePostPayrollMutation,
  useUpdatePayrollMutation,
} from "../../../../features/finance/financeApi";
import { formatDate, formatMoney } from "../../../../utils/finance";

const Payroll = ({ title = "Payroll" }) => {
  const { data } = useGetPayrollQuery();
  const { data: teachers } = useGetTeachersQuery();
  const [postPayroll, { isLoading }] = usePostPayrollMutation();
  const [updatePayroll] = useUpdatePayrollMutation();
  const payroll = data?.data || [];

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const teacherEmail = form.teacherEmail.value;
    const teacher = teachers?.data?.find(
      (item) => item.personal?.email === teacherEmail
    );
    try {
      await postPayroll({
        teacherEmail,
        teacherName: teacher
          ? `${teacher.personal.firstName} ${teacher.personal.lastName}`
          : "",
        teacherId: teacher?.teacherId,
        month: form.month.value,
        amount: Number(form.amount.value),
        method: form.method.value,
        status: form.status.value,
        type: "Salary",
      }).unwrap();
      toast.success("Payroll record added");
      form.reset();
    } catch (error) {
      toast.error(error?.data?.message || "Could not add payroll");
    }
  };

  const markPaid = async (id) => {
    try {
      await updatePayroll({ id, data: { status: "paid" } }).unwrap();
      toast.success("Marked as paid");
    } catch (error) {
      toast.error(error?.data?.message || "Could not update payroll");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-gray-200 p-5 font-sans text-gray-900">
      <div className="p-10 bg-white rounded-md grid gap-10">
        <h2 className="text-4xl font-semibold">{title}</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-6">
          <div>
            <label className="text-gray-700">Teacher</label>
            <select
              name="teacherEmail"
              required
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            >
              <option value="">Select teacher</option>
              {teachers?.data?.map((teacher) => (
                <option key={teacher._id} value={teacher.personal?.email}>
                  {teacher.personal?.firstName} {teacher.personal?.lastName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-gray-700">Month</label>
            <input
              name="month"
              type="month"
              required
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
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
            </select>
          </div>
          <div>
            <label className="text-gray-700">Status</label>
            <select
              name="status"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            >
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 text-white bg-secondary-blue rounded-md disabled:opacity-60"
            >
              {isLoading ? "Saving..." : "Add payroll"}
            </button>
          </div>
        </form>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3">Teacher</th>
                <th className="px-4 py-3">Month</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Paid date</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {payroll.length ? (
                payroll.map((item) => (
                  <tr key={item._id} className="border-t">
                    <td className="px-4 py-3">{item.teacherName}</td>
                    <td className="px-4 py-3">{item.month}</td>
                    <td className="px-4 py-3">{formatMoney(item.amount)}</td>
                    <td className="px-4 py-3">{item.method}</td>
                    <td className="px-4 py-3 capitalize">{item.status}</td>
                    <td className="px-4 py-3">{formatDate(item.paidDate)}</td>
                    <td className="px-4 py-3">
                      {item.status !== "paid" && (
                        <button
                          type="button"
                          onClick={() => markPaid(item._id)}
                          className="px-4 py-1 text-white bg-secondary-blue rounded-md"
                        >
                          Mark paid
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-4 py-6 text-gray-500" colSpan={7}>
                    No payroll records yet.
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

export default Payroll;
