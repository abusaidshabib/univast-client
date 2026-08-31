import { useContext, useRef } from "react";
import { MdDownload } from "react-icons/md";
import { useReactToPrint } from "react-to-print";
import { AuthContext } from "../../../../../Context/UserContext";
import { useGetStudentByEmailQuery } from "../../../../../features/student/studentApi";
import { useGetExamSchedulesQuery } from "../../../../../features/schedule/scheduleApi";
import {
  formatExamDate,
  formatTimeRange,
} from "../../../../../utils/schedule";

const SExamRutine = () => {
  const { user } = useContext(AuthContext);
  const { data: studentRes } = useGetStudentByEmailQuery(user?.email, {
    skip: !user?.email,
  });
  const studentData = studentRes?.data;
  const semester =
    studentData?.courses_taught?.[studentData.courses_taught.length - 1]
      ?.semester || "";
  const { data } = useGetExamSchedulesQuery(
    { studentEmail: user?.email },
    { skip: !user?.email }
  );
  const exams = data?.data || [];
  const examType = exams[0]?.examType || "Exam";
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "exam-routine",
  });

  return (
    <div ref={componentRef} className="bg-white p-10 mb-5 rounded-lg">
      <div className="flex justify-between items-center text-gray-900 col-span-3">
        <div>
          <p className="text-4xl font-semibold">Exam Routine</p>
        </div>
        <div>
          <button type="button" onClick={() => handlePrint(componentRef)}>
            <MdDownload className="text-2xl text-accent-blue" />
          </button>
        </div>
      </div>
      <p className="py-5"></p>
      <table className="border-collapse border border-slate-400 w-full text-lg">
        <thead>
          <tr>
            <th
              colSpan={6}
              className="border border-gray-400 p-2 bg-secondary-blue text-white"
            >
              {examType} {semester ? `— ${semester}` : ""}
            </th>
          </tr>
          <tr>
            <th className="border border-gray-400 p-2">Date</th>
            <th className="border border-gray-400 p-2">Time</th>
            <th className="border border-gray-400 p-2">Course Code</th>
            <th className="border border-gray-400 p-2">Course Title</th>
            <th className="border border-gray-400 p-2">Room Numbers</th>
            <th className="border border-gray-400 p-2">Invigilators</th>
          </tr>
        </thead>
        <tbody>
          {exams.length ? (
            exams.map((item) => (
              <tr key={item._id}>
                <td className="border border-gray-400 p-2">
                  {formatExamDate(item.date)}
                </td>
                <td className="border border-gray-400 p-2">
                  {formatTimeRange(item.startTime, item.endTime)}
                </td>
                <td className="border border-gray-400 p-2">{item.courseCode}</td>
                <td className="border border-gray-400 p-2">{item.courseName}</td>
                <td className="border border-gray-400 p-2 text-center">
                  {item.room || "—"}
                </td>
                <td className="border border-gray-400 p-2">
                  {item.invigilatorName || "—"}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="border border-gray-400 p-4 text-center text-gray-500" colSpan={6}>
                No exam routine published yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SExamRutine;
