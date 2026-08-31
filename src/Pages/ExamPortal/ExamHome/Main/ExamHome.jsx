import { useState } from "react";
import {
  useGetClassSchedulesQuery,
  useGetExamSchedulesQuery,
} from "../../../../features/schedule/scheduleApi";
import {
  formatExamDate,
  formatTimeRange,
  groupClassScheduleByDay,
} from "../../../../utils/schedule";

const ExamHome = () => {
  const [semester, setSemester] = useState("Spring-2024");
  const { data: classData } = useGetClassSchedulesQuery(
    { semester },
    { skip: !semester }
  );
  const { data: examData } = useGetExamSchedulesQuery(
    { semester },
    { skip: !semester }
  );
  const groupedClasses = groupClassScheduleByDay(classData?.data);

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-gray-200 p-5 font-sans text-gray-900 grid gap-5">
      <div className="bg-white p-10 rounded-md flex justify-between items-center">
        <h2 className="text-4xl font-semibold">Exam Management</h2>
        <input
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          placeholder="Semester e.g. Spring-2024"
          className="w-64 px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
        />
      </div>

      <div className="bg-white p-10 rounded-md">
        <h3 className="text-2xl font-semibold mb-5">Class Routine</h3>
        {groupedClasses.length ? (
          <table className="border-collapse border border-slate-400 w-full">
            <thead>
              <tr>
                <th className="border border-gray-400 p-2">Day</th>
                <th className="border border-gray-400 p-2">Classes</th>
              </tr>
            </thead>
            <tbody>
              {groupedClasses.map((row) => (
                <tr key={row.day}>
                  <td className="border border-gray-400 p-2 font-medium">
                    {row.day}
                  </td>
                  <td className="border border-gray-400 p-2">
                    {row.classes.map((item) => (
                      <p key={item._id}>
                        {item.courseCode} {item.courseName} ({item.startTime}
                        {item.room ? `, Room ${item.room}` : ""})
                      </p>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500">No class routine for this semester.</p>
        )}
      </div>

      <div className="bg-white p-10 rounded-md">
        <h3 className="text-2xl font-semibold mb-5">Exam Routine</h3>
        {examData?.data?.length ? (
          <table className="border-collapse border border-slate-400 w-full">
            <thead>
              <tr>
                <th className="border border-gray-400 p-2">Type</th>
                <th className="border border-gray-400 p-2">Date</th>
                <th className="border border-gray-400 p-2">Time</th>
                <th className="border border-gray-400 p-2">Course</th>
                <th className="border border-gray-400 p-2">Room</th>
                <th className="border border-gray-400 p-2">Invigilator</th>
              </tr>
            </thead>
            <tbody>
              {examData.data.map((item) => (
                <tr key={item._id}>
                  <td className="border border-gray-400 p-2">{item.examType}</td>
                  <td className="border border-gray-400 p-2">
                    {formatExamDate(item.date)}
                  </td>
                  <td className="border border-gray-400 p-2">
                    {formatTimeRange(item.startTime, item.endTime)}
                  </td>
                  <td className="border border-gray-400 p-2">
                    {item.courseCode} — {item.courseName}
                  </td>
                  <td className="border border-gray-400 p-2">{item.room || "—"}</td>
                  <td className="border border-gray-400 p-2">
                    {item.invigilatorName || "Unassigned"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500">No exam routine for this semester.</p>
        )}
      </div>
    </div>
  );
};

export default ExamHome;
