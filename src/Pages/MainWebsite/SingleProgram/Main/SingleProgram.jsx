import { Link, useParams } from "react-router-dom";
import { useGetProgramsQuery } from "../../../../features/programs/programApi";
import { useGetDepartmentsQuery } from "../../../../features/department/department";
import { useGetFacultiesQuery } from "../../../../features/faculty/facultyApi";
import { useGetCoursesQuery } from "../../../../features/course/courseApi";
import { useGetFeesQuery } from "../../../../features/finance/financeApi";
import { formatMoney } from "../../../../utils/finance";
import UseTitle from "../../../../Hooks/UseTItle/UseTitle";
import FilledButton from "../../../../Components/Buttons/FilledButton";

const SingleProgram = () => {
  const { programCode } = useParams();
  const { data } = useGetProgramsQuery(
    { programCode },
    { skip: !programCode }
  );
  const program = Array.isArray(data?.data) ? data.data[0] : data?.data;
  UseTitle(program?.programName || "Program");
  const { data: departments } = useGetDepartmentsQuery();
  const { data: faculties } = useGetFacultiesQuery();
  const { data: courses } = useGetCoursesQuery();
  const { data: fees } = useGetFeesQuery(
    { programCode },
    { skip: !programCode }
  );
  const department = departments?.data?.find(
    (item) => item.departmentCode === program?.departmentCode
  );
  const faculty = faculties?.data?.find(
    (item) => item.facultyCode === department?.facultyCode
  );
  const programCourses = (courses?.data || []).filter(
    (course) => course.programCode === programCode
  );
  const feeRows = fees?.data || [];

  if (!program) {
    return (
      <div className="p-20 font-sans text-primary-gray">
        <p className="text-2xl font-semibold">Program not found.</p>
        <Link className="text-secondary-blue underline" to="/academics">
          Back to academics
        </Link>
      </div>
    );
  }

  return (
    <div className="p-20 font-sans text-primary-gray min-h-[calc(100vh-80px)]">
      <p className="text-lg text-secondary-blue font-semibold uppercase">
        {program.programType} · {program.programLevel}
      </p>
      <p className="text-6xl font-extrabold leading-relaxed py-4">
        {program.programName}
      </p>
      <p className="text-lg font-serif pb-8">
        {faculty?.facultyName || "UNIVAST"} ·{" "}
        {department?.departmentName || program.departmentCode} · Duration{" "}
        {program.programDuration || "TBA"}
        {program.shifts?.length ? ` · Shifts: ${program.shifts.join(", ")}` : ""}
      </p>
      <div className="flex gap-6 pb-12">
        <FilledButton link="/admission/online/general" text="Apply Online" />
        <FilledButton link="/tuition-fees" text="Tuition Fees" />
      </div>

      <h3 className="text-3xl font-semibold pb-4">Courses</h3>
      {programCourses.length ? (
        <table className="border-collapse border border-slate-400 w-full text-lg mb-12">
          <thead>
            <tr>
              <th className="border border-gray-400 p-2">Code</th>
              <th className="border border-gray-400 p-2">Course</th>
              <th className="border border-gray-400 p-2">Semester</th>
              <th className="border border-gray-400 p-2">Credits</th>
            </tr>
          </thead>
          <tbody>
            {programCourses.map((course) => (
              <tr key={course._id}>
                <td className="border border-gray-400 p-2">{course.courseCode}</td>
                <td className="border border-gray-400 p-2">{course.courseName}</td>
                <td className="border border-gray-400 p-2 text-center">
                  {course.semester || "—"}
                </td>
                <td className="border border-gray-400 p-2 text-center">
                  {course.credit || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-500 pb-12">
          Course list for this program will appear once published.
        </p>
      )}

      <h3 className="text-3xl font-semibold pb-4">Tuition</h3>
      {feeRows.length ? (
        <table className="border-collapse border border-slate-400 w-full text-lg">
          <thead>
            <tr>
              <th className="border border-gray-400 p-2">Waiver %</th>
              <th className="border border-gray-400 p-2">Per semester</th>
              <th className="border border-gray-400 p-2">Course fee</th>
            </tr>
          </thead>
          <tbody>
            {feeRows.map((row) => (
              <tr key={row._id}>
                <td className="border border-gray-400 p-2 text-center">
                  {row.waiverPercent}%
                </td>
                <td className="border border-gray-400 p-2 text-center">
                  {formatMoney(row.perSemester)}
                </td>
                <td className="border border-gray-400 p-2 text-center">
                  {formatMoney(row.courseFee)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-500">
          See the{" "}
          <Link className="text-secondary-blue underline" to="/tuition-fees">
            tuition fees
          </Link>{" "}
          page for current rates.
        </p>
      )}
    </div>
  );
};

export default SingleProgram;
