import { useContext, useRef } from "react";
import { MdDownload } from "react-icons/md";
import { useReactToPrint } from "react-to-print";
import { AuthContext } from "../../../../../Context/UserContext";
import { useGetStudentByEmailQuery } from "../../../../../features/student/studentApi";
import { useGetClassSchedulesQuery } from "../../../../../features/schedule/scheduleApi";
import {
  formatTimeRange,
  groupClassScheduleByDay,
} from "../../../../../utils/schedule";

const SClassRoutine = () => {
  const { user } = useContext(AuthContext);
  const { data: studentRes } = useGetStudentByEmailQuery(user?.email, {
    skip: !user?.email,
  });
  const studentData = studentRes?.data;
  const semester =
    studentData?.courses_taught?.[studentData.courses_taught.length - 1]
      ?.semester || "";
  const { data } = useGetClassSchedulesQuery(
    { studentEmail: user?.email },
    { skip: !user?.email }
  );
  const grouped = groupClassScheduleByDay(data?.data);
  const maxClasses = grouped.reduce(
    (max, row) => Math.max(max, row.classes.length),
    0
  );

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "class-routine",
  });

  return (
    <div ref={componentRef} className="bg-white p-10 mb-5 rounded-lg">
      <div className="flex justify-between items-center text-gray-900 col-span-3">
        <div>
          <p className="text-4xl font-semibold">Class Routine</p>
          {semester && (
            <p className="text-gray-500 pt-1">{semester}</p>
          )}
        </div>
        <div>
          <button type="button" onClick={() => handlePrint(componentRef)}>
            <MdDownload className="text-2xl text-accent-blue" />
          </button>
        </div>
      </div>
      <p className="py-5"></p>
      {grouped.length ? (
        <table className="border-collapse border border-slate-400 w-full text-lg">
          <thead>
            <tr>
              <th className="border border-gray-400 p-2">Day</th>
              {Array.from({ length: maxClasses }, (_, index) => (
                <th key={index} className="border border-gray-400 p-2">
                  Class {index + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {grouped.map((classData) => (
              <tr key={classData.day}>
                <td className="border border-gray-400 p-2 text-center">
                  {classData.day}
                </td>
                {classData.classes.map((item) => (
                  <td
                    key={item._id}
                    className="border border-gray-400 p-2 text-center"
                  >
                    <span>
                      {item.courseCode} — {item.courseName}
                    </span>
                    <br />
                    <span className="text-base text-primary-orange">
                      {formatTimeRange(item.startTime, item.endTime)}
                      {item.room ? ` · Room ${item.room}` : ""}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-500">No class routine published yet.</p>
      )}
    </div>
  );
};

export default SClassRoutine;
