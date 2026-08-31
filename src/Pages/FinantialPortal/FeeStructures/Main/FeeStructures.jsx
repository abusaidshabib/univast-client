import { toast } from "react-hot-toast";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useGetProgramsQuery } from "../../../../features/programs/programApi";
import {
  useDeleteFeeMutation,
  useGetFeesQuery,
  usePostFeeMutation,
} from "../../../../features/finance/financeApi";
import { formatMoney } from "../../../../utils/finance";

const FeeStructures = () => {
  const { data } = useGetFeesQuery();
  const { data: programs } = useGetProgramsQuery();
  const [postFee, { isLoading }] = usePostFeeMutation();
  const [deleteFee] = useDeleteFeeMutation();
  const fees = data?.data || [];

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const programCode = form.programCode.value;
    const selected = programs?.data?.find(
      (program) => program.programCode === programCode
    );
    try {
      await postFee({
        programCode,
        programName: selected?.programName || programCode,
        creditHours: Number(form.creditHours.value) || undefined,
        totalSemesters: Number(form.totalSemesters.value) || undefined,
        waiverPercent: Number(form.waiverPercent.value),
        courseFee: Number(form.courseFee.value),
        additionalFee: Number(form.additionalFee.value) || undefined,
        perSemester: Number(form.perSemester.value),
        admissionInstallment:
          Number(form.admissionInstallment.value) || undefined,
      }).unwrap();
      toast.success("Fee row added");
      form.reset();
    } catch (error) {
      toast.error(error?.data?.message || "Could not add fee row");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-gray-200 p-5 font-sans text-gray-900">
      <div className="p-10 bg-white rounded-md grid gap-10">
        <h2 className="text-4xl font-semibold">Fee Structure</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-6">
          <div>
            <label className="text-gray-700">Program</label>
            <select
              name="programCode"
              required
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            >
              <option value="">Select program</option>
              {programs?.data?.map((program) => (
                <option key={program._id} value={program.programCode}>
                  {program.programName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-gray-700">Waiver %</label>
            <input
              name="waiverPercent"
              type="number"
              required
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="text-gray-700">Per semester</label>
            <input
              name="perSemester"
              type="number"
              required
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="text-gray-700">Course fee</label>
            <input
              name="courseFee"
              type="number"
              required
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="text-gray-700">Additional 10%</label>
            <input
              name="additionalFee"
              type="number"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="text-gray-700">Admission + 1st installment</label>
            <input
              name="admissionInstallment"
              type="number"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="text-gray-700">Credit hours</label>
            <input
              name="creditHours"
              type="number"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="text-gray-700">Total semesters</label>
            <input
              name="totalSemesters"
              type="number"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 text-white bg-secondary-blue rounded-md disabled:opacity-60"
            >
              {isLoading ? "Saving..." : "Add fee row"}
            </button>
          </div>
        </form>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3">Program</th>
                <th className="px-4 py-3">Waiver</th>
                <th className="px-4 py-3">Course fee</th>
                <th className="px-4 py-3">Additional</th>
                <th className="px-4 py-3">Per semester</th>
                <th className="px-4 py-3">Admission</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {fees.length ? (
                fees.map((item) => (
                  <tr key={item._id} className="border-t">
                    <td className="px-4 py-3">{item.programName}</td>
                    <td className="px-4 py-3">{item.waiverPercent}%</td>
                    <td className="px-4 py-3">{formatMoney(item.courseFee)}</td>
                    <td className="px-4 py-3">
                      {formatMoney(item.additionalFee)}
                    </td>
                    <td className="px-4 py-3">{formatMoney(item.perSemester)}</td>
                    <td className="px-4 py-3">
                      {formatMoney(item.admissionInstallment)}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => deleteFee(item._id)}
                        className="text-red-500"
                      >
                        <RiDeleteBin6Line />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-4 py-6 text-gray-500" colSpan={7}>
                    No fee rows yet.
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

export default FeeStructures;
