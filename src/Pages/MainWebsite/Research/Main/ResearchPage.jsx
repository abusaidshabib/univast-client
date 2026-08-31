import UseTitle from "../../../../Hooks/UseTItle/UseTitle";
import { useGetFacultiesQuery } from "../../../../features/faculty/facultyApi";
import { useGetTeachersQuery } from "../../../../features/teacher/teacherApi";
import { useGetNoticesQuery } from "../../../../features/notice/noticeApi";
import { convertDate } from "../../../../utils/ConvertDate";
import { Link } from "react-router-dom";

const ResearchPage = () => {
  UseTitle("Research");
  const { data: faculties } = useGetFacultiesQuery();
  const { data: teachers } = useGetTeachersQuery();
  const { data: notices } = useGetNoticesQuery();
  const researchNotices = (notices?.data || []).filter((notice) =>
    /research|lecture|workshop|ai/i.test(`${notice.title} ${notice.content}`)
  );

  return (
    <div className="p-20 font-sans text-primary-gray min-h-[calc(100vh-80px)]">
      <p className="text-6xl font-extrabold leading-relaxed pb-6">Research</p>
      <p className="text-lg font-serif pb-12 max-w-3xl">
        Faculty lead teaching and inquiry across our schools. Browse faculties,
        researchers, and related campus notices.
      </p>

      <h3 className="text-3xl font-semibold pb-4">Faculties</h3>
      <div className="grid grid-cols-2 gap-6 pb-12">
        {(faculties?.data || []).map((item) => (
          <div key={item._id} className="border border-gray-200 p-6">
            <p className="text-2xl font-semibold">{item.facultyName}</p>
            <p className="text-gray-500 pt-2">Dean: {item.dean || "—"}</p>
            <p className="text-gray-500">{item.email || ""}</p>
          </div>
        ))}
      </div>

      <h3 className="text-3xl font-semibold pb-4">Researchers</h3>
      <div className="grid grid-cols-3 gap-6 pb-12">
        {(teachers?.data || []).slice(0, 9).map((teacher) => (
          <div key={teacher._id} className="border border-gray-200 p-6">
            <p className="font-semibold text-xl">
              {teacher.personal?.firstName} {teacher.personal?.lastName}
            </p>
            <p className="text-gray-500 pt-1">
              {teacher.designation || "Faculty"} ·{" "}
              {teacher.departmentName || teacher.departmentCode}
            </p>
          </div>
        ))}
      </div>

      <h3 className="text-3xl font-semibold pb-4">Related notices</h3>
      {(researchNotices.length ? researchNotices : notices?.data || [])
        .slice(0, 5)
        .map((notice) => (
          <div key={notice._id} className="py-4 border-b">
            <Link to={`/notice/${notice._id}`} className="text-xl font-semibold">
              {notice.title}
            </Link>
            <p className="text-secondary-blue">{convertDate(notice.date)}</p>
          </div>
        ))}
    </div>
  );
};

export default ResearchPage;
