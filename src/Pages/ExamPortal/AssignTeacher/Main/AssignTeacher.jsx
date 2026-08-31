import { useState } from "react";
import { toast } from "react-hot-toast";
import { useGetTeachersQuery } from "../../../../features/teacher/teacherApi";
import {
  useGetExamSchedulesQuery,
  useUpdateExamScheduleMutation,
} from "../../../../features/schedule/scheduleApi";
import { formatExamDate, formatTimeRange } from "../../../../utils/schedule";

const AssignTeacher = () => {
  const [semester, setSemester] = useState("Spring-2024");
  const { data: teachers } = useGetTeachersQuery();
  const { data: exams } = useGetExamSchedulesQuery(
    { semester },
    { skip: !semester }
  );
  const [updateExam, { isLoading }] = useUpdateExamScheduleMutation();

  const handleAssign = async (event, examId) => {
    event.preventDefault();
    const invigilatorEmail = event.target.invigilatorEmail.value;
    if (!invigilatorEmail) {
      toast.error("Select a teacher");
      return;
    }
    try {
      await updateExam({
        id: examId,
        data: { invigilatorEmail },
      }).unwrap();
      toast.success("Invigilator assigned");
    } catch (error) {
      toast.error(error?.data?.message || "Could not assign teacher");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-gray-200 p-5 font-sans text-gray-900">
      <div className="p-10 bg-white rounded-md grid gap-8">
        <div className="flex justify-between items-center">
          <h2 className="text-4xl font-semibold">Assign Invigilator</h2>
          <input
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            placeholder="Semester e.g. Spring-2024"
            className="w-64 px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3">Exam</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Date / Time</th>
                <th className="px-4 py-3">Current</th>
                <th className="px-4 py-3">Assign</th>
              </tr>
            </thead>
            <tbody>
              {exams?.data?.length ? (
                exams.data.map((item) => (
                  <tr key={item._id} className="border-t">
                    <td className="px-4 py-3">{item.examType}</td>
                    <td className="px-4 py-3">
                      {item.courseCode} — {item.courseName}
                    </td>
                    <td className="px-4 py-3">
                      {formatExamDate(item.date)}
                      <br />
                      {formatTimeRange(item.startTime, item.endTime)}
                    </td>
                    <td className="px-4 py-3">
                      {item.invigilatorName || "Unassigned"}
                    </td>
                    <td className="px-4 py-3">
                      <form
                        className="flex gap-2"
                        onSubmit={(event) => handleAssign(event, item._id)}
                      >
                        <select
                          name="invigilatorEmail"
                          defaultValue={item.invigilatorEmail || ""}
                          className="px-3 py-2 border border-gray-200 rounded-md"
                        >
                          <option value="">Select teacher</option>
                          {teachers?.data?.map((teacher) => (
                            <option
                              key={teacher._id}
                              value={teacher.personal?.email}
                            >
                              {teacher.personal?.firstName}{" "}
                              {teacher.personal?.lastName}
                            </option>
                          ))}
                        </select>
                        <button
                          type="submit"
                          disabled={isLoading}
                          className="px-4 py-2 text-white bg-secondary-blue rounded-md disabled:opacity-60"
                        >
                          Save
                        </button>
                      </form>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-4 py-6 text-gray-500" colSpan={5}>
                    Schedule exams first, then assign invigilators here.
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

export default AssignTeacher;
