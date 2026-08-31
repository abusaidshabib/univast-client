import FinantialDashboard from "../../Layouts/FinantialDashboard";
import FeeStructures from "../../Pages/FinantialPortal/FeeStructures/Main/FeeStructures";
import FinantialHome from "../../Pages/FinantialPortal/FinantialHome/Main/FinantialHome";
import Payroll from "../../Pages/FinantialPortal/Payroll/Main/Payroll";
import AdminRoute from "../PrivateRoutes/AdminRoute";

const FinantialRoutes = [
  {
    path: "/financial",
    element: (
      <AdminRoute>
        <FinantialDashboard />
      </AdminRoute>
    ),
    children: [
      {
        path: "/financial",
        element: <FinantialHome />,
      },
      {
        path: "/financial/home",
        element: <FinantialHome />,
      },
      {
        path: "/financial/fees",
        element: <FeeStructures />,
      },
      {
        path: "/financial/payroll",
        element: <Payroll />,
      },
    ],
  },
];

export default FinantialRoutes;
