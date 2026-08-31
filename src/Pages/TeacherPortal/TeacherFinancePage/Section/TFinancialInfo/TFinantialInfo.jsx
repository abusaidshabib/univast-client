import { useContext, useRef } from "react";
import { MdDownload } from "react-icons/md";
import { useReactToPrint } from "react-to-print";
import { AuthContext } from "../../../../../Context/UserContext";
import { useGetPayrollQuery } from "../../../../../features/finance/financeApi";
import { formatDate, formatMoney } from "../../../../../utils/finance";

const TFinantialInfo = () => {
  const { user } = useContext(AuthContext);
  const { data } = useGetPayrollQuery(
    { teacherEmail: user?.email },
    { skip: !user?.email }
  );
  const payroll = data?.data || [];
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "salary-history",
  });

  return (
    <div ref={componentRef} className="bg-white p-10 rounded-lg">
      <div className="flex justify-between items-center text-gray-900 col-span-3">
        <div>
          <p className="text-4xl font-semibold">Financial Info</p>
        </div>
        <div>
          <button type="button" onClick={() => handlePrint(componentRef)}>
            <MdDownload className="text-2xl text-accent-blue" />
          </button>
        </div>
      </div>
      <p className="py-5"></p>
      <table className="border-collapse border border-slate-400 w-full text-lg">
        <thead>
          <tr>
            <th className="border border-gray-400 p-2">Ref no</th>
            <th className="border border-gray-400 p-2">Transaction Type</th>
            <th className="border border-gray-400 p-2">Month</th>
            <th className="border border-gray-400 p-2">Transaction Date</th>
            <th className="border border-gray-400 p-2">Amount</th>
            <th className="border border-gray-400 p-2">Medium</th>
            <th className="border border-gray-400 p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {payroll.length ? (
            payroll.map((item) => (
              <tr key={item._id}>
                <td className="border border-gray-400 p-2">
                  {item.refNo || "—"}
                </td>
                <td className="border border-gray-400 p-2">{item.type}</td>
                <td className="border border-gray-400 p-2">{item.month}</td>
                <td className="border border-gray-400 p-2">
                  {formatDate(item.paidDate)}
                </td>
                <td className="border border-gray-400 p-2">
                  {formatMoney(item.amount)}
                </td>
                <td className="border border-gray-400 p-2">{item.method}</td>
                <td className="border border-gray-400 p-2 capitalize">
                  {item.status}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="border border-gray-400 p-4 text-gray-500" colSpan={7}>
                No salary records yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TFinantialInfo;
