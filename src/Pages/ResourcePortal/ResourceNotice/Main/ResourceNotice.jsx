import { toast } from "react-hot-toast";
import { RiDeleteBin6Line } from "react-icons/ri";
import {
  useDeleteNoticeMutation,
  useGetNoticesQuery,
  usePostNoticeMutation,
} from "../../../../features/notice/noticeApi";
import { formatDate } from "../../../../utils/finance";

const ResourceNotice = () => {
  const { data } = useGetNoticesQuery();
  const [postNotice, { isLoading }] = usePostNoticeMutation();
  const [deleteNotice] = useDeleteNoticeMutation();
  const notices = data?.data || [];

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    try {
      await postNotice({
        title: form.title.value,
        content: form.content.value,
        author: form.author.value || "HR",
        targetAudience: form.targetAudience.value,
      }).unwrap();
      toast.success("Notice published");
      form.reset();
    } catch (error) {
      toast.error(error?.data?.message || "Could not publish notice");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-gray-200 p-5 font-sans text-gray-900">
      <div className="p-10 bg-white rounded-md grid gap-10">
        <h2 className="text-4xl font-semibold">HR Notices</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
          <div>
            <label className="text-gray-700">Title</label>
            <input
              name="title"
              required
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="text-gray-700">Audience</label>
            <select
              name="targetAudience"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            >
              <option value="all">All</option>
              <option value="staff">Staff</option>
              <option value="teacher">Teachers</option>
              <option value="student">Students</option>
              <option value="applicant">Applicants</option>
            </select>
          </div>
          <div>
            <label className="text-gray-700">Author</label>
            <input
              name="author"
              defaultValue="HR"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div className="col-span-2">
            <label className="text-gray-700">Content</label>
            <textarea
              name="content"
              required
              rows={4}
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 text-white bg-secondary-blue rounded-md disabled:opacity-60"
            >
              {isLoading ? "Publishing..." : "Publish notice"}
            </button>
          </div>
        </form>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Audience</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Author</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {notices.length ? (
                notices.map((item) => (
                  <tr key={item._id} className="border-t">
                    <td className="px-4 py-3">{item.title}</td>
                    <td className="px-4 py-3 capitalize">
                      {item.targetAudience || "all"}
                    </td>
                    <td className="px-4 py-3">{formatDate(item.date)}</td>
                    <td className="px-4 py-3">{item.author || "—"}</td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => deleteNotice(item._id)}
                        className="text-red-500"
                      >
                        <RiDeleteBin6Line />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-4 py-6 text-gray-500" colSpan={5}>
                    No notices yet.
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

export default ResourceNotice;
