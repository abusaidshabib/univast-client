import { useContext, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import logo from "../../../../../assets/Navbar/graduated-removebg-preview.png";
import { AuthContext } from "../../../../../Context/UserContext";
import { useGetPaymentsQuery } from "../../../../../features/finance/financeApi";
import { formatDate, formatMoney } from "../../../../../utils/finance";

const SlipCopy = ({ payment, copyLabel }) => (
  <div className="border-r-2 border-gray-700 last:border-r-0 p-3">
    <div className="grid place-content-center text-center">
      <div className="flex items-center font-primary justify-center pb-3">
        <img className="w-16" src={logo} alt="" />
        <p className="text-center">
          <span className="text-3xl tracking-wider font-medium leading-none">
            <span className="text-secondary-blue">UNI</span>
            <span className="text-secondary-orange">VAST</span>
          </span>
          <br />
          <span className="text-xs tracking-widest leading-none text-gray-800">
            UNIVERSITY
          </span>
        </p>
      </div>
      <p className="text-sm font-semibold uppercase tracking-wide pb-3">
        {copyLabel}
      </p>
      {payment ? (
        <div className="text-left text-sm grid gap-1">
          <p>
            <span className="font-semibold">Ref:</span> {payment.refNo}
          </p>
          <p>
            <span className="font-semibold">Student:</span> {payment.studentName}
          </p>
          <p>
            <span className="font-semibold">ID:</span> {payment.studentId}
          </p>
          <p>
            <span className="font-semibold">Semester:</span> {payment.semester}
          </p>
          <p>
            <span className="font-semibold">Purpose:</span> {payment.purpose}
          </p>
          <p>
            <span className="font-semibold">Amount:</span>{" "}
            {formatMoney(payment.amount)}
          </p>
          <p>
            <span className="font-semibold">Method:</span> {payment.method} (
            {payment.installment})
          </p>
          <p>
            <span className="font-semibold">Date:</span> {formatDate(payment.date)}
          </p>
        </div>
      ) : (
        <p className="text-gray-500 text-sm">Record a payment to generate a slip.</p>
      )}
    </div>
  </div>
);

const SPaymentSlip = ({ payment }) => {
  const { user } = useContext(AuthContext);
  const { data } = useGetPaymentsQuery(
    { studentEmail: user?.email },
    { skip: !user?.email }
  );
  const slip = payment || data?.data?.[0];
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: slip?.refNo || "payment-slip",
  });

  return (
    <div className="bg-white rounded-lg p-10">
      <div className="flex justify-between items-center">
        <p className="text-4xl font-semibold">Download Payment Slip</p>
        <button
          type="button"
          disabled={!slip}
          onClick={() => handlePrint(componentRef)}
          className="px-6 py-2 text-white bg-secondary-blue rounded-md disabled:opacity-60"
        >
          Print slip
        </button>
      </div>
      <p className="py-5"></p>
      <div ref={componentRef} className="grid grid-cols-3">
        <SlipCopy payment={slip} copyLabel="Bank copy" />
        <SlipCopy payment={slip} copyLabel="Student copy" />
        <SlipCopy payment={slip} copyLabel="Accounts copy" />
      </div>
    </div>
  );
};

export default SPaymentSlip;
