import { MdDownload } from "react-icons/md";
import { useContext, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Link } from "react-router-dom";
import { AuthContext } from "../../../../Context/UserContext";
import { useGetStudentByEmailQuery } from "../../../../features/student/studentApi";
import { useGetExamSchedulesQuery } from "../../../../features/schedule/scheduleApi";
import {
  formatExamDate,
  formatTimeRange,
} from "../../../../utils/schedule";

const SAdmitCard = () => {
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
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "admit-card",
  });

  return (
    <div className="grid gap-5 min-h-[calc(100vh-80px)] w-full bg-gray-200 p-5">
      <div className="bg-white p-10">
        <div className="flex justify-between items-center text-gray-900 col-span-3">
          <div>
            <p className="text-4xl font-semibold">Download admit card</p>
          </div>
          <div>
            <button type="button" onClick={() => handlePrint(componentRef)}>
              <MdDownload className="text-2xl text-accent-blue" />
            </button>
          </div>
        </div>
      </div>
      <div
        ref={componentRef}
        className="bg-p-white p-10"
      >
        <div className="flex items-center font-primary cursor-pointer justify-center">
          <Link to="/" className="flex items-center cursor-pointer">
            <span className="text-primary-blue cursor-pointer text-4xl font-bold pr-1">
              UNI
            </span>
            <span className="border-l-2 border-primary-orange pl-1">
              <span className="text-accent-blue cursor-pointer font-semibold text-lg leading-none">
                VAST
              </span>{" "}
              <br />
              <span className="text-primary-gray cursor-pointer leading-none text-base">
                University
              </span>
            </span>
          </Link>
        </div>
        <div className="flex justify-between pt-5">
          <div className="text-base">
            <p>UNIVAST University</p>
            <p>Office of the Controller of Examinations</p>
            <p>email: univastuniversity@gmail.com</p>
            <p>Website: www.univastuniversity.com</p>
          </div>
          <div className="grid place-content-center">
            <p>Semester: {semester || "—"}</p>
            <p>
              Name:{" "}
              {studentData?.personal
                ? `${studentData.personal.firstName} ${studentData.personal.lastName}`
                : "—"}
            </p>
            <p>Id: {studentData?.studentId || "—"}</p>
            <p>Batch: {studentData?.batch || "—"}</p>
            <p>Phone: {studentData?.personal?.mobile || "—"}</p>
          </div>
        </div>
        <p className="py-5"></p>
        <table className="min-w-full text-center border-collapse border border-slate-400 w-full text-lg bg-p-white">
          <thead>
            <tr>
              <th className="border border-gray-400 p-2">Course Code</th>
              <th className="border border-gray-400 p-2">Subject</th>
              <th className="border border-gray-400 p-2">Time</th>
              <th className="border border-gray-400 p-2">Examination Date</th>
              <th className="border border-gray-400 p-2">Room</th>
            </tr>
          </thead>
          <tbody>
            {exams.length ? (
              exams.map((item) => (
                <tr key={item._id}>
                  <td className="border border-gray-400 p-2">{item.courseCode}</td>
                  <td className="border border-gray-400 p-2">{item.courseName}</td>
                  <td className="border border-gray-400 p-2">
                    {formatTimeRange(item.startTime, item.endTime)}
                  </td>
                  <td className="border border-gray-400 p-2">
                    {formatExamDate(item.date)}
                  </td>
                  <td className="border border-gray-400 p-2">{item.room || "—"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="border border-gray-400 p-4 text-gray-500" colSpan={5}>
                  No exam sittings found for this semester.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div>
          <p className="pt-5 text-xl font-bold">Terms and conditions</p>
          <ul className="list-disc pl-5">
            <li>Bring this admit card and a valid photo ID to every exam.</li>
            <li>Mobile phones and unauthorized materials are not allowed.</li>
            <li>Arrive at least 15 minutes before the scheduled start time.</li>
            <li>Follow invigilator instructions at all times.</li>
          </ul>
        </div>
        <div className="flex place-content-end pt-10">
          <div className="w-28 border-b-2 border-dashed border-gray-900"></div>
          &nbsp; <p> Controller of Examinations</p>
        </div>
      </div>
    </div>
  );
};

export default SAdmitCard;
