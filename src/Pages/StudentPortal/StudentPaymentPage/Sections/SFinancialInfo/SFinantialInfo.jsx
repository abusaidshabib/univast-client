import { useContext, useRef } from "react";
import { MdDownload } from "react-icons/md";
import { useReactToPrint } from "react-to-print";
import { AuthContext } from "../../../../../Context/UserContext";
import { useGetPaymentsQuery } from "../../../../../features/finance/financeApi";
import { formatDate, formatMoney } from "../../../../../utils/finance";

const SFinantialInfo = ({ selectedPayment, onSelect }) => {
  const { user } = useContext(AuthContext);
  const { data } = useGetPaymentsQuery(
    { studentEmail: user?.email },
    { skip: !user?.email }
  );
  const payments = data?.data || [];
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "payment-history",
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
            <th className="border border-gray-400 p-2">Session Year</th>
            <th className="border border-gray-400 p-2">Transaction Date</th>
            <th className="border border-gray-400 p-2">Amount</th>
            <th className="border border-gray-400 p-2">Medium</th>
          </tr>
        </thead>
        <tbody>
          {payments.length ? (
            payments.map((item) => {
              const active = selectedPayment?._id === item._id;
              return (
                <tr
                  key={item._id}
                  onClick={() => onSelect?.(item)}
                  className={`cursor-pointer ${active ? "bg-blue-50" : ""}`}
                >
                  <td className="border border-gray-400 p-2">{item.refNo}</td>
                  <td className="border border-gray-400 p-2">
                    {item.purpose || item.type}
                  </td>
                  <td className="border border-gray-400 p-2">
                    {item.semester || "—"}
                  </td>
                  <td className="border border-gray-400 p-2">
                    {formatDate(item.date)}
                  </td>
                  <td className="border border-gray-400 p-2">
                    {formatMoney(item.amount)}
                  </td>
                  <td className="border border-gray-400 p-2">{item.method}</td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td className="border border-gray-400 p-4 text-gray-500" colSpan={6}>
                No payments recorded yet. Use the form below to record a payment.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SFinantialInfo;
