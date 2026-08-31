import { useState } from "react";
import { toast } from "react-hot-toast";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useGetCoursesQuery } from "../../../../features/course/courseApi";
import { useGetTeachersQuery } from "../../../../features/teacher/teacherApi";
import {
  useDeleteClassScheduleMutation,
  useGetClassSchedulesQuery,
  usePostClassScheduleMutation,
} from "../../../../features/schedule/scheduleApi";
import { WEEK_DAYS } from "../../../../utils/schedule";

const CourseSheduling = () => {
  const [semester, setSemester] = useState("Spring-2024");
  const { data: courses } = useGetCoursesQuery();
  const { data: teachers } = useGetTeachersQuery();
  const { data: schedules } = useGetClassSchedulesQuery(
    { semester },
    { skip: !semester }
  );
  const [postSchedule, { isLoading }] = usePostClassScheduleMutation();
  const [deleteSchedule] = useDeleteClassScheduleMutation();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const courseCode = form.courseCode.value;
    const selectedCourse = courses?.data?.find(
      (course) => course.courseCode === courseCode
    );
    const teacherEmail = form.teacherEmail.value;
    const selectedTeacher = teachers?.data?.find(
      (teacher) => teacher.personal?.email === teacherEmail
    );
    try {
      await postSchedule({
        semester,
        courseCode,
        courseName: selectedCourse?.courseName,
        teacherEmail,
        teacherName: selectedTeacher
          ? `${selectedTeacher.personal.firstName} ${selectedTeacher.personal.lastName}`
          : "",
        day: form.day.value,
        startTime: form.startTime.value,
        endTime: form.endTime.value,
        room: form.room.value,
      }).unwrap();
      toast.success("Class added to the timetable");
      form.reset();
    } catch (error) {
      toast.error(error?.data?.message || "Could not save class schedule");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-gray-200 p-5 font-sans text-gray-900">
      <div className="p-10 bg-white rounded-md grid gap-10">
        <div className="flex justify-between items-center">
          <h2 className="text-4xl font-semibold">Class Scheduling</h2>
          <input
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            placeholder="Semester e.g. Spring-2024"
            className="w-64 px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:border-blue-400 focus:outline-none"
          />
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-6">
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
            <label className="text-gray-700">Teacher</label>
            <select
              name="teacherEmail"
              required
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            >
              <option value="">Select Teacher</option>
              {teachers?.data?.map((teacher) => (
                <option key={teacher._id} value={teacher.personal?.email}>
                  {teacher.personal?.firstName} {teacher.personal?.lastName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-gray-700">Day</label>
            <select
              name="day"
              required
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            >
              {WEEK_DAYS.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-gray-700">Start Time</label>
            <input
              name="startTime"
              required
              placeholder="9:00 AM"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="text-gray-700">End Time</label>
            <input
              name="endTime"
              placeholder="10:20 AM"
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
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 text-white bg-secondary-blue rounded-md disabled:opacity-60"
            >
              {isLoading ? "Saving..." : "Add Class"}
            </button>
          </div>
        </form>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3">Day</th>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Teacher</th>
                <th className="px-4 py-3">Room</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {schedules?.data?.length ? (
                schedules.data.map((item) => (
                  <tr key={item._id} className="border-t">
                    <td className="px-4 py-3">{item.day}</td>
                    <td className="px-4 py-3">
                      {item.startTime}
                      {item.endTime ? ` - ${item.endTime}` : ""}
                    </td>
                    <td className="px-4 py-3">
                      {item.courseCode} — {item.courseName}
                    </td>
                    <td className="px-4 py-3">{item.teacherName || "—"}</td>
                    <td className="px-4 py-3">{item.room || "—"}</td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => deleteSchedule(item._id)}
                        className="text-red-500"
                      >
                        <RiDeleteBin6Line />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-4 py-6 text-gray-500" colSpan={6}>
                    No classes scheduled for this semester yet.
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

export default CourseSheduling;
