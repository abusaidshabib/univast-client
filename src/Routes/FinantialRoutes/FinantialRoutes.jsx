import FinantialDashboard from "../../Layouts/FinantialDashboard";
import FinantialHome from "../../Pages/FinantialPortal/FinantialHome/Main/FinantialHome";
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
    ],
  },
];

export default FinantialRoutes;
