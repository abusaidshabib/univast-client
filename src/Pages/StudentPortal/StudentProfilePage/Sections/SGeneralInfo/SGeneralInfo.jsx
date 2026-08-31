import { useContext } from "react";
import { toast } from "react-hot-toast";
import moment from "moment";
import { useGetStudentByEmailQuery } from "../../../../../features/student/studentApi";
import { AuthContext } from "../../../../../Context/UserContext";
import { computeStudentAcademicSummary, formatGpa } from "../../../../../utils/gpa";

const SGeneralInfo = () => {
  const { user, resetPassword } = useContext(AuthContext);
  const { data } = useGetStudentByEmailQuery(user?.email);
  const studentData = data?.data;
  const summary = computeStudentAcademicSummary(studentData);

  const handleResetPassword = () => {
    const email = studentData?.personal?.email || user?.email;
    if (!email) {
      toast.error("No email found for this account");
      return;
    }
    resetPassword(email)
      .then(() => toast.success("Password reset email sent. Check your inbox."))
      .catch((error) => toast.error(error.message));
  };
  return (
    <div className="flex gap-10">
      <div>
        <img className="border-2 p-2 w-56 mb-3" src={studentData?.personal.image} alt="" />
        <button
          type="button"
          onClick={handleResetPassword}
          className="w-full bg-blue-200 py-2 font-medium"
        >
          Reset Password
        </button>
      </div>
      <div className="flex-grow">
        <table className="text-lg">
          <tr className="p-5 border-b">
            <td className="py-3 text-right text-primary-gray">Full Name:</td>
            <td className="py-3 pl-5">
              {studentData?.personal.firstName +
                " " +
                studentData?.personal.lastName}
            </td>
          </tr>
          <tr className="p-5 border-y">
            <td className="py-3 text-right text-primary-gray">Student ID:</td>
            <td className="py-3 pl-5">{studentData?.studentId}</td>
          </tr>
          <tr className="p-5 border-y">
            <td className="py-3 text-right text-primary-gray">Enrolled In:</td>
            <td className="py-3 pl-5">
              {studentData?.programName}
              {/* Bachelor of Science in Computer Science and Engineering */}
            </td>
          </tr>
          <tr className="p-5 border-y">
            <td className="py-3 text-right text-primary-gray">Batch:</td>
            <td className="py-3 pl-5">{studentData?.batch || "—"}</td>
          </tr>
          <tr className="p-5 border-y">
            <td className="py-3 text-right text-primary-gray">
              Admission Date:
            </td>
            <td className="py-3 pl-5">
              {studentData?.admission_date
                ? moment(studentData.admission_date).format("YYYY-MM-DD")
                : "—"}
            </td>
          </tr>
          <tr className="p-5 border-y">
            <td className="py-3 text-right text-primary-gray">
              Student Status:
            </td>
            <td className="py-3 pl-5">{summary.status}</td>
          </tr>
          <tr className="p-5 border-y">
            <td className="py-3 text-right text-primary-gray">Total Credit:</td>
            <td className="py-3 pl-5">{summary.totalCredit}</td>
          </tr>
          <tr className="p-5 border-y">
            <td className="py-3 text-right text-primary-gray">
              Completed Credit:
            </td>
            <td className="py-3 pl-5">{summary.completedCredit}</td>
          </tr>
          <tr className="p-5 border-y">
            <td className="py-3 text-right text-primary-gray">Current CGPA:</td>
            <td className="py-3 pl-5">{formatGpa(summary.cgpa)}</td>
          </tr>
        </table>
      </div>
    </div>
  );
};

export default SGeneralInfo;
