import { useContext } from "react";
import { AuthContext } from "../../../../Context/UserContext";
import { useGetApplicationByEmailQuery } from "../../../../features/application/applicationApi";
import { useGetNoticesQuery } from "../../../../features/notice/noticeApi";
import { formatDate } from "../../../../utils/finance";

const statusLabel = (status) => {
  switch (status) {
    case "accepted":
      return "Accepted — use your student login after enrollment email.";
    case "rejected":
      return "Not accepted. Contact admissions if you have questions.";
    case "under_review":
      return "Your file is under review.";
    default:
      return "Submitted. Admissions will review your application.";
  }
};

const ApplicantHome = () => {
  const { user } = useContext(AuthContext);
  const { data } = useGetApplicationByEmailQuery(user?.email, {
    skip: !user?.email,
  });
  const { data: noticeData } = useGetNoticesQuery({ audience: "applicant" });
  const application = data?.data;
  const notices = noticeData?.data || [];
  const status = application?.status || "pending";

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-gray-200 p-5 font-sans text-gray-900 grid gap-5">
      <div className="bg-white p-10 rounded-md">
        <h2 className="text-4xl font-semibold">Applicant Portal</h2>
        <p className="text-gray-500 pt-2">
          Welcome{user?.firstName ? `, ${user.firstName}` : ""}. Track your
          admission application here.
        </p>
      </div>

      <div className="bg-white p-10 rounded-md grid gap-4">
        <h3 className="text-2xl font-semibold">Application status</h3>
        {application ? (
          <>
            <p className="capitalize text-xl font-medium">{status.replace("_", " ")}</p>
            <p className="text-gray-600">{statusLabel(status)}</p>
            {application.statusNote && (
              <p className="text-gray-600">Note: {application.statusNote}</p>
            )}
            <div className="grid grid-cols-2 gap-4 pt-4 text-lg">
              <p>
                <span className="font-semibold">Name:</span>{" "}
                {application.personal?.firstName} {application.personal?.lastName}
              </p>
              <p>
                <span className="font-semibold">Email:</span>{" "}
                {application.personal?.email}
              </p>
              <p>
                <span className="font-semibold">Program:</span>{" "}
                {application.general?.programName || application.general?.programCode}
              </p>
              <p>
                <span className="font-semibold">Semester:</span>{" "}
                {application.general?.admission_semester || "—"}
              </p>
              <p>
                <span className="font-semibold">Submitted:</span>{" "}
                {formatDate(application.submittedAt)}
              </p>
              <p>
                <span className="font-semibold">Shift:</span>{" "}
                {application.general?.education_shift || "—"}
              </p>
            </div>
          </>
        ) : (
          <p className="text-gray-500">
            No application found for this account. Apply online from the public
            admission page.
          </p>
        )}
      </div>

      <div className="bg-white p-10 rounded-md">
        <h3 className="text-2xl font-semibold mb-5">Admission notices</h3>
        {notices.length ? (
          <ul className="grid gap-3">
            {notices.map((notice) => (
              <li key={notice._id} className="border border-gray-200 rounded-md p-4">
                <p className="font-semibold">{notice.title}</p>
                <p className="text-sm text-gray-500">{formatDate(notice.date)}</p>
                <p className="pt-2 text-gray-700">{notice.content}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No applicant notices yet.</p>
        )}
      </div>
    </div>
  );
};

export default ApplicantHome;
