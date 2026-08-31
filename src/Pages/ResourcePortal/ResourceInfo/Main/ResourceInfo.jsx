import { useGetTeachersQuery } from "../../../../features/teacher/teacherApi";

const ResourceInfo = () => {
  const { data } = useGetTeachersQuery();
  const staff = data?.data || [];

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-gray-200 p-5 font-sans text-gray-900">
      <div className="p-10 bg-white rounded-md grid gap-8">
        <h2 className="text-4xl font-semibold">Staff Directory</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Staff ID</th>
                <th className="px-4 py-3">Designation</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Mobile</th>
              </tr>
            </thead>
            <tbody>
              {staff.length ? (
                staff.map((teacher) => (
                  <tr key={teacher._id} className="border-t">
                    <td className="px-4 py-3">
                      {teacher.personal?.firstName} {teacher.personal?.lastName}
                    </td>
                    <td className="px-4 py-3">{teacher.teacherId || "—"}</td>
                    <td className="px-4 py-3">{teacher.designation || "—"}</td>
                    <td className="px-4 py-3">
                      {teacher.departmentName || teacher.departmentCode || "—"}
                    </td>
                    <td className="px-4 py-3">{teacher.personal?.email}</td>
                    <td className="px-4 py-3">{teacher.personal?.mobile || "—"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-4 py-6 text-gray-500" colSpan={6}>
                    No staff records yet.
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

export default ResourceInfo;
