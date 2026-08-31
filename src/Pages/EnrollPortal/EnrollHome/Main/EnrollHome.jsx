import { FcBarChart, FcLineChart } from "react-icons/fc";
import { Link } from "react-router-dom";
import StudentByDeptBarChart from "../../../../Components/Buttons/StudentByDeptBarChart";
import studentIcon from "../../../../assets/admin-dashboard/student.svg";
import teachersIcon from "../../../../assets/admin-dashboard/teacher.webp";
import EnrolledStudentsBySemester from "../../../../Components/Buttons/EnrolledStudentsBySemester";
import { useGetStudentsQuery } from "../../../../features/student/studentApi";
import { useGetTeachersQuery } from "../../../../features/teacher/teacherApi";
import { useGetApplicationsQuery } from "../../../../features/application/applicationApi";
import { useGetLecturerApplicationsQuery } from "../../../../features/application/lecturerApplicationApi";

const countByDepartment = (students = []) => {
  const counts = {};
  students.forEach((student) => {
    const key = student.departmentCode || "Other";
    counts[key] = (counts[key] || 0) + 1;
  });
  const categories = Object.keys(counts);
  return {
    categories,
    seriesData: categories.map((key) => counts[key]),
  };
};

const EnrollHome = () => {
  const { data: students } = useGetStudentsQuery();
  const { data: teachers } = useGetTeachersQuery();
  const { data: applications } = useGetApplicationsQuery();
  const { data: lecturerApplications } = useGetLecturerApplicationsQuery();
  const chart = countByDepartment(students?.data);

  return (
    <div className="p-8 bg-[#F5F5F8] min-h-[calc(100vh-80px)] text-gray-900">
      <div className="w-full flex justify-between mb-8">
        <h3 className="text-2xl font-medium">Welcome Admin!</h3>
        <p className="text-xl font-medium">
          <Link to="">Home</Link>
          <span className="text-gray-500"> / Enroll</span>
        </p>
      </div>
      <div className="grid grid-cols-4 gap-7">
        <div className="bg-white rounded-xl p-6 flex justify-between items-center">
          <div>
            <p className="text-slate-500 text-lg mb-1">Enrolled Students</p>
            <p className="text-3xl font-medium">{students?.data?.length || 0}</p>
          </div>
          <div className="bg-slate-100 rounded-md">
            <img src={studentIcon} alt="" />
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 flex justify-between items-center">
          <div>
            <p className="text-slate-500 text-lg mb-1">Teachers</p>
            <p className="text-3xl font-medium">{teachers?.data?.length || 0}</p>
          </div>
          <div className="bg-slate-100 rounded-md p-1 w-[58px]">
            <img src={teachersIcon} alt="" />
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 flex justify-between items-center">
          <div>
            <p className="text-slate-500 text-lg mb-1">Student Applications</p>
            <p className="text-3xl font-medium">{applications?.data?.length || 0}</p>
          </div>
          <div className="bg-slate-100 rounded-md">
            <img src={studentIcon} alt="" />
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 flex justify-between items-center">
          <div>
            <p className="text-slate-500 text-lg mb-1">Lecturer Applications</p>
            <p className="text-3xl font-medium">
              {lecturerApplications?.data?.length || 0}
            </p>
          </div>
          <div className="bg-slate-100 rounded-md p-1 w-[58px]">
            <img src={teachersIcon} alt="" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-8 mt-8">
        <div className="p-8 bg-white rounded-xl">
          <div className="flex justify-between">
            <h3 className="text-lg text-primary-blue font-medium">
              No. of Enrolled Students By Semester
            </h3>
            <span className="p-2 rounded-md bg-primary-blue/10 text-3xl text-primary-blue">
              <FcLineChart />
            </span>
          </div>
          <div className="h-[300px] w-full">
            <EnrolledStudentsBySemester />
          </div>
        </div>
        <div className="p-8 bg-white rounded-xl">
          <div className="flex justify-between">
            <h3 className="text-lg text-primary-blue font-medium">
              No. of Enrolled Students By Departments
            </h3>
            <span className="p-2 rounded-md bg-primary-blue/10 text-3xl text-primary-blue">
              <FcBarChart />
            </span>
          </div>
          <div className="h-[300px] w-full">
            <StudentByDeptBarChart
              categories={chart.categories}
              seriesData={chart.seriesData}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnrollHome;
