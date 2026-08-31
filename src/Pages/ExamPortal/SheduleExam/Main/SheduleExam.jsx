import { useState } from "react";
import { toast } from "react-hot-toast";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useGetCoursesQuery } from "../../../../features/course/courseApi";
import { useGetTeachersQuery } from "../../../../features/teacher/teacherApi";
import {
  useDeleteExamScheduleMutation,
  useGetExamSchedulesQuery,
  usePostExamScheduleMutation,
} from "../../../../features/schedule/scheduleApi";
import { formatExamDate, formatTimeRange } from "../../../../utils/schedule";

const SheduleExam = () => {
  const [semester, setSemester] = useState("Spring-2024");
  const { data: courses } = useGetCoursesQuery();
  const { data: teachers } = useGetTeachersQuery();
  const { data: exams } = useGetExamSchedulesQuery(
    { semester },
    { skip: !semester }
  );
  const [postExam, { isLoading }] = usePostExamScheduleMutation();
  const [deleteExam] = useDeleteExamScheduleMutation();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const courseCode = form.courseCode.value;
    const selectedCourse = courses?.data?.find(
      (course) => course.courseCode === courseCode
    );
    const invigilatorEmail = form.invigilatorEmail.value;
    const selectedTeacher = teachers?.data?.find(
      (teacher) => teacher.personal?.email === invigilatorEmail
    );
    try {
      await postExam({
        semester,
        examType: form.examType.value,
        courseCode,
        courseName: selectedCourse?.courseName,
        date: form.date.value,
        startTime: form.startTime.value,
        endTime: form.endTime.value,
        room: form.room.value,
        invigilatorEmail,
        invigilatorName: selectedTeacher
          ? `${selectedTeacher.personal.firstName} ${selectedTeacher.personal.lastName}`
          : "",
      }).unwrap();
      toast.success("Exam scheduled");
      form.reset();
    } catch (error) {
      toast.error(error?.data?.message || "Could not schedule exam");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-gray-200 p-5 font-sans text-gray-900">
      <div className="p-10 bg-white rounded-md grid gap-10">
        <div className="flex justify-between items-center">
          <h2 className="text-4xl font-semibold">Schedule Exam</h2>
          <input
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            placeholder="Semester e.g. Spring-2024"
            className="w-64 px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
          />
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-6">
          <div>
            <label className="text-gray-700">Exam Type</label>
            <select
              name="examType"
              required
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            >
              <option value="Mid">Mid</option>
              <option value="Final">Final</option>
            </select>
          </div>
          <div>
            <label className="text-gray-700">Course</label>
            <select
              name="courseCode"
              required
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            >
              <option value="">Select Course</option>
              {courses?.data?.map((course) => (
                <option key={course._id} value={course.courseCode}>
                  {course.courseCode} — {course.courseName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-gray-700">Date</label>
            <input
              type="date"
              name="date"
              required
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="text-gray-700">Start Time</label>
            <input
              name="startTime"
              required
              placeholder="3:30 PM"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="text-gray-700">End Time</label>
            <input
              name="endTime"
              placeholder="5:00 PM"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="text-gray-700">Room</label>
            <input
              name="room"
              placeholder="201"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div className="col-span-3">
            <label className="text-gray-700">Invigilator</label>
            <select
              name="invigilatorEmail"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            >
              <option value="">Assign later</option>
              {teachers?.data?.map((teacher) => (
                <option key={teacher._id} value={teacher.personal?.email}>
                  {teacher.personal?.firstName} {teacher.personal?.lastName}
                </option>
              ))}
            </select>
          </div>
          <div className="col-span-3">
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 text-white bg-secondary-blue rounded-md disabled:opacity-60"
            >
              {isLoading ? "Saving..." : "Schedule Exam"}
            </button>
          </div>
        </form>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Room</th>
                <th className="px-4 py-3">Invigilator</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {exams?.data?.length ? (
                exams.data.map((item) => (
                  <tr key={item._id} className="border-t">
                    <td className="px-4 py-3">{item.examType}</td>
                    <td className="px-4 py-3">{formatExamDate(item.date)}</td>
                    <td className="px-4 py-3">
                      {formatTimeRange(item.startTime, item.endTime)}
                    </td>
                    <td className="px-4 py-3">
                      {item.courseCode} — {item.courseName}
                    </td>
                    <td className="px-4 py-3">{item.room || "—"}</td>
                    <td className="px-4 py-3">{item.invigilatorName || "Unassigned"}</td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => deleteExam(item._id)}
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
                    No exams scheduled for this semester yet.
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

export default SheduleExam;
