import { Link } from "react-router-dom";
import studentIcon from "../../../../assets/admin-dashboard/student.svg";
import teachersIcon from "../../../../assets/admin-dashboard/teacher.webp";
import departmentsIcon from "../../../../assets/admin-dashboard/departments.svg";
import programsIcon from "../../../../assets/admin-dashboard/awards.png";
import StudentByDeptBarChart from "../../../../Components/Buttons/StudentByDeptBarChart";
import { FcBarChart } from "react-icons/fc";
import GraduationRateLineChart from "../../../../Components/Buttons/GraduationRateLineChart";
import { FcLineChart } from "react-icons/fc";
import { useGetStudentsQuery } from "../../../../features/student/studentApi";
import { useGetTeachersQuery } from "../../../../features/teacher/teacherApi";
import { useGetDepartmentsQuery } from "../../../../features/department/department";
import { useGetProgramsQuery } from "../../../../features/programs/programApi";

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

const AdminHome = () => {
  const { data: students } = useGetStudentsQuery();
  const { data: teachers } = useGetTeachersQuery();
  const { data: departments } = useGetDepartmentsQuery();
  const { data: programs } = useGetProgramsQuery();
  const chart = countByDepartment(students?.data);

  return (
    <div className="p-8 bg-[#F5F5F8] min-h-[calc(100vh-80px)] text-gray-900">
      <div className="w-full flex justify-between mb-8">
        <h3 className="text-2xl font-medium">Welcome Admin!</h3>
        <p className="text-xl font-medium">
          <Link to="">Home</Link>
          <span className="text-gray-500"> / Admin</span>
        </p>
      </div>
      <div className="grid grid-cols-4 gap-7">
        <div className="bg-white rounded-xl p-6 flex justify-between items-center">
          <div>
            <p className="text-slate-500 text-lg mb-1">Students</p>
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
            <p className="text-slate-500 text-lg mb-1">Departments</p>
            <p className="text-3xl font-medium">{departments?.data?.length || 0}</p>
          </div>
          <div className="bg-slate-100 rounded-md p-1 w-[58px]">
            <img src={departmentsIcon} alt="" />
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 flex justify-between items-center">
          <div>
            <p className="text-slate-500 text-lg mb-1">Programs</p>
            <p className="text-3xl font-medium">{programs?.data?.length || 0}</p>
          </div>
          <div className="bg-slate-100 rounded-md p-1 w-[58px]">
            <img src={programsIcon} alt="" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-8 mt-8">
        <div className="p-8 bg-white rounded-xl">
          <div className="flex justify-between">
            <h3 className="text-xl text-primary-blue font-medium">
              Number of Students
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
        <div className="p-8 bg-white rounded-xl">
          <div className="flex justify-between">
            <h3 className="text-xl text-primary-blue font-medium">
              Graduation Rate
            </h3>
            <span className="p-2 rounded-md bg-primary-blue/10 text-3xl text-primary-blue">
              <FcLineChart />
            </span>
          </div>
          <div className="h-[300px] w-full">
            <GraduationRateLineChart />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
