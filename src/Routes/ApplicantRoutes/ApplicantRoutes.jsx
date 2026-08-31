import ApplicantDashboard from "../../Layouts/ApplicantDashboard";
import ApplicantHome from "../../Pages/ApplicantPortal/ApplicantHome/Main/ApplicantHome";
import ApplicantRoute from "../PrivateRoutes/ApplicantRoute";

const ApplicantRoutes = [
  {
    path: "/applicant",
    element: (
      <ApplicantRoute>
        <ApplicantDashboard />
      </ApplicantRoute>
    ),
    children: [
      {
        path: "/applicant",
        element: <ApplicantHome />,
      },
    ],
  },
];

export default ApplicantRoutes;
