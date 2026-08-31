import { Link } from "react-router-dom";
import UseTitle from "../../../../Hooks/UseTItle/UseTitle";
import { useGetNoticesQuery } from "../../../../features/notice/noticeApi";
import { convertDate } from "../../../../utils/ConvertDate";

const NoticesPage = () => {
  UseTitle("Notices");
  const { data } = useGetNoticesQuery();
  const notices = data?.data || [];

  return (
    <div className="p-20 font-sans text-primary-gray min-h-[calc(100vh-80px)]">
      <p className="text-6xl font-extrabold leading-relaxed pb-10">
        News & Events
      </p>
      {notices.length ? (
        notices.map((notice) => (
          <div key={notice._id} className="py-6 border-b border-gray-200">
            <Link
              to={`/notice/${notice._id}`}
              className="text-2xl font-semibold hover:text-secondary-blue"
            >
              {notice.title}
            </Link>
            <p className="text-secondary-blue font-semibold pt-1">
              {convertDate(notice.date)}
              {notice.author ? ` · ${notice.author}` : ""}
            </p>
            <p className="font-serif pt-2">
              {notice.content?.slice(0, 220)}
              {notice.content?.length > 220 ? "..." : ""}
            </p>
          </div>
        ))
      ) : (
        <p className="text-gray-500">No notices published yet.</p>
      )}
    </div>
  );
};

export default NoticesPage;
