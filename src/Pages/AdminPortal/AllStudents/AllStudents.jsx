import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useGetStudentsQuery } from "../../../features/student/studentApi";
import { useGetDropoutPredictionMutation } from "../../../features/student/predictionApi";
import { useGetInvoicesQuery } from "../../../features/finance/financeApi";
import {
  buildDropoutFeatures,
  explainDropout,
  readPrediction,
} from "../../../utils/dropout";

const AllStudents = () => {
  const { data: students } = useGetStudentsQuery();
  const { data: invoices } = useGetInvoicesQuery();
  const [getPrediction, { data: prediction, isLoading, isSuccess, isError }] =
    useGetDropoutPredictionMutation();

  useEffect(() => {
    if (!students?.data?.length) return;
    const invoiceByEmail = {};
    (invoices?.data || []).forEach((invoice) => {
      invoiceByEmail[invoice.studentEmail] = invoice;
    });
    const payload = students.data.map((student) =>
      buildDropoutFeatures(
        student,
        invoiceByEmail[student.personal?.email]
      )
    );
    getPrediction(payload);
  }, [students, invoices, getPrediction]);

  const statusClass = (label) => {
    if (label === "Dropout") return "text-red-600 font-semibold";
    if (label === "Graduate") return "text-green-600 font-semibold";
    return "text-amber-600 font-semibold";
  };

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-gray-200 p-5 font-sans">
      <div className="p-10 bg-white">
        <div className="flex items-center gap-x-3">
          <h2 className="text-4xl font-semibold">All Students</h2>
          <span className="px-3 py-1 text-xs text-blue-600 bg-blue-100 rounded-full">
            {students?.data?.length || 0} Student
          </span>
        </div>
        {isError && (
          <p className="pt-4 text-red-600">
            Dropout predictor is unavailable. Start univast_ai on port 8001
            (`python manage.py runserver 8001`).
          </p>
        )}

        <div className="flex flex-col mt-6">
          <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
              <div className="overflow-hidden border border-gray-200 md:rounded-lg">
                <table className="min-w-full border-collapse w-full text-lg bg-p-white">
                  <thead className="bg-gray-50 text-sm uppercase font-normal tracking-wider">
                    <tr>
                      <th className="py-3.5 px-4 text-left text-gray-500">Name</th>
                      <th className="px-12 py-3.5 text-left text-gray-500">
                        Program Type
                      </th>
                      <th className="px-4 py-3.5 text-left text-gray-500">Program</th>
                      <th className="px-4 py-3.5 text-left text-gray-500">
                        Email address
                      </th>
                      <th className="px-4 py-3.5 text-left text-gray-500">Shift</th>
                      <th className="px-4 py-3.5 text-left text-gray-500">
                        Dropout Prediction
                      </th>
                      <th className="px-4 py-3.5 text-left text-gray-500">Action</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {students?.data?.map((student, i) => {
                      const result = readPrediction(prediction, i);
                      const invoice = (invoices?.data || []).find(
                        (row) => row.studentEmail === student.personal?.email
                      );
                      const explanation = result
                        ? explainDropout(
                            buildDropoutFeatures(student, invoice),
                            result
                          )
                        : null;
                      return (
                        <tr key={student._id}>
                          <td className="px-4 py-4 text-sm font-medium text-gray-700 whitespace-nowrap">
                            <div className="flex items-center gap-x-2">
                              <img
                                className="object-cover w-10 h-10 rounded-full"
                                src={student.personal.image}
                                alt=""
                              />
                              <div>
                                <h2 className="font-medium text-gray-800">
                                  {student.personal.firstName}{" "}
                                  {student.personal.lastName}
                                </h2>
                                <p className="text-sm font-normal text-gray-600">
                                  Id: {student.studentId}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-12 py-4 text-sm text-gray-500 whitespace-nowrap">
                            {student.general?.program_type}
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap">
                            {student.programName}
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap">
                            {student.personal.email}
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap">
                            {student.general?.education_shift}
                          </td>
                          <td className="px-4 py-4 text-sm max-w-xs">
                            {isLoading && <span>Loading...</span>}
                            {isSuccess && result && (
                              <div>
                                <span className={statusClass(result.label)}>
                                  {result.label}
                                  {result.dropoutProbability != null
                                    ? ` (${Math.round(result.dropoutProbability * 100)}% risk)`
                                    : ""}
                                </span>
                                {explanation?.summary && (
                                  <p className="pt-1 text-xs font-normal leading-5 text-gray-500">
                                    {explanation.summary}
                                  </p>
                                )}
                              </div>
                            )}
                            {!isLoading && !isSuccess && !isError && "Pending"}
                            {isError && "Unavailable"}
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap">
                            <Link
                              to={`details?email=${student.personal.email}`}
                              className="bg-primary-blue rounded-md hover:bg-gray-600 text-primary-white px-2 py-1"
                            >
                              Details
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllStudents;
