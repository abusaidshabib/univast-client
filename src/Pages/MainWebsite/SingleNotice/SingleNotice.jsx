import { Link, useParams } from "react-router-dom";
import { convertDate } from "../../../utils/ConvertDate";
import { useGetNoticeByIdQuery } from "../../../features/notice/noticeApi";

const SingleNotice = () => {
  const { id } = useParams();
  const { data, isLoading, isError } = useGetNoticeByIdQuery(id, {
    skip: !id,
  });
  const notice = data?.data;

  if (isLoading) {
    return (
      <div className="p-20 text-lg font-semibold text-center">Loading notice...</div>
    );
  }

  if (isError || !notice) {
    return (
      <div className="p-20 text-lg font-semibold text-center text-red-600">
        Notice not found.
      </div>
    );
  }

  return (
    <div className="p-20">
      <p className="text-lg font-semibold text-secondary-blue">
        Publish Date: {notice.date ? convertDate(notice.date) : "—"}
      </p>
      <p className="text-lg font-semibold text-primary-orange">
        Publisher: {notice.author || "UNIVAST"}
      </p>
      <p className="text-4xl font-bold text-center py-10">{notice.title}</p>
      <p className="text-base whitespace-pre-wrap">{notice.content}</p>
      <p className="pt-10">
        <Link className="text-secondary-blue underline" to="/notices">
          All notices
        </Link>
      </p>
    </div>
  );
};

export default SingleNotice;
