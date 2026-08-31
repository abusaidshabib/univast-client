import { Link } from "react-router-dom";
import { useGetTeachersQuery } from "../../../../features/teacher/teacherApi";
import { useGetApplicationsQuery } from "../../../../features/application/applicationApi";
import { useGetLecturerApplicationsQuery } from "../../../../features/application/lecturerApplicationApi";
import { useGetPayrollQuery } from "../../../../features/finance/financeApi";
import { formatMoney } from "../../../../utils/finance";

const ResourceHome = () => {
  const { data: teachers } = useGetTeachersQuery();
  const { data: applications } = useGetApplicationsQuery();
  const { data: lecturerApplications } = useGetLecturerApplicationsQuery();
  const { data: payroll } = useGetPayrollQuery();
  const staff = teachers?.data || [];
  const pendingPayroll = (payroll?.data || []).filter(
    (item) => item.status === "pending"
  );
  const pendingApps = (applications?.data || []).filter(
    (item) => !item.status || item.status === "pending" || item.status === "under_review"
  );

  const cards = [
    { label: "Staff", value: staff.length, to: "/resource/info" },
    { label: "Pending applications", value: pendingApps.length, to: "/enroll/studentEnroll" },
    { label: "Lecturer applications", value: lecturerApplications?.data?.length || 0, to: "/enroll/teacherEnroll" },
    {
      label: "Pending salary",
      value: formatMoney(pendingPayroll.reduce((sum, item) => sum + (item.amount || 0), 0)),
      to: "/resource/salary",
    },
  ];

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-gray-200 p-5 font-sans text-gray-900 grid gap-5">
      <div className="bg-white p-10 rounded-md">
        <h2 className="text-4xl font-semibold">HR Overview</h2>
      </div>
      <div className="grid grid-cols-4 gap-5">
        {cards.map((card) => (
          <Link key={card.label} to={card.to} className="bg-white p-6 rounded-md">
            <p className="text-gray-500">{card.label}</p>
            <p className="text-3xl font-semibold pt-2">{card.value}</p>
          </Link>
        ))}
      </div>
      <div className="bg-white p-10 rounded-md">
        <h3 className="text-2xl font-semibold mb-5">Recent staff</h3>
        <table className="min-w-full border border-gray-200 text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Designation</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3">Email</th>
            </tr>
          </thead>
          <tbody>
            {staff.slice(0, 8).map((teacher) => (
              <tr key={teacher._id} className="border-t">
                <td className="px-4 py-3">
                  {teacher.personal?.firstName} {teacher.personal?.lastName}
                </td>
                <td className="px-4 py-3">{teacher.teacherId}</td>
                <td className="px-4 py-3">{teacher.designation || "—"}</td>
                <td className="px-4 py-3">
                  {teacher.departmentName || teacher.departmentCode || "—"}
                </td>
                <td className="px-4 py-3">{teacher.personal?.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResourceHome;
