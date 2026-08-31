import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import EducationInfo from "../../EnrollPortal/SingleApplication/Sections/EducationInfo/EducationInfo";
import FamilyInfo from "../../EnrollPortal/SingleApplication/Sections/FamilyInfo/FamilyInfo";
import PersonalInfo from "../../EnrollPortal/SingleApplication/Sections/PersonalInfo/PersonalInfo";
import OtherInfo from "../../EnrollPortal/SingleApplication/Sections/OtherInfo/OtherInfo";
import { useGetStudentByEmailQuery } from "../../../features/student/studentApi";
import { useGetInvoicesQuery } from "../../../features/finance/financeApi";
import { useGetDropoutPredictionMutation } from "../../../features/student/predictionApi";
import { buildDropoutFeatures, readPrediction } from "../../../utils/dropout";

const StudentDetails = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const email = searchParams.get("email");
  const { isSuccess, data } = useGetStudentByEmailQuery(email, { skip: !email });
  const student = data?.data;
  const { data: invoices } = useGetInvoicesQuery(
    { studentEmail: email },
    { skip: !email }
  );
  const [getPrediction, { data: prediction, isLoading, isError }] =
    useGetDropoutPredictionMutation();

  useEffect(() => {
    if (!student) return;
    const invoice = Array.isArray(invoices?.data)
      ? invoices.data[0]
      : invoices?.data;
    getPrediction([buildDropoutFeatures(student, invoice)]);
  }, [student, invoices, getPrediction]);

  const result = readPrediction(prediction, 0);

  return (
    <div className="bg-gray-200 min-h-[calc(100vh-80px)] grid gap-5 text-gray-900 p-5">
      {isSuccess && (
        <>
          <div className="bg-white p-5">
            <p className="text-2xl font-semibold pb-2">Dropout prediction</p>
            {isLoading && <p>Loading prediction...</p>}
            {isError && (
              <p className="text-red-600">
                Predictor unavailable. Start univast_ai on port 8001.
              </p>
            )}
            {result && (
              <p>
                Status: <span className="font-semibold">{result.label}</span>
                {result.dropoutProbability != null
                  ? ` — ${Math.round(result.dropoutProbability * 100)}% dropout risk`
                  : ""}
              </p>
            )}
          </div>
          <div className="bg-white p-5">
            <PersonalInfo data={student?.personal} data1={student?.general} />
          </div>
          <div className="bg-white p-5">
            <FamilyInfo data={student?.family} />
          </div>
          <div className="bg-white p-5">
            <EducationInfo data={student?.education} />
          </div>
          <div className="bg-white p-5">
            <OtherInfo data={student?.others} />
          </div>
        </>
      )}
    </div>
  );
};

export default StudentDetails;
